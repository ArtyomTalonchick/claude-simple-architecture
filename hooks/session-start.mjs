// SessionStart hook: tells the agent whether the project follows Simple Architecture, the resolved values of
// its config, the plugin version in use, and that the skill is read before writing code.
// Plain stdout of a SessionStart hook is added to the session as context.
// It never fails the session: any error ends with exit code 0.

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const CONFIG_PATH = '.claude/simple-architecture/config.json';

const DEFAULT_FOLDERS = {
  components: '_components',
  tasks: '_tasks',
  logic: '_logic',
  stores: '_stores',
  utils: '_utils',
};

// The places of an app outside its levels: the config key, the default folder name and the name in the output.
const PLACES = [
  { key: 'uiKit', folder: 'ui-kit', name: 'the ui-kit' },
  { key: 'lib', folder: 'lib', name: 'lib' },
  { key: 'types', folder: 'types', name: 'the types folder' },
  { key: 'utils', folder: 'utils', name: 'the utils folder' },
  { key: 'hooks', folder: 'hooks', name: 'the hooks folder' },
  { key: 'stores', folder: 'stores', name: 'the stores folder' },
  { key: 'tasks', folder: 'tasks', name: 'the tasks folder' },
];
const PLACE_KEYS = PLACES.map((place) => place.key);
const APP_KEYS = ['root', 'stack', ...PLACE_KEYS, 'storeAccess'];

const DEFAULTS = {
  stack: [],
  root: 'src/App',
  ...Object.fromEntries(PLACE_KEYS.map((key) => [key, null])),
  folders: DEFAULT_FOLDERS,
  maxFileLines: 120,
  storeAccess: 'direct',
  apps: null,
  shared: null,
};

// The keys of `folders` that older versions had, each with what takes its place.
const REMOVED_FOLDERS = {
  lib:
    'the pure zone is now two places beside the root level, each set by a key of its own - "uiKit" and "lib" - as a path relative to the project root',
  uiKit: 'the ui-kit is set by the key "uiKit", a path relative to the project root, and lies beside the root level, outside lib',
};

// The keys of an app that older versions had, at the top level and in an app of `apps`, each with what takes its place.
const REMOVED_KEYS = {
  logic:
    'the place is now two, each set by a key of its own - "utils" for the app\'s utils and "hooks" for its shared stateful logic: delete the key and move the code of its folder to those two. The key "folders.logic", the logic folder of a unit, is another key and stays',
};

function readStdinJson() {
  try {
    if (process.stdin.isTTY) return {};
    const text = readFileSync(0, 'utf8').trim();
    return text ? JSON.parse(text) : {};
  } catch {
    return {};
  }
}

function projectRoot() {
  if (process.env.CLAUDE_PROJECT_DIR) return process.env.CLAUDE_PROJECT_DIR;
  const input = readStdinJson();
  if (typeof input.cwd === 'string' && input.cwd) return input.cwd;
  return process.cwd();
}

const pluginRoot = () => process.env.CLAUDE_PLUGIN_ROOT || join(dirname(fileURLToPath(import.meta.url)), '..');
const rulesFolder = () => join(pluginRoot(), 'skills', 'simple-architecture');

// The version this session loaded, from the plugin's own manifest; null when it cannot be read.
function pluginVersion() {
  try {
    const manifest = JSON.parse(
      readFileSync(join(pluginRoot(), '.claude-plugin', 'plugin.json'), 'utf8').replace(/^﻿/, '')
    );
    return isText(manifest.version) ? manifest.version.trim() : null;
  } catch {
    return null;
  }
}

function versionLine() {
  const version = pluginVersion();
  return `Simple Architecture plugin version in this session: ${version || 'unknown'}.`;
}

function knownStacks() {
  const dir = join(rulesFolder(), 'references', 'stack');
  try {
    return readdirSync(dir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();
  } catch {
    return [];
  }
}

const isText = (value) => typeof value === 'string' && value.trim() !== '';

// Returns { status: 'missing' } | { status: 'invalid', error } | { status: 'ok', raw }.
function readConfig(root) {
  let text;
  try {
    text = readFileSync(join(root, CONFIG_PATH), 'utf8');
  } catch {
    return { status: 'missing' };
  }
  try {
    const raw = JSON.parse(text.replace(/^﻿/, ''));
    if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
      return { status: 'invalid', error: 'the top level is not an object' };
    }
    return { status: 'ok', raw };
  } catch (error) {
    return { status: 'invalid', error: error.message };
  }
}

const stackList = (value) => [...new Set(value.map((name) => name.trim().toLowerCase()))];

// A path with one kind of slash and no empty or "." parts: "./client\src/" -> "client/src".
const normalPath = (path) =>
  path
    .replace(/\\/g, '/')
    .split('/')
    .filter((part) => part !== '' && part !== '.')
    .join('/');

// The parent folder of a path, '' for a path with one part.
const parentOf = (path) => (path.includes('/') ? path.slice(0, path.lastIndexOf('/')) : '');

// A value as a folder path relative to the project root, or null with the reason it is not one.
function relativePath(value) {
  if (!isText(value)) return { path: null, why: 'is not a folder name' };
  if (/^([\\/]|[A-Za-z]:)/.test(value.trim()) || value.split(/[\\/]/).includes('..')) {
    return { path: null, why: 'is not a folder path relative to the project root' };
  }
  const path = normalPath(value.trim());
  return path ? { path, why: null } : { path: null, why: 'is not a folder name' };
}

function isFolder(path) {
  try {
    return statSync(path).isDirectory();
  } catch {
    return false;
  }
}

// The places of one app outside its levels (keys `uiKit`, `lib`, `types`, `utils`, `hooks`, `stores`, `tasks`),
// relative to the project root. Each lies beside the root level: in the folder that holds the root level's
// folder. A bad value is named in `problems` and the default is used.
function resolvePlaces(raw, prefix, root, problems) {
  const rootPath = normalPath(root);
  const base = parentOf(rootPath);
  const where = base ? `${base}/` : 'the project root';
  const result = {};
  for (const { key, folder } of PLACES) result[key] = base ? `${base}/${folder}` : folder;
  for (const key of PLACE_KEYS) {
    if (!(key in raw)) continue;
    const label = `${prefix}${key}`;
    const { path, why } = relativePath(raw[key]);
    if (!path) {
      problems.push(`"${label}" ${why}`);
      continue;
    }
    const taken = PLACE_KEYS.find((other) => other !== key && result[other] === path);
    let ignored = null;
    if (path === rootPath) ignored = 'is the root level';
    else if (parentOf(path) !== base) ignored = `does not lie beside the root level, in ${where}`;
    else if (taken) ignored = `is the folder of "${prefix}${taken}"`;
    if (ignored) problems.push(`"${label}" ${ignored}, so it is ignored`);
    else result[key] = path;
  }
  return result;
}

// `lib` in its old meaning: the whole pure zone, with the ui-kit inside it. The sign is a ui-kit folder in the
// folder `lib` names or resolves to. Each such folder is named in `errors`.
function oldLib(raw, label, places, project, errors) {
  const folders = new Set([places.lib]);
  if ('lib' in raw) {
    const { path } = relativePath(raw.lib);
    if (path) folders.add(path);
  }
  for (const folder of folders) {
    if (!isFolder(join(project, folder, 'ui-kit'))) continue;
    errors.push(
      `"${label}" is used in its old meaning: ${folder}/ holds a ui-kit folder, as the pure zone did. ` +
        'lib now holds the modules by subject only: the ui-kit is set by the key "uiKit", a folder beside the root level, outside lib'
    );
  }
}

// The `storeAccess` key: how the stores of the stores folders are reached. Any value but the two modes is named
// in `problems` and "direct" is used.
const STORE_ACCESS = {
  direct: "direct - a store is reached through the store's own API",
  closed:
    'closed - a store of a stores folder is a folder of plain data behind named reads and writes, reached only through them (the addition "closed-store-access" of the rules)',
};
function storeAccess(raw, label, problems) {
  if (!('storeAccess' in raw)) return 'direct';
  if (typeof raw.storeAccess === 'string' && Object.hasOwn(STORE_ACCESS, raw.storeAccess)) return raw.storeAccess;
  problems.push(`"${label}" is not "direct" or "closed", so "direct" is used`);
  return 'direct';
}

// Several apps of one repository: { name: { root, stack, storeAccess and the keys of the places } }. Returns a
// list of { name, root, stack, places, storeAccess }, or null when there is no usable app, so the config falls
// back to one app.
function resolveApps(raw, project, problems, errors) {
  if (!raw.apps || typeof raw.apps !== 'object' || Array.isArray(raw.apps)) {
    problems.push('"apps" is not an object');
    return null;
  }
  const apps = [];
  for (const [name, app] of Object.entries(raw.apps)) {
    if (!app || typeof app !== 'object' || Array.isArray(app) || !isText(app.root)) {
      problems.push(`"apps.${name}" has no "root" folder name, so it is skipped`);
      continue;
    }
    let stack = [];
    if ('stack' in app) {
      if (Array.isArray(app.stack) && app.stack.every(isText)) stack = stackList(app.stack);
      else problems.push(`"apps.${name}.stack" is not a list of names`);
    }
    const root = app.root.trim();
    const places = resolvePlaces(app, `apps.${name}.`, root, problems);
    oldLib(app, `apps.${name}.lib`, places, project, errors);
    const access = storeAccess(app, `apps.${name}.storeAccess`, problems);
    for (const key of Object.keys(app)) {
      if (Object.hasOwn(REMOVED_KEYS, key)) errors.push(`"apps.${name}.${key}" is a removed key: ${REMOVED_KEYS[key]}`);
      else if (!APP_KEYS.includes(key)) problems.push(`"apps.${name}.${key}" is not a known key`);
    }
    apps.push({ name, root, stack, places, storeAccess: access });
  }
  if (!apps.length) {
    problems.push('"apps" has no usable app, so it is ignored and the project is one app');
    return null;
  }
  for (const key of APP_KEYS) {
    if (key in raw) problems.push(`"${key}" is ignored because "apps" is set`);
  }
  return apps;
}

// Two apps that resolve one folder for the same place leave its files with no owner. Returns a list of
// { names, folders }: the apps, and the folders they resolve for one place, each with the name of the place.
function sharedPlaces(apps) {
  const groups = new Map();
  for (const { key, name } of PLACES) {
    const users = new Map();
    for (const app of apps) users.set(app.places[key], [...(users.get(app.places[key]) || []), app.name]);
    for (const [folder, names] of users) {
      if (names.length < 2) continue;
      const id = names.join(', ');
      groups.set(id, [...(groups.get(id) || []), `${name} ${folder}/`]);
    }
  }
  return [...groups].map(([names, folders]) => ({ names, folders }));
}

function sharedPlacesLine({ names, folders }) {
  return (
    `Config error: the apps ${names} resolve one folder for the same place: ${folders.join(', ')}. ` +
    'Each app needs a folder of its own for every place: give its root level a parent folder of its own, or set the keys of these places. ' +
    'Until that is fixed, the files of these folders, and a start file and test infrastructure beside those root levels, are files of no app and are not checked. ' +
    'The apps are still used and their other files are checked as before. Tell the user.'
  );
}

// Applies the defaults; every value of the wrong type is replaced by its default and noted in `problems`. A key
// of an older version, and `lib` in its old meaning, is noted in `errors`.
function resolveConfig(raw, project) {
  const problems = [];
  const errors = [];
  const config = { ...DEFAULTS, folders: { ...DEFAULT_FOLDERS } };

  if ('stack' in raw) {
    if (Array.isArray(raw.stack) && raw.stack.every(isText)) {
      config.stack = stackList(raw.stack);
    } else {
      problems.push('"stack" is not a list of names');
    }
  }
  if ('root' in raw) {
    if (isText(raw.root)) config.root = raw.root.trim();
    else problems.push('"root" is not a folder name');
  }
  if ('folders' in raw) {
    if (raw.folders && typeof raw.folders === 'object' && !Array.isArray(raw.folders)) {
      for (const [key, value] of Object.entries(raw.folders)) {
        if (Object.hasOwn(REMOVED_FOLDERS, key)) errors.push(`"folders.${key}" is a removed key: ${REMOVED_FOLDERS[key]}`);
        else if (!Object.hasOwn(DEFAULT_FOLDERS, key)) problems.push(`"folders.${key}" is not a known key`);
        else if (isText(value)) config.folders[key] = value.trim();
        else problems.push(`"folders.${key}" is not a folder name`);
      }
    } else {
      problems.push('"folders" is not an object');
    }
  }
  if ('maxFileLines' in raw) {
    if (Number.isInteger(raw.maxFileLines) && raw.maxFileLines > 0) config.maxFileLines = raw.maxFileLines;
    else problems.push('"maxFileLines" is not a positive whole number');
  }
  if ('apps' in raw) config.apps = resolveApps(raw, project, problems, errors);
  if (!config.apps) {
    config.places = resolvePlaces(raw, '', config.root, problems);
    oldLib(raw, 'lib', config.places, project, errors);
    config.storeAccess = storeAccess(raw, 'storeAccess', problems);
  }
  if ('shared' in raw) {
    if (isText(raw.shared)) config.shared = raw.shared.trim();
    else problems.push('"shared" is not a folder name');
  }
  for (const key of Object.keys(raw)) {
    if (Object.hasOwn(REMOVED_KEYS, key)) errors.push(`"${key}" is a removed key: ${REMOVED_KEYS[key]}`);
    else if (!Object.hasOwn(DEFAULTS, key)) problems.push(`"${key}" is not a known key`);
  }
  return { config, problems, errors };
}

const placesText = (places) => PLACES.map(({ key, name }) => `${name} ${places[key]}/`).join(', ');

function main() {
  const known = knownStacks();
  const available = known.length ? known.join(', ') : 'none';
  const project = projectRoot();
  const read = readConfig(project);

  if (read.status === 'missing') {
    console.log(
      `${versionLine()} ` +
        `Simple Architecture: this project does not follow it - it has no ${CONFIG_PATH}. ` +
        `To opt in, create that file, for example {"stack": ["${known[0] || 'react'}"]} ` +
        `(available stacks: ${available}; every key is optional, see the simple-architecture skill).`
    );
    return;
  }
  if (read.status === 'invalid') {
    console.log(
      `${versionLine()} ` +
        `Simple Architecture: ${CONFIG_PATH} cannot be read (${read.error}). Tell the user. ` +
        'Until it is fixed, do not apply or judge code by the Simple Architecture rules.'
    );
    return;
  }

  const { config, problems, errors } = resolveConfig(read.raw, project);
  // If the stack folders cannot be listed, trust the declared names rather than call them all unknown.
  const usedOf = (stack) => (known.length ? stack.filter((name) => known.includes(name)) : stack);
  const stackText = (stack) => (usedOf(stack).length ? usedOf(stack).join(', ') : 'none - core rules only');
  const declared = config.apps ? config.apps.flatMap((app) => app.stack) : config.stack;
  const unknown = known.length ? [...new Set(declared.filter((name) => !known.includes(name)))] : [];
  const f = config.folders;

  const lines = [
    `This project follows Simple Architecture (${CONFIG_PATH}).`,
    `${versionLine()} Its rules: ${rulesFolder()}. Pass this folder to the architecture-reviewer agent, so it checks against the same rules as the skill.`,
  ];
  // The config errors come first, so that a key of an older version is not missed below the resolved values.
  for (const error of errors) {
    lines.push(`Config error: ${error}. How to move an old config: references/config.md of the rules. Tell the user.`);
  }
  if (config.apps) {
    lines.push(
      'Apps - each is checked on its own, by the core and its own stacks; an app never imports from another app. The places of an app lie beside its root level, outside every level:'
    );
    for (const app of config.apps) {
      lines.push(
        `- ${app.name}: root level ${app.root}/; stack ${stackText(app.stack)}; places: ${placesText(app.places)}. Store access: ${STORE_ACCESS[app.storeAccess]}.`
      );
    }
  } else {
    lines.push(
      `Stack: ${stackText(config.stack)}.`,
      `Root level: ${config.root}/.`,
      `The places of the app, beside the root level and outside every level: ${placesText(config.places)}.`,
      `Store access: ${STORE_ACCESS[config.storeAccess]}.`
    );
  }
  if (config.shared) {
    lines.push(`Shared package: ${config.shared}/ - types and the runtime code two or more apps use; every app may import it, and it imports no app.`);
  }
  lines.push(
    `On every level: the own unit's non-UI code in ${f.logic}/ next to its entry - only the unit itself imports from it - and the tasks only it calls in ${f.logic}/${f.tasks}/; its stateful logic and UI functions flat in ${f.logic}/, each util in a file of its own in ${f.logic}/${f.utils}/; its stores in ${f.stores}/, never in ${f.logic}/; its types and constants files at the level root; shared child units in ${f.components}/.`,
    `Tasks that two or more units call, and the stores those tasks reach, live in the app's tasks folder and stores folder; the utils and the stateful logic two or more units share, in its utils folder and hooks folder - the utils folder of the app is not a unit's ${f.logic}/${f.utils}/; the types the places and the units share, in its types folder.`,
    'The ui-kit knows nothing of the app - by import, by key or by meaning; lib holds modules by subject, each imported through its index, and only the core of a module reaches outside the process. What each place imports is the table of places of the model (references/model.md); no place imports a level.',
    `File size limit: ${config.maxFileLines} lines; a longer file is a violation (test files and generated files are not checked).`
  );
  if (config.apps) lines.push(...sharedPlaces(config.apps).map(sharedPlacesLine));
  if (unknown.length) {
    lines.push(
      `Unknown stack names, skipped (no stack folder): ${unknown.join(', ')}. Available: ${available}. Tell the user.`
    );
  }
  if (problems.length) {
    lines.push(`Config problems (each value named here is not used: a key falls back to its default, an app is skipped): ${problems.join('; ')}. Tell the user.`);
  }
  lines.push(
    'Before writing, changing, moving or reviewing code structure, read the simple-architecture skill: the core first, then the additions whose condition holds and only the declared stacks' +
      (config.apps ? ' of the app whose root level, or places, hold the code.' : '.') +
      ' Use the folder names above wherever the rules name a default.'
  );
  console.log(lines.join('\n'));
}

try {
  main();
} catch {
  // Never block the session.
}
process.exit(0);

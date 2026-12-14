// Tests for hooks/session-start.mjs. The hook runs as a black box: each test makes a temporary project, runs the
// hook with CLAUDE_PROJECT_DIR pointing at it, and checks what the agent would get — stdout and exit code 0.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const pluginRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const hook = join(pluginRoot, 'hooks', 'session-start.mjs');
const version = JSON.parse(readFileSync(join(pluginRoot, '.claude-plugin', 'plugin.json'), 'utf8')).version;

// Runs the hook for a project with the given config text; null means no config file. `root` is the plugin root
// the hook is told it runs from; `folders` are folders the project has on disk.
function runHook(configText, root = pluginRoot, folders = []) {
  const project = mkdtempSync(join(tmpdir(), 'sa-hook-'));
  try {
    if (configText !== null) {
      const dir = join(project, '.claude', 'simple-architecture');
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, 'config.json'), configText);
    }
    for (const folder of folders) mkdirSync(join(project, folder), { recursive: true });
    const result = spawnSync(process.execPath, [hook], {
      env: { ...process.env, CLAUDE_PROJECT_DIR: project, CLAUDE_PLUGIN_ROOT: root },
      input: '',
      encoding: 'utf8',
    });
    assert.equal(result.status, 0, 'the hook always exits with 0');
    return result.stdout;
  } finally {
    rmSync(project, { recursive: true, force: true });
  }
}

// The places of an app as the hook names them, each `<base>/<default name>` unless `over` gives its folder.
function places(base, over = {}) {
  const at = (key, name) => over[key] ?? (base ? `${base}/${name}` : name);
  return (
    `the ui-kit ${at('uiKit', 'ui-kit')}/, lib ${at('lib', 'lib')}/, ` +
    `the types folder ${at('types', 'types')}/, the utils folder ${at('utils', 'utils')}/, ` +
    `the hooks folder ${at('hooks', 'hooks')}/, ` +
    `the stores folder ${at('stores', 'stores')}/, the tasks folder ${at('tasks', 'tasks')}/`
  );
}
const placesLine = (base, over) =>
  `\nThe places of the app, beside the root level and outside every level: ${places(base, over)}.\n`;

test('no config: the project does not follow it and is told how to opt in', () => {
  const out = runHook(null);
  assert.match(out, /does not follow it/);
  assert.match(out, /\.claude\/simple-architecture\/config\.json/);
  assert.match(out, /available stacks: react, zustand/);
});

test('empty config: every default', () => {
  const out = runHook('{}');
  assert.match(out, /This project follows Simple Architecture/);
  assert.match(out, /Stack: none - core rules only\./);
  assert.match(out, /^Root level: src\/App\/\.$/m);
  assert.ok(out.includes(placesLine('src')), 'names the seven places beside the root level');
  assert.match(
    out,
    /On every level: the own unit's non-UI code in _logic\/ next to its entry - only the unit itself imports from it - and the tasks only it calls in _logic\/_tasks\/; its stateful logic and UI functions flat in _logic\/, each util in a file of its own in _logic\/_utils\/; its stores in _stores\/, never in _logic\/; its types and constants files at the level root; shared child units in _components\/\./
  );
  assert.match(out, /Tasks that two or more units call, and the stores those tasks reach, live in the app's tasks folder and stores folder; the utils and the stateful logic two or more units share, in its utils folder and hooks folder - the utils folder of the app is not a unit's _logic\/_utils\/; the types the places and the units share, in its types folder\./);
  assert.match(out, /The ui-kit knows nothing of the app - by import, by key or by meaning; lib holds modules by subject, each imported through its index, and only the core of a module reaches outside the process\. What each place imports is the table of places of the model \(references\/model\.md\); no place imports a level\./);
  assert.match(out, /File size limit: 120 lines; a longer file is a violation \(test files and generated files are not checked\)\./);
  assert.match(out, /^Store access: direct - a store is reached through the store's own API\.$/m);
  assert.doesNotMatch(out, /problems|Unknown|Config error|[Pp]ure zone/);
});

test('full config: its values are used', () => {
  const out = runHook(
    JSON.stringify({
      stack: ['React', 'zustand', 'react'],
      root: 'app/Root',
      uiKit: 'app/kit',
      lib: 'app/outside',
      types: 'app/model',
      utils: 'app/domain',
      hooks: 'app/shared',
      stores: 'app/data',
      tasks: 'app/actions',
      folders: { components: 'parts', tasks: 'actions', logic: 'own', stores: 'state', utils: 'pure' },
      maxFileLines: 200,
    })
  );
  assert.match(out, /Stack: react, zustand\./);
  assert.match(out, /^Root level: app\/Root\/\.$/m);
  assert.ok(
    out.includes(
      placesLine('app', {
        uiKit: 'app/kit',
        lib: 'app/outside',
        types: 'app/model',
        utils: 'app/domain',
        hooks: 'app/shared',
        stores: 'app/data',
        tasks: 'app/actions',
      })
    )
  );
  assert.match(
    out,
    /On every level: the own unit's non-UI code in own\/ next to its entry - only the unit itself imports from it - and the tasks only it calls in own\/actions\/; its stateful logic and UI functions flat in own\/, each util in a file of its own in own\/pure\/; its stores in state\/, never in own\/; its types and constants files at the level root; shared child units in parts\/\./
  );
  assert.match(out, /File size limit: 200 lines; a longer file is a violation \(/);
  assert.doesNotMatch(out, /problems|Unknown|Config error/);
});

test('unknown stack name: skipped, and the user is told', () => {
  const out = runHook('{"stack": ["react", "vue"]}');
  assert.match(out, /Stack: react\./);
  assert.match(out, /Unknown stack names, skipped \(no stack folder\): vue\./);
});

test('invalid JSON: the config cannot be read', () => {
  const out = runHook('{"stack": [');
  assert.match(out, /cannot be read/);
  assert.match(out, /do not apply or judge code/);
});

test('a top level that is not an object: the config cannot be read', () => {
  const out = runHook('[]');
  assert.match(out, /cannot be read \(the top level is not an object\)/);
});

test('wrong types and unknown keys: defaults are used and each problem is named', () => {
  const out = runHook(
    JSON.stringify({ stack: 'react', root: 1, folders: { store: 'x', toString: 'y', tasks: 5 }, maxFileLines: 0, extra: true })
  );
  assert.match(out, /Stack: none - core rules only\./);
  assert.match(out, /Root level: src\/App\//);
  assert.match(out, /the tasks only it calls in _logic\/_tasks\//);
  assert.match(out, /File size limit: 120 lines; a longer file is a violation \(/);
  for (const problem of [
    '"stack" is not a list of names',
    '"root" is not a folder name',
    '"folders.store" is not a known key',
    '"folders.toString" is not a known key',
    '"folders.tasks" is not a folder name',
    '"maxFileLines" is not a positive whole number',
    '"extra" is not a known key',
  ]) {
    assert.ok(out.includes(problem), `names the problem: ${problem}`);
  }
});

test('the removed keys folders.hooks and folders.helpers get the unknown-key notice', () => {
  const out = runHook(JSON.stringify({ folders: { hooks: 'use', helpers: 'utils', logic: 'own' } }));
  assert.ok(out.includes('"folders.hooks" is not a known key'), 'names folders.hooks');
  assert.ok(out.includes('"folders.helpers" is not a known key'), 'names folders.helpers');
  assert.match(out, /the own unit's non-UI code in own\/ next to its entry/);
  assert.doesNotMatch(out, /use\//);
});

test('folders.stores: a custom name is used, and a value of the wrong type falls back to _stores', () => {
  const custom = runHook(JSON.stringify({ folders: { stores: 'data' } }));
  assert.match(custom, /its stores in data\/, never in _logic\//);
  assert.doesNotMatch(custom, /problems|_stores\//);

  const wrong = runHook(JSON.stringify({ folders: { stores: 3 } }));
  assert.match(wrong, /its stores in _stores\/, never in _logic\//);
  assert.ok(wrong.includes('"folders.stores" is not a folder name'), 'names folders.stores');
});

test('folders.utils: a unit\'s utils folder - a custom name is used, a wrong type falls back to _utils, and the top-level utils, the place of the app, is another key', () => {
  const custom = runHook(JSON.stringify({ folders: { utils: 'fns' } }));
  assert.match(custom, /each util in a file of its own in _logic\/fns\/;/);
  assert.ok(custom.includes(placesLine('src')), 'the place of the app keeps its default');
  assert.doesNotMatch(custom, /problems|Config error|removed key/);

  const wrong = runHook(JSON.stringify({ folders: { utils: [] } }));
  assert.match(wrong, /each util in a file of its own in _logic\/_utils\/;/);
  assert.ok(wrong.includes('"folders.utils" is not a folder name'), 'names folders.utils');

  const both = runHook(JSON.stringify({ utils: 'src/pure', folders: { utils: 'fns' } }));
  assert.ok(both.includes(placesLine('src', { utils: 'src/pure' })), 'the top-level key sets the place of the app');
  assert.match(both, /each util in a file of its own in _logic\/fns\/;/);
  assert.match(both, /the utils folder of the app is not a unit's _logic\/fns\//);
  assert.doesNotMatch(both, /problems|Config error|removed key/);

  const wrongPlace = runHook(JSON.stringify({ utils: 5, folders: { utils: 'fns' } }));
  assert.ok(wrongPlace.includes('"utils" is not a folder name'), 'names the top-level key');
  assert.doesNotMatch(wrongPlace, /"folders\.utils"/);
  assert.ok(wrongPlace.includes(placesLine('src')), 'the place falls back to its default');
});

test('folders.lib and folders.uiKit: a config error that names the new keys, not a default and not an unknown key', () => {
  const out = runHook(JSON.stringify({ root: 'src/App', folders: { lib: 'shared', uiKit: 'shared/ui', logic: 'own' } }));
  assert.match(
    out,
    /^Config error: "folders\.lib" is a removed key: the pure zone is now two places beside the root level, each set by a key of its own - "uiKit" and "lib" - as a path relative to the project root\. How to move an old config: references\/config\.md of the rules\. Tell the user\.$/m
  );
  assert.match(
    out,
    /^Config error: "folders\.uiKit" is a removed key: the ui-kit is set by the key "uiKit", a path relative to the project root, and lies beside the root level, outside lib\. How to move an old config: references\/config\.md of the rules\. Tell the user\.$/m
  );
  assert.ok(out.includes(placesLine('src')), 'the old names are not used');
  assert.match(out, /the own unit's non-UI code in own\/ next to its entry/);
  assert.doesNotMatch(out, /is not a known key|shared\//);
});

test('lib in its old meaning: a folder that holds a ui-kit is a config error that names uiKit', () => {
  const error =
    /^Config error: "lib" is used in its old meaning: src\/lib\/ holds a ui-kit folder, as the pure zone did\. lib now holds the modules by subject only: the ui-kit is set by the key "uiKit", a folder beside the root level, outside lib\. How to move an old config: references\/config\.md of the rules\. Tell the user\.$/m;
  const config = JSON.stringify({ root: 'src/App', lib: 'src/lib' });
  assert.match(runHook(config, pluginRoot, ['src/lib/ui-kit/Button']), error);
  assert.match(runHook('{}', pluginRoot, ['src/lib/ui-kit']), error, 'the default lib folder is checked too');
  assert.doesNotMatch(runHook(config, pluginRoot, ['src/lib/http', 'src/ui-kit/Button']), /Config error/);

  const inRoot = runHook(JSON.stringify({ root: 'src/App', lib: 'src/App/lib' }), pluginRoot, ['src/App/lib/ui-kit']);
  assert.match(inRoot, /^Config error: "lib" is used in its old meaning: src\/App\/lib\/ holds a ui-kit folder/m);
  assert.ok(inRoot.includes('"lib" does not lie beside the root level, in src/, so it is ignored'));

  const apps = runHook(
    JSON.stringify({ apps: { client: { root: 'client/src/App', lib: 'client/src/base' }, server: { root: 'server/src/App' } } }),
    pluginRoot,
    ['client/src/base/ui-kit']
  );
  assert.match(apps, /^Config error: "apps\.client\.lib" is used in its old meaning: client\/src\/base\/ holds a ui-kit folder/m);
  assert.doesNotMatch(apps, /apps\.server\.lib/);
});

test('logic: a config error that names the new keys, at the top level and per app, before the resolved values, not a default and not an unknown key', () => {
  const error = (label) =>
    `\nConfig error: "${label}" is a removed key: the place is now two, each set by a key of its own - "utils" for the app's utils and "hooks" for its shared stateful logic: delete the key and move the code of its folder to those two. The key "folders.logic", the logic folder of a unit, is another key and stays. How to move an old config: references/config.md of the rules. Tell the user.\n`;
  const one = runHook(JSON.stringify({ root: 'src/App', logic: 'src/pure', folders: { logic: 'own' } }));
  assert.ok(one.includes(error('logic')), 'names the top-level key');
  assert.match(one, /the own unit's non-UI code in own\/ next to its entry/, 'folders.logic is still used');
  assert.ok(one.indexOf('Config error:') < one.indexOf('\nStack:'), 'the error comes before the resolved values');
  assert.ok(one.includes(placesLine('src')), 'no place takes the old folder');
  assert.doesNotMatch(one, /logic src|src\/pure|is not a known key|problems/);

  const apps = runHook(
    JSON.stringify({ logic: 'src/pure', apps: { web: { root: 'web/src/App', logic: 'web/src/pure' }, api: { root: 'api/src/App' } } })
  );
  assert.ok(apps.includes(error('apps.web.logic')), 'names the key of an app');
  assert.ok(apps.indexOf('Config error:') < apps.indexOf('\nApps - '), 'the error comes before the apps');
  assert.ok(apps.includes(error('logic')), 'names the top-level key beside apps');
  assert.doesNotMatch(apps, /apps\.api\.logic|web\/src\/pure|is not a known key|is ignored because "apps" is set/);
});

test('a byte order mark at the start of the file is ignored', () => {
  const out = runHook('﻿{"stack": ["react"]}');
  assert.match(out, /Stack: react\./);
});

test('several apps and a shared package: each app with its own root, stack and places', () => {
  const out = runHook(
    JSON.stringify({
      apps: { client: { root: 'client/src/App', stack: ['React'] }, server: { root: 'server/src/app' } },
      shared: 'shared/src',
    })
  );
  assert.match(out, /an app never imports from another app\. The places of an app lie beside its root level, outside every level:/);
  assert.ok(out.includes(`- client: root level client/src/App/; stack react; places: ${places('client/src')}. Store access: direct`));
  assert.ok(
    out.includes(`- server: root level server/src/app/; stack none - core rules only; places: ${places('server/src')}. Store access: direct`)
  );
  assert.match(
    out,
    /Shared package: shared\/src\/ - types and the runtime code two or more apps use; every app may import it, and it imports no app\./
  );
  assert.match(out, /then the additions whose condition holds and only the declared stacks of the app whose root level, or places, hold the code\./);
  assert.doesNotMatch(out, /Root level: src|problems|Unknown|Config error/);
});

test('apps with mistakes: bad entries are skipped and named, top-level root and stack are ignored', () => {
  const out = runHook(
    JSON.stringify({
      root: 'src',
      stack: ['react'],
      apps: { web: { root: 'web/App', stack: ['vue'], extra: 1 }, broken: { stack: [] }, bad: { root: 'x/App', stack: 'react' } },
      shared: 5,
    })
  );
  assert.match(out, /- web: root level web\/App\/; stack none - core rules only;/);
  assert.match(out, /- bad: root level x\/App\/;/);
  assert.match(out, /Unknown stack names, skipped \(no stack folder\): vue\./);
  for (const problem of [
    '"apps.broken" has no "root" folder name, so it is skipped',
    '"apps.bad.stack" is not a list of names',
    '"apps.web.extra" is not a known key',
    '"root" is ignored because "apps" is set',
    '"stack" is ignored because "apps" is set',
    '"shared" is not a folder name',
  ]) {
    assert.ok(out.includes(problem), `names the problem: ${problem}`);
  }
});

test('apps with no usable app: one app as before, with the top-level root and stack', () => {
  for (const apps of [{ broken: {} }, {}]) {
    const out = runHook(JSON.stringify({ stack: ['react'], root: 'app/Root', apps }));
    assert.match(out, /Stack: react\./);
    assert.match(out, /Root level: app\/Root\//);
    assert.ok(out.includes('"apps" has no usable app, so it is ignored and the project is one app'));
    assert.ok(!out.includes('is ignored because "apps" is set'), 'the top-level root and stack are used');
  }
});

test('the config problems heading covers a skipped app as well as an ignored key', () => {
  const out = runHook(JSON.stringify({ apps: { web: { root: 'web/App' }, broken: {} }, maxFileLines: 'x' }));
  assert.ok(out.includes('Config problems (each value named here is not used: a key falls back to its default, an app is skipped)'));
  assert.ok(out.includes('"apps.broken" has no "root" folder name, so it is skipped'));
});

test('the plugin version is named in every branch, and the rules folder when the project follows it', () => {
  const line = `Simple Architecture plugin version in this session: ${version}.`;
  for (const configText of [null, '{}', '{"stack": [']) {
    assert.ok(runHook(configText).includes(line), `names the version for config ${configText}`);
  }
  const out = runHook('{}');
  assert.ok(out.includes(`Its rules: ${join(pluginRoot, 'skills', 'simple-architecture')}.`), 'names the rules folder');
  assert.match(out, /Pass this folder to the architecture-reviewer agent/);
});

test('a plugin root without a manifest: the version is unknown and the hook still prints', () => {
  const root = mkdtempSync(join(tmpdir(), 'sa-plugin-'));
  try {
    const out = runHook('{}', root);
    assert.match(out, /plugin version in this session: unknown./);
    assert.match(out, /This project follows Simple Architecture/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('the places: by default beside the root level, in the folder that holds its folder', () => {
  assert.ok(runHook(JSON.stringify({ root: 'app/Shell' })).includes(placesLine('app')));
  assert.ok(runHook(JSON.stringify({ root: './client\\src/App/' })).includes(placesLine('client/src')));
  // A root level directly in the project root has its places there.
  const atTop = runHook(JSON.stringify({ root: 'App' }));
  assert.ok(atTop.includes(placesLine('')));
  for (const out of [atTop]) assert.doesNotMatch(out, /problems|Config error/);
});

test('the places: set by keys, at the top level and per app', () => {
  const one = runHook(
    JSON.stringify({ root: 'src/App', uiKit: './src\\kit/', lib: 'src/outside', utils: 'src\\domain/', hooks: 'src/shared' })
  );
  assert.ok(one.includes(placesLine('src', { uiKit: 'src/kit', lib: 'src/outside', utils: 'src/domain', hooks: 'src/shared' })));
  assert.doesNotMatch(one, /problems|Config error/);

  const apps = runHook(
    JSON.stringify({ apps: { web: { root: 'web/src/App', tasks: 'web/src/actions', stores: 'web/src/state', uiKit: 'web/src/kit' } } })
  );
  assert.ok(
    apps.includes(
      `- web: root level web/src/App/; stack none - core rules only; places: ${places('web/src', {
        tasks: 'web/src/actions',
        stores: 'web/src/state',
        uiKit: 'web/src/kit',
      })}.`
    )
  );
  assert.doesNotMatch(apps, /problems|Config error/);
});

test('the places: a value that is no folder beside the root level is ignored and named, and the default is used', () => {
  const out = runHook(
    JSON.stringify({
      apps: {
        a: { root: 'a/src/App', uiKit: '/a/kit', lib: [], types: '', utils: '../utils', stores: 'a/src/../stores', tasks: 5 },
        b: { root: 'b/src/App', uiKit: 'b/src/App', utils: 'b/src/App/utils', lib: 'b/src', types: 'b/src/base/types' },
        c: { root: 'c/src/App', hooks: 'c/hooks', stores: 'elsewhere/stores', tasks: 'c/src/App/OrdersPage/tasks' },
        d: { root: 'd/src/App', uiKit: 'd/src/lib', stores: 'd/src/data', tasks: 'd/src/data', types: 'd/src/model' },
      },
      lib: 'lib',
      hooks: 'hooks',
    })
  );
  for (const name of ['a', 'b', 'c']) {
    assert.ok(out.includes(`- ${name}: root level ${name}/src/App/; stack none - core rules only; places: ${places(`${name}/src`)}.`), `defaults for ${name}`);
  }
  assert.ok(out.includes(`places: ${places('d/src', { stores: 'd/src/data', types: 'd/src/model' })}.`));
  for (const problem of [
    '"apps.a.tasks" is not a folder name',
    '"apps.a.uiKit" is not a folder path relative to the project root',
    '"apps.a.lib" is not a folder name',
    '"apps.a.types" is not a folder name',
    '"apps.a.utils" is not a folder path relative to the project root',
    '"apps.a.stores" is not a folder path relative to the project root',
    '"apps.b.utils" does not lie beside the root level, in b/src/, so it is ignored',
    '"apps.b.uiKit" is the root level, so it is ignored',
    '"apps.b.lib" does not lie beside the root level, in b/src/, so it is ignored',
    '"apps.b.types" does not lie beside the root level, in b/src/, so it is ignored',
    '"apps.c.hooks" does not lie beside the root level, in c/src/, so it is ignored',
    '"apps.c.stores" does not lie beside the root level, in c/src/, so it is ignored',
    '"apps.c.tasks" does not lie beside the root level, in c/src/, so it is ignored',
    '"apps.d.uiKit" is the folder of "apps.d.lib", so it is ignored',
    '"apps.d.tasks" is the folder of "apps.d.stores", so it is ignored',
    '"lib" is ignored because "apps" is set',
    '"hooks" is ignored because "apps" is set',
  ]) {
    assert.ok(out.includes(problem), `names the problem: ${problem}`);
  }
  assert.doesNotMatch(out, /is not a known key|Config error/);

  const top = runHook(JSON.stringify({ root: 'App', uiKit: 'src/ui-kit' }));
  assert.ok(top.includes('"uiKit" does not lie beside the root level, in the project root, so it is ignored'));
});

test('a place inside the root level is not a place: the old default pure zone gets no silent use', () => {
  const out = runHook(JSON.stringify({ root: 'src', lib: 'src/lib' }));
  assert.ok(out.includes('"lib" does not lie beside the root level, in the project root, so it is ignored'));
  assert.ok(out.includes(placesLine('')));
});

test('storeAccess: "direct" by default and when set, "closed" when set, at the top level and per app', () => {
  const direct = "Store access: direct - a store is reached through the store's own API.";
  const closed =
    'Store access: closed - a store of a stores folder is a folder of plain data behind named reads and writes, reached only through them (the addition "closed-store-access" of the rules).';

  for (const config of [{}, { storeAccess: 'direct' }]) {
    const out = runHook(JSON.stringify(config));
    assert.ok(out.includes(`\n${direct}\n`), 'names the direct mode');
    assert.doesNotMatch(out, /closed|problems/);
  }

  const one = runHook(JSON.stringify({ storeAccess: 'closed' }));
  assert.ok(one.includes(`\n${closed}\n`), 'names the closed mode');
  assert.doesNotMatch(one, /Store access: direct|problems/);

  const apps = runHook(
    JSON.stringify({ apps: { client: { root: 'client/src/App', storeAccess: 'closed' }, server: { root: 'server/src/App' } } })
  );
  assert.ok(apps.includes(`the tasks folder client/src/tasks/. ${closed}`));
  assert.ok(apps.includes(`the tasks folder server/src/tasks/. ${direct}`), 'an app without the key is direct');
  assert.doesNotMatch(apps, /problems/);
});

test('storeAccess: a value other than "direct" or "closed" is named and "direct" is used', () => {
  for (const value of ['open', 'Closed', ' closed', '', 5, true, null, ['closed'], { mode: 'closed' }, 'toString']) {
    const out = runHook(JSON.stringify({ storeAccess: value }));
    assert.match(out, /^Store access: direct - /m);
    assert.ok(out.includes('"storeAccess" is not "direct" or "closed", so "direct" is used'), `names ${JSON.stringify(value)}`);
    assert.doesNotMatch(out, /Store access: closed|is not a known key/);
  }

  const apps = runHook(
    JSON.stringify({ storeAccess: 'closed', apps: { web: { root: 'web/src/App', storeAccess: 'shut' }, api: { root: 'api/src/App' } } })
  );
  assert.match(apps, /- web: .*Store access: direct - /);
  assert.match(apps, /- api: .*Store access: direct - /);
  assert.doesNotMatch(apps, /Store access: closed|is not a known key/);
  for (const problem of [
    '"apps.web.storeAccess" is not "direct" or "closed", so "direct" is used',
    '"storeAccess" is ignored because "apps" is set',
  ]) {
    assert.ok(apps.includes(problem), `names the problem: ${problem}`);
  }
});

test('storeAccess: with no usable app, the top-level value is used', () => {
  const out = runHook(JSON.stringify({ storeAccess: 'closed', apps: { broken: {} } }));
  assert.match(out, /^Store access: closed - /m);
  assert.ok(!out.includes('"storeAccess" is ignored because "apps" is set'));
});

test('two apps that resolve one folder for the same place: a config error, and the apps are still used', () => {
  const out = runHook(
    JSON.stringify({
      apps: {
        shop: { root: 'src/Shop', stack: ['react'] },
        admin: { root: './src/Admin/', lib: 'src/admin-lib', tasks: 'src/jobs' },
        docs: { root: 'docs/src/App' },
      },
    })
  );
  assert.match(
    out,
    /^Config error: the apps shop, admin resolve one folder for the same place: the ui-kit src\/ui-kit\/, the types folder src\/types\/, the utils folder src\/utils\/, the hooks folder src\/hooks\/, the stores folder src\/stores\/\. Each app needs a folder of its own for every place: give its root level a parent folder of its own, or set the keys of these places\. Until that is fixed, the files of these folders, and a start file and test infrastructure beside those root levels, are files of no app and are not checked\. The apps are still used and their other files are checked as before\. Tell the user\.$/m
  );
  assert.ok(out.includes(`- shop: root level src/Shop/; stack react; places: ${places('src')}.`));
  assert.ok(out.includes(`places: ${places('src', { lib: 'src/admin-lib', tasks: 'src/jobs' })}.`));
  assert.doesNotMatch(out, /Config problems|docs resolve|, docs /);
});

test('apps whose places all differ: no config error, with one parent folder or with separate ones', () => {
  const own = (name) => ({
    root: `src/${name}`,
    uiKit: `src/${name}-ui-kit`,
    lib: `src/${name}-lib`,
    types: `src/${name}-types`,
    utils: `src/${name}-utils`,
    hooks: `src/${name}-hooks`,
    stores: `src/${name}-stores`,
    tasks: `src/${name}-tasks`,
  });
  for (const config of [
    { apps: { web: { root: 'web/src/App' }, api: { root: 'api/src/App' } } },
    { apps: { web: own('Web'), api: own('Api') } },
    { root: 'src/App' },
  ]) {
    assert.doesNotMatch(runHook(JSON.stringify(config)), /Config error|problems/, JSON.stringify(config));
  }
});

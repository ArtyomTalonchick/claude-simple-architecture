#!/usr/bin/env node
// Keeps and compares results of the eval suite (docs/evals.md). No dependency.
//
//   node evals/compare.mjs <first>.json <second>.json
//     Prints, per case, what changed from the first result to the second. Each file is either the raw result of
//     `claude plugin eval --json` or the kept form this script writes.
//     Exit code: 0 no regression, 1 a regression or a case to run again, 2 not compared (usage, a file that is no
//     result, two models).
//
//   node evals/compare.mjs --two-models <first>.json <second>.json
//     The same comparison for two results that name two models: the control run before a release, on another
//     model than the baseline's. A case that differs is then a difference of the models, not of the rules.
//
//   node evals/compare.mjs --keep --commit <sha> --out <kept>.json <suite>.json [<more runs>.json ...]
//     Writes the kept form of a raw result: what a comparison needs and nothing of the machine it was run on.
//     The raw result holds absolute paths and the whole text of every report. The files after the first add
//     their runs to the cases they hold: the two more runs of a case that failed, or the runs again of a case
//     that ended on an API error. A run that ended on an error is left out.

import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const KEPT_FORMAT = 1;

// The noise of the suite, as docs/evals.md states it: one run of three. A case regressed when the share of its
// runs that passed fell by more than that, on at least RUNS runs; with fewer runs it is run again.
export const NOISE = 1 / 3;
export const RUNS = 3;

const round = (n, digits) => (typeof n === 'number' ? Number(n.toFixed(digits)) : null);

// The number of findings a report states, read from the text an LLM grader was given; a clean case has no such
// grader, and its report is known only when `no-findings` passed. null: the result does not hold it.
function findingsOfRun(run) {
  const graders = run.graders ?? [];
  const report = graders.find((g) => typeof g.evidence === 'string')?.evidence;
  if (report !== undefined) {
    const count = /(?<!\d)(\d+) findings?\./.exec(report);
    if (count) return Number(count[1]);
    if (/\bNo findings\b/.test(report)) return 0;
    return null;
  }
  return graders.some((g) => g.name === 'no-findings' && g.passed) ? 0 : null;
}

function reduceRun(run) {
  const graders = {};
  for (const g of run.graders ?? []) if (g.scored !== false) graders[g.name] = g.passed === true;
  const reduced = {
    score: round(run.score, 2),
    passed: run.passed === true,
    findings: findingsOfRun(run),
    durationSeconds: run.durationSeconds ?? null,
    costUsd: round(run.costUsd, 4),
    graders,
  };
  if (run.error) reduced.error = true;
  return reduced;
}

// A case of the kept form: its name, how many of its runs passed, and the runs.
const withPassed = (name, runs) => ({ name, passed: runs.filter((run) => run.passed).length, runs });

export function isRaw(result) {
  return Boolean(result) && Array.isArray(result.cases) && result.suite !== undefined;
}

export function isKept(result) {
  return Boolean(result) && Array.isArray(result.cases) && result.keptFormat === KEPT_FORMAT;
}

// One raw result in the kept form, without a commit: the raw result does not record one.
export function reduce(raw) {
  if (!isRaw(raw)) throw new Error('not a result of `claude plugin eval --json`');
  const plugin = raw.suite.plugins?.[0];
  const runs = raw.cases.flatMap((c) => c.arms?.with ?? []);
  const cases = raw.cases.map((c) => withPassed(c.name, (c.arms?.with ?? []).map(reduceRun)));
  return {
    keptFormat: KEPT_FORMAT,
    commit: null,
    model: raw.suite.modelOverride ?? null,
    date: typeof raw.startedAt === 'string' ? raw.startedAt.slice(0, 10) : null,
    claudeVersion: raw.claudeVersion ?? null,
    plugin: plugin ? `${plugin.name} ${plugin.version}` : null,
    invocations: [
      {
        cases: raw.suite.caseFilter ?? 'all',
        runs: runs.length,
        concurrency: raw.suite.concurrency ?? null,
        durationSeconds: raw.durationSeconds ?? null,
        costUsd: round(raw.costUsd, 4),
        judgeCostUsd: round(runs.reduce((sum, run) => sum + (run.judgeCostUsd ?? 0), 0), 4),
        ...(runs.some((run) => run.error) ? { errors: runs.filter((run) => run.error).length } : {}),
      },
    ],
    cases,
  };
}

// The kept form of a suite run and of the runs made after it. Every result must name the same model. A run that
// ended on an error — an API error, the usage limit — is no result: it is left out, and its case is run again.
export function keep(raws, commit) {
  const [suite, ...more] = raws.map(reduce);
  suite.commit = commit;
  for (const extra of more) {
    if (extra.model !== suite.model) {
      throw new Error(`the results name two models: ${suite.model ?? 'none'} and ${extra.model ?? 'none'}`);
    }
    suite.invocations.push(...extra.invocations);
    for (const c of extra.cases) {
      const i = suite.cases.findIndex((k) => k.name === c.name);
      if (i >= 0) suite.cases[i] = withPassed(c.name, [...suite.cases[i].runs, ...c.runs]);
      else suite.cases.push(c);
    }
  }
  suite.cases = suite.cases.map((c) => withPassed(c.name, c.runs.filter((run) => !run.error)));
  return suite;
}

// The kept form as text: one line for each run, so that a change of the file reads as a change of runs.
export function stringifyKept(kept) {
  const { cases, ...head } = kept;
  const lines = JSON.stringify(head, null, 2).split('\n').slice(0, -1);
  lines[lines.length - 1] += ',';
  lines.push('  "cases": [');
  cases.forEach((c, i) => {
    lines.push(`    { "name": ${JSON.stringify(c.name)}, "passed": ${c.passed}, "runs": [`);
    c.runs.forEach((run, j) => lines.push(`      ${JSON.stringify(run)}${j < c.runs.length - 1 ? ',' : ''}`));
    lines.push(`    ] }${i < cases.length - 1 ? ',' : ''}`);
  });
  lines.push('  ]', '}');
  return lines.join('\n') + '\n';
}

export function normalize(result) {
  if (isKept(result)) return result;
  if (isRaw(result)) return reduce(result);
  throw new Error('neither a result of `claude plugin eval --json` nor a kept result');
}

function state(passed, total) {
  if (total === 0) return 'not run';
  if (passed === total) return 'passed';
  if (passed === 0) return 'failed';
  return `passed in ${passed} of ${total} runs`;
}

const rate = (passed, total) => (total === 0 ? 0 : passed / total);

function graderCounts(runs) {
  const counts = new Map();
  for (const run of runs) {
    for (const [name, passed] of Object.entries(run.graders ?? {})) {
      const count = counts.get(name) ?? { passed: 0, total: 0 };
      count.total += 1;
      if (passed) count.passed += 1;
      counts.set(name, count);
    }
  }
  return counts;
}

// The distinct numbers of findings of the runs, as text: "4", "6, 8", "?" when a run does not hold it.
function findingsText(runs) {
  const values = [...new Set(runs.map((run) => run.findings ?? '?'))];
  values.sort((a, b) => (a === '?') - (b === '?') || a - b);
  return values.join(', ');
}

function compareCase(name, first, second) {
  const passedFirst = first.filter((run) => run.passed).length;
  const passedSecond = second.filter((run) => run.passed).length;
  const before = rate(passedFirst, first.length);
  const after = rate(passedSecond, second.length);
  const graders = [];
  const countsFirst = graderCounts(first);
  const countsSecond = graderCounts(second);
  for (const grader of new Set([...countsFirst.keys(), ...countsSecond.keys()])) {
    const a = countsFirst.get(grader);
    const b = countsSecond.get(grader);
    if (!a) graders.push(`${grader}: only in the second`);
    else if (!b) graders.push(`${grader}: only in the first`);
    else if (rate(a.passed, a.total) !== rate(b.passed, b.total)) {
      graders.push(`${grader}: ${state(a.passed, a.total)} → ${state(b.passed, b.total)}`);
    }
  }
  const failed = [...countsSecond]
    .filter(([, count]) => count.passed < count.total)
    .map(([grader, count]) => `${grader} in ${count.total - count.passed} of ${count.total}`);
  const findings = [findingsText(first), findingsText(second)];
  let change = null;
  if (before - after > NOISE + 1e-9) change = second.length >= RUNS ? 'regression' : 'run again';
  else if (after < before) change = 'below';
  else if (after > before) change = 'fixed';
  return {
    name,
    change: change ?? (graders.length > 0 || findings[0] !== findings[1] ? 'changed' : 'same'),
    states: [state(passedFirst, first.length), state(passedSecond, second.length)],
    findings,
    graders,
    failed,
  };
}

// What changed from the first result to the second, both in the kept form. A case regressed when the share of
// its runs that passed fell by more than NOISE on at least RUNS runs, is to be run again when it fell so on fewer,
// is below when it fell by no more, and is fixed when a larger share passed. Results of two models are compared only when
// `twoModels` asks for it.
export function compare(first, second, { twoModels = false } = {}) {
  const differ = Boolean(first.model && second.model && first.model !== second.model);
  if (differ && !twoModels) {
    throw new Error(
      `the results are of two models, ${first.model} and ${second.model}: two results are compared only on one model, ` +
        'or with --two-models',
    );
  }
  const runsOf = (result) => new Map(result.cases.map((c) => [c.name, c.runs]));
  const a = runsOf(first);
  const b = runsOf(second);
  return {
    cases: [...a.keys()].filter((name) => b.has(name)).map((name) => compareCase(name, a.get(name), b.get(name))),
    onlyFirst: [...a.keys()].filter((name) => !b.has(name)),
    onlySecond: [...b.keys()].filter((name) => !a.has(name)),
    modelUnknown: !first.model || !second.model,
    models: differ ? [first.model, second.model] : null,
  };
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

const LABELS = {
  regression: 'REGRESSION',
  'run again': 'RUN AGAIN',
  below: 'below',
  fixed: 'fixed',
  changed: 'changed',
  same: 'as before',
};

export function describe(result) {
  const runs = result.cases.reduce((sum, c) => sum + c.runs.length, 0);
  return [
    result.commit ? `commit ${result.commit}` : 'commit not recorded',
    result.model ?? 'model not recorded',
    result.date ?? 'date not recorded',
    `${plural(result.cases.length, 'case')}, ${plural(runs, 'run')}`,
  ].join(', ');
}

export function formatComparison(comparison) {
  const lines = [];
  if (comparison.models) {
    lines.push(`Two models: ${comparison.models[0]} → ${comparison.models[1]}. What differs is of the models, not of the rules.`);
  }
  if (comparison.modelUnknown) {
    lines.push('Warning: a result does not record its model. The comparison holds only if both ran on one model.');
  }
  for (const c of comparison.cases) {
    if (c.change === 'same' && c.failed.length === 0) continue;
    const parts = [c.states[0] === c.states[1] ? `${c.states[0]}, as before` : `${c.states[0]} → ${c.states[1]}`];
    if (c.findings[0] !== c.findings[1]) parts.push(`findings ${c.findings[0]} → ${c.findings[1]}`);
    parts.push(...c.graders);
    if (c.failed.length > 0) parts.push(`failed: ${c.failed.join(', ')}`);
    lines.push(`${LABELS[c.change].padEnd(10)}  ${c.name}: ${parts.join('; ')}`);
  }
  if (comparison.onlyFirst.length > 0) lines.push(`only in the first: ${comparison.onlyFirst.join(', ')}`);
  if (comparison.onlySecond.length > 0) lines.push(`only in the second: ${comparison.onlySecond.join(', ')}`);
  const count = (change) => comparison.cases.filter((c) => c.change === change).length;
  lines.push(
    `${plural(comparison.cases.length, 'case')} in both: ${plural(count('regression'), 'regression')}, ` +
      `${count('run again')} to run again, ${count('below')} below within the noise, ` +
      `${count('fixed')} fixed, ${count('changed')} changed in another way, ${count('same')} the same; ` +
      `${comparison.onlyFirst.length} only in the first, ${comparison.onlySecond.length} only in the second.`,
  );
  return lines.join('\n');
}

export function hasRegression(comparison) {
  return comparison.cases.some((c) => c.change === 'regression');
}

// A case that fell by more than the noise on too few runs to tell: it is run again before the comparison holds.
export function hasCaseToRunAgain(comparison) {
  return comparison.cases.some((c) => c.change === 'run again');
}

function readResult(file) {
  let text;
  try {
    text = readFileSync(file, 'utf8');
  } catch {
    throw new Error(`${file}: cannot be read`);
  }
  try {
    return JSON.parse(text.replace(/^﻿/, ''));
  } catch {
    throw new Error(`${file}: not JSON`);
  }
}

const USAGE = [
  'Usage:',
  '  node evals/compare.mjs [--two-models] <first>.json <second>.json',
  '  node evals/compare.mjs --keep --commit <sha> --out <kept>.json <suite>.json [<more runs>.json ...]',
].join('\n');

function parseArgs(argv) {
  const args = { files: [], keep: false, twoModels: false, commit: null, out: null };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--keep') args.keep = true;
    else if (argv[i] === '--two-models') args.twoModels = true;
    else if (argv[i] === '--commit' || argv[i] === '--out') args[argv[i].slice(2)] = argv[(i += 1)] ?? null;
    else if (argv[i].startsWith('--')) throw new Error(`unknown option ${argv[i]}`);
    else args.files.push(argv[i]);
  }
  return args;
}

function main(argv) {
  try {
    const args = parseArgs(argv);
    if (args.keep) {
      if (!args.commit || !args.out || args.files.length === 0 || args.twoModels) throw new Error(USAGE);
      const kept = keep(
        args.files.map((file) => {
          const raw = readResult(file);
          if (!isRaw(raw)) throw new Error(`${file}: not a result of \`claude plugin eval --json\``);
          return raw;
        }),
        args.commit,
      );
      writeFileSync(args.out, stringifyKept(kept));
      const errors = kept.invocations.reduce((sum, i) => sum + (i.errors ?? 0), 0);
      console.log(`${args.out}: ${describe(kept)}${errors > 0 ? `; ${plural(errors, 'run')} with an error left out` : ''}`);
      return 0;
    }
    if (args.files.length !== 2 || args.commit || args.out) throw new Error(USAGE);
    const [first, second] = args.files.map((file) => {
      try {
        return normalize(readResult(file));
      } catch (error) {
        throw new Error(error.message.startsWith(file) ? error.message : `${file}: ${error.message}`);
      }
    });
    console.log(`first:  ${args.files[0]} — ${describe(first)}`);
    console.log(`second: ${args.files[1]} — ${describe(second)}`);
    const comparison = compare(first, second, { twoModels: args.twoModels });
    console.log(formatComparison(comparison));
    return hasRegression(comparison) || hasCaseToRunAgain(comparison) ? 1 : 0;
  } catch (error) {
    console.error(error.message);
    return 2;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}

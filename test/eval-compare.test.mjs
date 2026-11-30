// Tests for evals/compare.mjs on small made-up results: no eval is run. The functions are checked directly, and
// the exit codes by running the script on files of a temporary folder.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { reduce, keep, stringifyKept, normalize, compare, formatComparison, hasRegression } from '../evals/compare.mjs';

const script = join(dirname(fileURLToPath(import.meta.url)), '..', 'evals', 'compare.mjs');

// A report as an LLM grader holds it, with a path of a machine in it.
const report = (countLine) => `source: D:\\work\\plugin\\evals\\a\\fixture\\src, as it is\n\n${countLine}\n`;

// One run of a raw result. `graders` maps a name to passed; `countLine` is the count line of the report, kept
// by the LLM graders — the ones named `reason-…`.
function rawRun(graders, countLine) {
  const entries = Object.entries(graders);
  const passed = entries.filter(([, ok]) => ok).length;
  return {
    score: passed / entries.length,
    passed: passed === entries.length,
    costUsd: 0.2,
    judgeCostUsd: 0.001,
    durationSeconds: 30,
    error: null,
    tracePath: 'D:\\temp\\eval-1\\out\\trace.jsonl',
    graders: entries.map(([name, ok]) => ({
      name,
      passed: ok,
      scored: true,
      explanation: 'made up',
      ...(name.startsWith('reason-') && countLine ? { evidence: report(countLine) } : {}),
    })),
  };
}

// A raw result as `claude plugin eval --json` writes it. `cases` maps a case name to its runs.
function raw(cases, { model = 'model-a', caseFilter } = {}) {
  const list = Object.entries(cases).map(([name, runs]) => ({
    name,
    dir: `evals\\${name}`,
    promptMarkdown: 'made up',
    arms: { with: runs },
  }));
  return {
    schemaVersion: 1,
    claudeVersion: '9.9.9',
    startedAt: '2030-01-02T03:04:05.000Z',
    durationSeconds: 60,
    costUsd: 0.2 * list.reduce((sum, c) => sum + c.arms.with.length, 0),
    suite: {
      root: 'D:\\work\\plugin',
      ablation: 'none',
      ...(model ? { modelOverride: model } : {}),
      ...(caseFilter ? { caseFilter } : {}),
      concurrency: 8,
      plugins: [{ name: 'simple-architecture', version: '0.0.1', path: 'D:\\work\\plugin' }],
    },
    cases: list,
  };
}

const four = { 'findings-count': true, 'path-a': true, 'reason-a': true };
const eight = { 'findings-count': false, 'path-a': true, 'reason-a': true };
const passing = () => rawRun(four, '4 findings.');
const failing = () => rawRun(eight, '8 findings.');
const clean = (ok = true) => rawRun({ 'no-findings': ok });

function inTempDir(body) {
  const dir = mkdtempSync(join(tmpdir(), 'sa-evals-'));
  try {
    return body(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function runScript(args) {
  return spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
}

test('reduce: a run keeps its score, its graders, the findings its report stated, its time and its cost', () => {
  const kept = reduce(raw({ a: [failing()], b: [clean()] }));
  assert.equal(kept.model, 'model-a');
  assert.equal(kept.date, '2030-01-02');
  assert.equal(kept.claudeVersion, '9.9.9');
  assert.equal(kept.plugin, 'simple-architecture 0.0.1');
  assert.equal(kept.commit, null);
  assert.deepEqual(kept.invocations, [{ cases: 'all', runs: 2, concurrency: 8, durationSeconds: 60, costUsd: 0.4, judgeCostUsd: 0.002 }]);
  assert.deepEqual(kept.cases[0], {
    name: 'a',
    runs: [
      {
        score: 0.67,
        passed: false,
        findings: 8,
        durationSeconds: 30,
        costUsd: 0.2,
        graders: { 'findings-count': false, 'path-a': true, 'reason-a': true },
      },
    ],
  });
});

test('reduce: the findings of a clean case are 0 when `no-findings` passed and unknown when it failed', () => {
  const kept = reduce(raw({ a: [clean(true)], b: [clean(false)], c: [rawRun({ 'reason-a': true }, 'No findings.')] }));
  assert.deepEqual(
    kept.cases.map((c) => c.runs[0].findings),
    [0, null, 0],
  );
});

test('reduce: nothing of the machine the result was made on is kept', () => {
  const text = stringifyKept(keep([raw({ a: [failing()] })], 'abc1234'));
  assert.doesNotMatch(text, /D:|\\\\|trace|fixture|made up/);
});

test('keep: the runs of later results are added to their cases, with the commit and every invocation', () => {
  const kept = keep(
    [raw({ a: [failing()], b: [passing()] }), raw({ a: [passing(), failing()] }, { caseFilter: 'a' })],
    'abc1234',
  );
  assert.equal(kept.commit, 'abc1234');
  assert.deepEqual(
    kept.cases.map((c) => [c.name, c.runs.map((run) => run.passed)]),
    [
      ['a', [false, true, false]],
      ['b', [true]],
    ],
  );
  assert.deepEqual(
    kept.invocations.map((i) => [i.cases, i.runs]),
    [
      ['all', 2],
      ['a', 2],
    ],
  );
});

test('keep: results of two models are refused', () => {
  assert.throws(() => keep([raw({ a: [passing()] }), raw({ a: [passing()] }, { model: 'model-b' })], 'abc1234'), /two models/);
});

test('stringifyKept: the text is JSON that reads back as the same result, one line for each run', () => {
  const kept = keep([raw({ a: [failing(), passing()], b: [clean()] })], 'abc1234');
  const text = stringifyKept(kept);
  assert.deepEqual(JSON.parse(text), kept);
  assert.equal(text.split('\n').filter((line) => line.includes('"score"')).length, 3);
  assert.deepEqual(normalize(JSON.parse(text)), kept);
});

test('normalize: an object that is no result is refused', () => {
  assert.throws(() => normalize({ cases: [] }), /neither/);
  assert.throws(() => normalize(null), /neither/);
});

test('compare: passed → failed is a regression, with the findings and the graders that changed', () => {
  const comparison = compare(reduce(raw({ a: [passing()], b: [clean()] })), reduce(raw({ a: [failing()], b: [clean()] })));
  assert.equal(hasRegression(comparison), true);
  assert.deepEqual(comparison.cases[0], {
    name: 'a',
    change: 'regression',
    states: ['passed', 'failed'],
    findings: ['4', '8'],
    graders: ['findings-count: passed → failed'],
  });
  assert.equal(comparison.cases[1].change, 'same');
  const text = formatComparison(comparison);
  assert.match(text, /^REGRESSION  a: passed → failed; findings 4 → 8; findings-count: passed → failed$/m);
  assert.doesNotMatch(text, /^\S+\s+b:/m);
  assert.match(text, /^2 cases in both: 1 regression, 0 fixed, 0 changed in another way, 1 the same; 0 only in the first, 0 only in the second\.$/m);
});

test('compare: failed → passed is fixed and is no regression', () => {
  const comparison = compare(reduce(raw({ a: [failing()] })), reduce(raw({ a: [passing()] })));
  assert.equal(hasRegression(comparison), false);
  assert.equal(comparison.cases[0].change, 'fixed');
  assert.match(formatComparison(comparison), /^fixed       a: failed → passed; findings 8 → 4; findings-count: failed → passed$/m);
  assert.match(formatComparison(comparison), /^1 case in both: 0 regressions, 1 fixed/m);
});

test('compare: a case that fails in both with another number of findings is changed, not a regression', () => {
  const comparison = compare(reduce(raw({ a: [failing()] })), reduce(raw({ a: [rawRun(eight, '5 findings.')] })));
  assert.equal(hasRegression(comparison), false);
  assert.equal(comparison.cases[0].change, 'changed');
  assert.match(formatComparison(comparison), /^changed     a: failed, as before; findings 8 → 5$/m);
});

test('compare: with several runs the share of passed runs decides', () => {
  const three = keep([raw({ a: [failing()] }), raw({ a: [passing(), failing()] }, { caseFilter: 'a' })], 'abc1234');
  const down = compare(three, reduce(raw({ a: [failing()] })));
  assert.equal(down.cases[0].change, 'regression');
  assert.deepEqual(down.cases[0].states, ['passed in 1 of 3 runs', 'failed']);
  assert.deepEqual(down.cases[0].findings, ['4, 8', '8']);
  const up = compare(three, reduce(raw({ a: [passing()] })));
  assert.equal(up.cases[0].change, 'fixed');
  assert.deepEqual(up.cases[0].graders, ['findings-count: passed in 1 of 3 runs → passed']);
});

test('compare: the same result three times against once is the same', () => {
  const three = keep([raw({ a: [failing()] }), raw({ a: [failing(), failing()] }, { caseFilter: 'a' })], 'abc1234');
  assert.equal(compare(three, reduce(raw({ a: [failing()] }))).cases[0].change, 'same');
});

test('compare: cases and graders of one result only are named', () => {
  const first = reduce(raw({ a: [passing()], old: [clean()] }));
  const second = reduce(raw({ a: [rawRun({ ...four, 'path-b': true }, '4 findings.')], new: [clean()] }));
  const comparison = compare(first, second);
  assert.deepEqual(comparison.onlyFirst, ['old']);
  assert.deepEqual(comparison.onlySecond, ['new']);
  assert.deepEqual(comparison.cases[0].graders, ['path-b: only in the second']);
  assert.equal(hasRegression(comparison), false);
  const text = formatComparison(comparison);
  assert.match(text, /^only in the first: old$/m);
  assert.match(text, /^only in the second: new$/m);
  assert.match(text, /1 only in the first, 1 only in the second\.$/m);
});

test('compare: two models are refused, and a model that is not recorded is a warning', () => {
  const a = reduce(raw({ a: [passing()] }));
  assert.throws(() => compare(a, reduce(raw({ a: [passing()] }, { model: 'model-b' }))), /two models, model-a and model-b/);
  const unknown = compare(a, reduce(raw({ a: [passing()] }, { model: null })));
  assert.equal(unknown.modelUnknown, true);
  assert.match(formatComparison(unknown), /^Warning: a result does not record its model/);
});

test('compare: with twoModels the results of two models are compared, and the comparison names both', () => {
  const a = reduce(raw({ a: [passing()], b: [clean()] }));
  const b = reduce(raw({ a: [failing()], b: [clean()] }, { model: 'model-b' }));
  const comparison = compare(a, b, { twoModels: true });
  assert.deepEqual(comparison.models, ['model-a', 'model-b']);
  assert.equal(comparison.cases[0].change, 'regression');
  const text = formatComparison(comparison);
  assert.match(text, /^Two models: model-a → model-b. /);
  assert.match(text, /^REGRESSION  a: passed → failed; findings 4 → 8; findings-count: passed → failed$/m);
  const same = compare(a, reduce(raw({ a: [passing()], b: [clean()] })), { twoModels: true });
  assert.equal(same.models, null);
  assert.doesNotMatch(formatComparison(same), /Two models/);
});

test('the script: --keep writes the kept form, and a raw result is compared with it', () => {
  inTempDir((dir) => {
    const file = (name, value) => {
      const path = join(dir, name);
      writeFileSync(path, typeof value === 'string' ? value : JSON.stringify(value));
      return path;
    };
    const suite = file('suite.json', raw({ a: [failing()], b: [clean()] }));
    const more = file('more.json', raw({ a: [failing(), failing()] }, { caseFilter: 'a' }));
    const keptPath = join(dir, 'kept.json');

    const kept = runScript(['--keep', '--commit', 'abc1234', '--out', keptPath, suite, more]);
    assert.equal(kept.status, 0, kept.stderr);
    assert.match(kept.stdout, /commit abc1234, model-a, 2030-01-02, 2 cases, 4 runs/);
    assert.equal(JSON.parse(readFileSync(keptPath, 'utf8')).cases[0].runs.length, 3);

    const same = runScript([keptPath, suite]);
    assert.equal(same.status, 0, same.stderr);
    assert.match(same.stdout, /2 cases in both: 0 regressions, 0 fixed, 0 changed in another way, 2 the same/);
    assert.match(same.stdout, /^second: .* — commit not recorded, model-a, 2030-01-02, 2 cases, 2 runs$/m);

    // A file with a byte order mark, as a redirect of some shells writes it.
    const worse = file('worse.json', '\uFEFF' + JSON.stringify(raw({ a: [failing()], b: [clean(false)] })));
    const regression = runScript([keptPath, worse]);
    assert.equal(regression.status, 1, regression.stderr);
    assert.match(regression.stdout, /^REGRESSION  b: passed → failed; findings 0 → \?; no-findings: passed → failed$/m);

    const otherModel = runScript([keptPath, file('other.json', raw({ a: [failing()] }, { model: 'model-b' }))]);
    assert.equal(otherModel.status, 2);
    assert.match(otherModel.stderr, /two models/);
    assert.equal(otherModel.stdout.includes('cases in both'), false);

    const twoModels = runScript(['--two-models', keptPath, file('other-same.json', raw({ a: [failing()], b: [clean()] }, { model: 'model-b' }))]);
    assert.equal(twoModels.status, 0, twoModels.stderr);
    assert.match(twoModels.stdout, /^Two models: model-a → model-b. /m);
    assert.match(twoModels.stdout, /2 cases in both: 0 regressions/);
    assert.equal(runScript(['--two-models', '--keep', '--commit', 'abc1234', '--out', keptPath, suite]).status, 2);

    assert.equal(runScript([keptPath]).status, 2);
    assert.equal(runScript([keptPath, join(dir, 'missing.json')]).status, 2);
    assert.equal(runScript([keptPath, file('text.json', 'not json')]).status, 2);
    assert.equal(runScript([keptPath, file('object.json', { cases: 1 })]).status, 2);
    assert.equal(runScript(['--keep', '--out', keptPath, suite]).status, 2);
    assert.equal(runScript(['--keep', '--commit', 'abc1234', '--out', keptPath, keptPath]).status, 2);
  });
});

// Run with Node 20+ alongside models.json. All inputs are frozen, with no network calls.
import { readFile, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const file = name => new URL(name, import.meta.url);
const data = JSON.parse(await readFile(file('models.json'), 'utf8'));
const { models } = data;
const sample = models.filter(m => !m.heldOut);
assert.equal(data.index, '5.0.2');
assert.equal(new Set(models.map(m => m.slug)).size, models.length);
assert.deepEqual(models.filter(m => m.heldOut).map(m => m.name).sort(), ['Mistral 5 Flash', 'Mistral 5 Nano']);
assert.equal(sample.length, 35);
for (const m of models) {
  assert(m.totalB >= m.activeB && m.activeB > 0 && m.outputK > 0);
  assert(Number.isInteger(m.score) && m.score >= 0);
  assert.match(m.month, /^202[56]-(0[1-9]|1[0-2])$/);
  assert(m.source.endsWith('/' + m.slug));
}

const designs = {
  S: ['active'],
  C: ['active', 'output'],
  F: ['active', 'output', 'total', 'month'],
};
function features(m, key) {
  const values = {
    active: Math.log10(m.activeB),
    output: Math.log10(m.outputK),
    total: Math.log10(m.totalB),
    month: (Number(m.month.slice(0, 4)) - 2026) * 12 + Number(m.month.slice(5)) - 12,
  };
  return [1, ...designs[key].map(k => values[k])];
}
const dot = (a, b) => a.reduce((acc, x, i) => acc + x * b[i], 0);
const mean = a => a.reduce((s, v) => s + v, 0) / a.length;

// Least squares by Householder QR. Return null for singular resamples.
function fit(rows, key) {
  const a = rows.map(m => [...features(m, key), m.score]);
  const p = designs[key].length + 1;
  for (let j = 0; j < p; j++) {
    const v = a.slice(j).map(r => r[j]);
    const norm = Math.hypot(...v);
    if (norm < 1e-10) return null;
    v[0] += v[0] < 0 ? -norm : norm;
    const scale = 2 / dot(v, v);
    for (let k = j; k <= p; k++) {
      const t = scale * v.reduce((sum, x, i) => sum + x * a[j + i][k], 0);
      v.forEach((x, i) => { a[j + i][k] -= t * x; });
    }
  }
  const beta = Array(p).fill(0);
  for (let j = p - 1; j >= 0; j--) beta[j] = (a[j][p] - dot(beta, a[j])) / a[j][j];
  return beta;
}

let state = 20261218;
function draw(n) {
  state = (Math.imul(1664525, state) + 1013904223) >>> 0;
  return Math.floor(n * state / 2 ** 32);
}
const labs = [...new Set(sample.map(m => m.lab))];
const groups = labs.map(lab => sample.filter(m => m.lab === lab));
const resamples = Array.from({ length: 2000 }, () => labs.flatMap(() => groups[draw(groups.length)]));
const recent = sample.filter(m => m.month >= '2026-10');
const fits = {};
for (const key of Object.keys(designs)) {
  const beta = fit(sample, key);
  const recentBeta = fit(recent, key);
  const byLab = new Map(labs.map(lab => [lab, fit(sample.filter(m => m.lab !== lab), key)]));
  const draws = resamples.map(rows => fit(rows, key)).filter(Boolean);
  for (const m of models) {
    const x = features(m, key);
    const residual = b => m.score - dot(x, b);
    const values = draws.map(residual).sort((a, b) => a - b);
    const q = p => values[Math.floor((values.length - 1) * p)];
    m[key] = { predicted: dot(x, beta), raw: residual(beta), interval: [q(.025), q(.975)],
      omitLab: residual(byLab.get(m.lab) ?? beta), recent: residual(recentBeta) };
  }
  const errors = sample.map(m => m[key].raw);
  for (const j of beta.keys()) {
    assert(Math.abs(dot(errors, sample.map(m => features(m, key)[j]))) < 1e-7);
  }
  const avg = mean(sample.map(m => m.score));
  const r2 = 1 - mean(errors.map(v => v ** 2)) / mean(sample.map(m => (m.score - avg) ** 2));
  fits[key] = { terms: ['intercept', ...designs[key]], beta, r2, draws: draws.length,
    labMAE: mean(sample.map(m => Math.abs(m[key].omitLab))) };
}
const result = { ...data, n: sample.length, labs: labs.length, recentN: recent.length, fits };
const json = JSON.stringify(result, (_, v) => typeof v === 'number' ? +v.toFixed(7) : v, 2) + '\n';
const columns = ['name', 'setting', 'lab', 'month', 'activeB', 'totalB', 'outputK', 'score', 'heldOut', 'source', 'card'];
const keys = Object.keys(fits);
const csv = [[...columns, ...keys.map(k => 'KHI-' + k)].join(','), ...models.map(m =>
  [...columns.map(k => JSON.stringify(m[k] ?? '')), ...keys.map(k => m[k].raw.toFixed(4))].join(',')
)].join('\n') + '\n';
for (const [name, content] of [['analysis.json', json], ['models.csv', csv]]) {
  if (process.argv.includes('--check')) assert.equal((await readFile(file(name), 'utf8')).replaceAll('\r\n', '\n'), content);
  else await writeFile(file(name), content);
}
console.log('Verified', sample.length, 'reference models and two held-out previews.');

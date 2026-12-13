// 2026-12-13 gamedealwave → gamebeat 301 매핑 시험.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkRedirects, parseRedirects, MOVE_SLUGS, MOVE_TARGET } from '../scripts/check-redirects.mjs';

const file = 'public/_redirects';
const text = readFileSync(file, 'utf8');

test('shipped _redirects maps all ten moved pages to gamebeat 301 and ends with a catch-all', () => {
  assert.deepEqual(checkRedirects(text), []);
  const rules = parseRedirects(text);
  assert.equal(rules[rules.length - 1].from, '/*');
  assert.equal(rules.filter((r) => r.from.startsWith('/picks/')).length, MOVE_SLUGS.length);
  for (const slug of MOVE_SLUGS) {
    const r = rules.find((x) => x.from === '/picks/' + slug + '/');
    assert.equal(r.to, MOVE_TARGET);
    assert.equal(r.status, 301);
  }
});

test('a missing moved page, wrong target, loop or missing catch-all is refused', () => {
  const drop = text.replace(/^\/picks\/xbox-wireless-controller-checklist\/.*$/m, '');
  assert.ok(checkRedirects(drop).includes('missing-rule:xbox-wireless-controller-checklist'));
  const wrong = text.replace('https://gamebeat.online/picks/  301', 'https://gamedealwave.online/picks/  301');
  assert.ok(checkRedirects(wrong).some((x) => x.startsWith('redirect-loop')));
  const noCatch = text.replace(/^\/\*.*$/m, '');
  assert.ok(checkRedirects(noCatch).includes('catch-all-not-last'));
  const temp = text.replace('https://gamebeat.online/picks/  301', 'https://gamebeat.online/picks/  302');
  assert.ok(checkRedirects(temp).some((x) => x.startsWith('not-301')));
  const dup = text.replace('/*  https://gamebeat.online/  301', '/picks/xbox-wireless-controller-checklist/  https://gamebeat.online/picks/  301\n/*  https://gamebeat.online/  301');
  assert.ok(checkRedirects(dup).includes('duplicate-source'));
});

test('parseRedirects ignores comments and blank lines', () => {
  const rules = parseRedirects('# c\n\n/picks/a/  https://gamebeat.online/  301\n');
  assert.deepEqual(rules, [{ from: '/picks/a/', to: 'https://gamebeat.online/', status: 301, extra: [], raw: '/picks/a/  https://gamebeat.online/  301' }]);
});

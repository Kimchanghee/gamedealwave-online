import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

// 2026-12-13: AdSense was removed (old account ca-pub-4490818204529253) and rebuilt as a
// config-gated toggle: src/data/monetization.json 의 adsenseClient 에 새 계정(withchcompany)의
// ca-pub-… 값만 넣으면 된다. 비어 있으면 흔적이 0건이어야 한다.
test('monetization.json carries empty ad/analytics slots by default', () => {
  const m = JSON.parse(readFileSync('src/data/monetization.json', 'utf8'));
  for (const key of ['adsenseClient', 'ga4Id', 'gscVerification']) {
    assert.equal(typeof m[key], 'string', `${key} must be a string`);
    assert.equal(m[key], '', `${key} must stay empty until the owner fills it`);
  }
});

test('layout renders AdSense only when adsenseClient is set', () => {
  const base = readFileSync('src/layouts/Base.astro', 'utf8');
  assert.match(base, /\{site\.adsenseClient && <meta name="google-adsense-account"/);
  assert.match(base, /\{site\.adsenseClient && \(\s*<script is:inline async src=\{`https:\/\/pagead2\.googlesyndication\.com/);
  const slot = readFileSync('src/components/AdSlot.astro', 'utf8');
  assert.match(slot, /\{client && slot && \(/);
});

test('built pages carry no advertising loader or account meta while ads are off', () => {
  for (const page of ['dist/index.html', 'dist/privacy/index.html']) {
    if (!existsSync(page)) continue;
    const html = readFileSync(page, 'utf8');
    assert.ok(!html.includes('pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'), page);
    assert.ok(!html.includes('name="google-adsense-account"'), page);
  }
});

test('ads.txt is generated from the configured publisher id (empty while ads are off)', () => {
  assert.ok(!existsSync('public/ads.txt'), 'static ads.txt must not pin an old publisher id');
  const route = readFileSync('src/pages/ads.txt.ts', 'utf8');
  assert.match(route, /site\.adsenseClient/);
});

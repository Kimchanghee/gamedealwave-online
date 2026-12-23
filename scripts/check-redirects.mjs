// gamedealwave → gamebeat 301 매핑 검사 (2026-12-13).
// dist/_redirects 가 있어야 하고, 이관 10쪽이 모두 301 로 잡혀 있어야 하며, catch-all 이 마지막이어야 한다.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export const MOVE_TARGET = 'https://gamebeat.online/picks/';
export const CATCH_ALL = '/*';

/** 이관 대상 10쪽(파일명 = 슬러그). docs/301-merge-20261213.md 표와 같은 목록이어야 한다. */
export const MOVE_SLUGS = [
  'ps-portal-remote-player-requirements-check',
  'ps5-disc-drive-slim-pro-model-fit-pairing-check',
  'ps5-media-remote-tv-ir-volume-battery-check',
  'dualsense-edge-buying-checklist',
  'dualsense-charging-station-edge-two-controllers-check',
  'xbox-wireless-controller-checklist',
  'switch2-pro-controller-switch1-compat-check',
  'c50-1tb-xbox-expansion-vs-usb-play-check',
  'seagate-1tb-xbox-card-series-x-s-only-check',
  '8bitdo-usb-wireless-adapter-2-bluetooth-only-check',
];

/** 301 하지 않고 자기 도메인에서 그대로 주는 파일(IndexNow 키·사이트맵). from === to, 200 이어야 한다. */
export const KEEP_PATHS = ['/ca4c78e1dd12f2678364a05ecfa37e33.txt', '/sitemap-index.xml', '/sitemap-0.xml'];

export function parseRedirects(text) {
  return String(text)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((l) => {
      const [from, to, status, ...rest] = l.split(/\s+/);
      return { from, to, status: Number(status), extra: rest, raw: l };
    });
}

export function checkRedirects(text, { slugs = MOVE_SLUGS, contentDir = 'src/content/posts' } = {}) {
  const p = [];
  const rules = parseRedirects(text);
  if (!rules.length) return ['redirects-empty'];
  const last = rules[rules.length - 1];
  if (last.from !== CATCH_ALL) p.push('catch-all-not-last');
  if (rules.filter((r) => r.from === CATCH_ALL).length !== 1) p.push('catch-all-count');
  for (const k of KEEP_PATHS) if (!rules.some((r) => r.from === k && r.to === k && r.status === 200)) p.push('missing-keep:' + k);
  for (const r of rules) {
    if (KEEP_PATHS.includes(r.from) && r.to === r.from && r.status === 200 && !r.extra.length) continue;
    if (![301, 302, 303, 307, 308].includes(r.status)) p.push('bad-status:' + r.raw);
    if (!/^https:\/\//.test(r.to)) p.push('not-https:' + r.from);
    if (r.to.includes('gamedealwave.online')) p.push('redirect-loop:' + r.from);
    if (r.extra.length) p.push('trailing-tokens:' + r.from);
  }
  const byFrom = new Map(rules.map((r) => [r.from, r]));
  if (byFrom.size !== rules.length) p.push('duplicate-source');
  for (const slug of slugs) {
    const from = '/picks/' + slug + '/';
    const r = byFrom.get(from);
    if (!r) p.push('missing-rule:' + slug);
    else {
      if (r.to !== MOVE_TARGET) p.push('wrong-target:' + slug);
      if (r.status !== 301) p.push('not-301:' + slug);
    }
    if (contentDir && existsSync(contentDir) && !existsSync(join(contentDir, slug + '.md'))) p.push('no-such-page:' + slug);
  }
  return p;
}

if (process.argv[1] && process.argv[1].endsWith('check-redirects.mjs')) {
  const file = process.argv[2] || (existsSync('dist/_redirects') ? 'dist/_redirects' : 'public/_redirects');
  if (!existsSync(file)) {
    console.error('redirects file missing: ' + file);
    process.exit(1);
  }
  const problems = checkRedirects(readFileSync(file, 'utf8'));
  if (problems.length) {
    console.error('REDIRECTS FAIL (' + problems.length + ')');
    for (const x of problems) console.error(' - ' + x);
    process.exit(1);
  }
  console.log('REDIRECTS PASS: ' + MOVE_SLUGS.length + ' moved pages + catch-all (' + file + ')');
}

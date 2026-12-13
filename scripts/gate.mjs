import { isApprovedAmazonEventLink } from '../src/lib/amazon-event-links.mjs';
// pnpm gate — fails (exit 1) unless every built page passes the CONTRACT §4 publish gate
// and every post passes the SHOPPING commerce gate. Run after `pnpm build`.
// Usage: node scripts/gate.mjs [--slug <post-slug>]   (--slug limits the commerce gate to one post; page gate always runs)
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { parse } from 'node-html-parser';
import { site, productHref, isAffiliateMode, AMAZON_STATEMENT, amazonTag, programActive, providerForHost, PROGRAMS } from '../src/site.config.ts';
import { checkAffiliates } from './affiliate-check.mjs';
import { checkPostSource, splitMd, readLog, PLACEHOLDER, words } from './gate-lib.mjs';

const ROOT = process.cwd();
const DIST = join(ROOT, 'dist');
const onlySlug = process.argv.includes('--slug') ? process.argv[process.argv.indexOf('--slug') + 1] : null;
const fails = [];
const fail = (where, msg) => fails.push(`${where}: ${msg}`);
if (!existsSync(DIST)) { console.error('gate: dist/ missing, run pnpm build first'); process.exit(1); }

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) { const p = join(dir, f); if (statSync(p).isDirectory()) walk(p, out); else if (f.endsWith('.html')) out.push(p); }
  return out;
}
const sitemapXml = readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f)).map((f) => readFileSync(join(DIST, f), 'utf8')).join('');
const sitemapLocs = new Set([...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]));
if (!sitemapLocs.size) fail('sitemap', 'no sitemap locs found');
for (const f of ['robots.txt', 'ads.txt', 'llms.txt', 'llms-full.txt', 'rss.xml', 'sitemap-index.xml', '_redirects', `${site.indexNowKey}.txt`]) if (!existsSync(join(DIST, f))) fail('site', `missing /${f}`);
// 2026-12-13: gamebeat 301 병합 매핑이 빌드 산출물에 그대로 들어갔는지 확인한다.
if (existsSync(join(DIST, '_redirects'))) {
  const { checkRedirects } = await import('./check-redirects.mjs');
  for (const x of checkRedirects(readFileSync(join(DIST, '_redirects'), 'utf8'))) fail('_redirects', x);
}
// ads.txt 는 설정(monetization.json 의 adsenseClient)에서 생성된다. 광고가 꺼져 있으면 비어 있어야 한다.
if (existsSync(join(DIST, 'ads.txt'))) {
  const content = readFileSync(join(DIST, 'ads.txt'), 'utf8');
  const want = (/^(?:ca-)?(pub-\d{10,20})$/.exec(String(site.adsenseClient || '')) ?? [])[1];
  if (want ? !content.includes(`google.com, ${want}, DIRECT, f08c47fec0942fa0`) : content.trim() !== '') fail('ads.txt', 'does not match adsenseClient');
}

// Ads gate (2026-12-13): AdSense was removed from the site entirely; no page may load the AdSense
// script, carry the account meta or hold an ad unit. ads.txt is kept and checked above.
for (const f of walk(DIST).filter((f) => f.endsWith('.html'))) {
  const h = readFileSync(f, 'utf8');
  // 2026-12-13: 광고는 설정 기반 토글. adsenseClient 가 비면 흔적이 없어야 하고, 값이 있으면 메타·로더가 있어야 한다.
  if (!site.adsenseClient) {
    if (/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js|class="adsbygoogle"|google-adsense-account|class="adslot"/.test(h)) {
      fail(f.slice(DIST.length), 'AdSense trace present but adsenseClient is empty');
    }
  } else {
    if (!h.includes(`name="google-adsense-account" content="${site.adsenseClient}"`)) fail(f.slice(DIST.length), 'adsenseClient set but account meta missing');
    if (!h.includes(`pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsenseClient}`)) fail(f.slice(DIST.length), 'adsenseClient set but pagead2 loader missing');
  }
}
if (existsSync(join(DIST, 'robots.txt')) && /Disallow:\s*\/\s*$/m.test(readFileSync(join(DIST, 'robots.txt'), 'utf8'))) fail('robots.txt', 'blocks crawling');

for (const m of checkAffiliates(ROOT)) fail('affiliates', m);
const pages = walk(DIST);
let checked = 0;
for (const file of pages) {
  const rel = relative(DIST, file).split(sep).join('/');
  const is404 = rel === '404.html';
  const route = is404 ? '/404/' : '/' + rel.replace(/index\.html$/, '');
  const html = readFileSync(file, 'utf8');
  const doc = parse(html);
  const where = route;
  checked++;
  const title = doc.querySelector('title')?.text ?? '';
  const desc = doc.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
  if ([...title].length < 50 || [...title].length > 60) fail(where, `title length ${[...title].length} (50-60): ${title}`);
  if ([...desc].length < 150 || [...desc].length > 160) fail(where, `description length ${[...desc].length} (150-160)`);
  const canon = doc.querySelector('link[rel="canonical"]')?.getAttribute('href');
  if (canon !== `${site.url}${route}`) fail(where, `canonical ${canon} != ${site.url}${route}`);
  if (/noindex/i.test(doc.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '')) fail(where, 'noindex present');
  if (!doc.querySelector('meta[property="og:image"]')) fail(where, 'og:image missing');
  const ogImg = doc.querySelector('meta[property="og:image"]')?.getAttribute('content') ?? '';
  if (ogImg.startsWith(site.url) && !existsSync(join(DIST, ogImg.slice(site.url.length)))) fail(where, `og:image file missing ${ogImg}`);
  if (!is404 && !sitemapLocs.has(`${site.url}${route}`)) fail(where, 'not in sitemap');
  const main = doc.querySelector('main');
  const visible = (main?.text ?? '').replace(/\s+/g, ' ');
  for (const p of PLACEHOLDER) if (p.test(visible)) fail(where, `placeholder text ${p}`);
  const internal = (main?.querySelectorAll('a') ?? []).filter((a) => (a.getAttribute('href') ?? '').startsWith('/'));
  if (internal.length < 2) fail(where, `internal links in main: ${internal.length} (<2)`);
  // JSON-LD valid + matches visible
  const h1 = main?.querySelector('h1')?.text.trim() ?? '';
  for (const s of doc.querySelectorAll('script[type="application/ld+json"]')) {
    let j; try { j = JSON.parse(s.innerHTML); } catch { fail(where, 'invalid JSON-LD'); continue; }
    for (const n of j['@graph'] ?? [j]) {
      // 상품·가격 주장 금지. Product 는 허용하되 offers/review/aggregateRating 같은 검증 불가한 주장은 금지한다.
      if (['Review', 'AggregateRating', 'Offer'].includes(n['@type'])) fail(where, `forbidden LD type ${n['@type']}`);
      if (n['@type'] === 'Product' && Object.keys(n).some((k) => ['offers', 'review', 'aggregateRating'].includes(k))) fail(where, 'Product LD carries an offers/review claim');
      if (n['@type'] === 'Article' && n.headline !== h1) fail(where, `LD headline != h1 (${n.headline} / ${h1})`);
      if (n['@type'] === 'FAQPage') for (const q of n.mainEntity) {
        if (!visible.includes(q.name)) fail(where, `FAQ question not visible: ${q.name}`);
        if (!visible.includes(q.acceptedAnswer.text)) fail(where, `FAQ answer not visible: ${q.name}`);
      }
    }
  }
  const isGuide = route.startsWith('/guides/') && route !== '/guides/';
  const isPick = route.startsWith('/picks/') && route !== '/picks/';
  if (isGuide || isPick) {
    const ans = main.querySelector('[data-answer]');
    if (!ans) fail(where, 'direct answer block missing');
    else { const w = words(ans.text); if (w < 20 || w > 75) fail(where, `direct answer ${w} words`); }
    if (!main.querySelector('.sources li a')) fail(where, 'sources missing');
    const art = main.querySelector('article');
    if (art && words(art.text) < 700) fail(where, `article ${words(art.text)} words < 700`);
    const qh = art?.querySelectorAll('h2').filter((h) => h.text.trim().endsWith('?')).length ?? 0;
    if (qh < 4) fail(where, `question-shaped H2s ${qh} < 4`);
  }
  if (isPick && (!onlySlug || route === `/picks/${onlySlug}/`)) {
    const art = main.querySelector('article');
    const first = art?.childNodes.find((n) => n.nodeType === 1);
    if (!first || first.getAttribute('data-disclosure') === undefined) fail(where, 'disclosure is not the first block of the post');
    const outboundLinks = doc.querySelectorAll('a[data-outbound], a.product-link');
    const eventLinks = outboundLinks.filter((a) => isApprovedAmazonEventLink(a.getAttribute('href')));
    if (eventLinks.length > 1) fail(where, 'at most one Amazon event hub is allowed');
    for (const a of eventLinks) if (a.getAttribute('rel') !== 'sponsored nofollow noopener') fail(where, 'event hub disclosure rel is missing');
    const links = outboundLinks.filter((a) => !isApprovedAmazonEventLink(a.getAttribute('href')));
    const hrefs = new Set(links.map((a) => a.getAttribute('href')));
    if (links.length < 3) fail(where, `expected rail/inline/end product links, found ${links.length}`);
    if (hrefs.size !== 1) fail(where, `product hrefs differ: ${[...hrefs].join(' | ')}`);
    for (const a of links) if (a.getAttribute('rel') !== 'sponsored nofollow noopener') fail(where, `rel="${a.getAttribute('rel')}" on product link`);
    const href = [...hrefs][0] ?? '';
    if (isAffiliateMode()) {
      if (!href.includes(`tag=${amazonTag()}`)) fail(where, 'affiliate mode on but product link has no tag');
      if (!doc.querySelector('footer')?.text.includes(AMAZON_STATEMENT)) fail(where, 'Amazon statement missing in footer');
      if (!(art?.text ?? '').includes(AMAZON_STATEMENT)) fail(where, 'Amazon statement missing near links');
    } else if (/[?&]tag=/.test(href) && providerForHost(new URL(href).hostname) === 'amazon') fail(where, 'tag present while amazonTag is empty');
    let prov = null; try { prov = providerForHost(new URL(href).hostname); } catch {}
    if (prov && prov !== 'amazon') {
      if (!programActive(prov)) fail(where, `${prov} program inactive but a product link is published`);
      else {
        const f = PROGRAMS[prov].linkFormat;
        if (f?.type === 'query' && new URL(href).searchParams.get(f.param) !== PROGRAMS[prov].id.trim()) fail(where, `${prov} link lacks ${f.param}`);
        if (!(art?.text ?? '').includes(PROGRAMS[prov].disclosure)) fail(where, `${prov} disclosure missing near links`);
      }
      if ((art?.text ?? '').includes(AMAZON_STATEMENT)) fail(where, 'Amazon statement on a non-Amazon page');
    }
    for (const img of art?.querySelectorAll('img') ?? []) {
      const src = img.getAttribute('src') ?? '';
      if (!img.getAttribute('alt')) fail(where, `img without alt ${src}`);
      if (src.startsWith('/') && !existsSync(join(DIST, src))) fail(where, `img file missing ${src}`);
    }
  }
}

// commerce gate on sources (posts); _examples excluded here (see gate-examples.mjs)
const postDir = join(ROOT, 'src/content/posts');
const posts = existsSync(postDir) ? readdirSync(postDir).filter((f) => f.endsWith('.md') && !f.startsWith('_')).map((f) => ({ f, ...splitMd(readFileSync(join(postDir, f), 'utf8')) })) : [];
const log = readLog(join(ROOT, 'ops/publish-log.jsonl'));
for (const p of posts) {
  if (onlySlug && p.fm.slug !== onlySlug) continue;
  const errs = checkPostSource(p.fm, p.body, {
    allowlist: site.providerAllowlist, log, otherPosts: posts.map((o) => ({ slug: o.fm.slug, productUrl: o.fm.product?.url })),
    publicDir: join(ROOT, 'public'), rootDir: ROOT,
  });
  for (const e of errs) fail(`post ${p.f}`, e);
  if (!existsSync(join(DIST, 'picks', String(p.fm.slug), 'index.html'))) fail(`post ${p.f}`, 'not built');
  else {
    const built = readFileSync(join(DIST, 'picks', String(p.fm.slug), 'index.html'), 'utf8');
    if (!built.includes(productHref(p.fm.product.url, p.fm.product.provider).replace(/&/g, '&amp;'))) fail(`post ${p.f}`, 'built page lacks exact product href');
  }
}
if (onlySlug && !posts.some((p) => p.fm.slug === onlySlug)) fail('gate', `no post with slug ${onlySlug}`);

if (fails.length) {
  console.error(`GATE FAIL (${fails.length})`);
  for (const f of fails) console.error(' - ' + f);
  process.exit(1);
}
console.log(`GATE PASS: ${checked} pages, ${posts.length} posts, affiliate mode ${isAffiliateMode() ? 'ON' : 'OFF'}`);

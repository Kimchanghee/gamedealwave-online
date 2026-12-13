import affiliatesConfig from './data/affiliates.json' with { type: 'json' };
import monetization from './data/monetization.json' with { type: 'json' };
import { AMAZON_STATEMENT, isActive, providerForHost as hostToProvider, amazonTagValue, hrefFor, disclosureText, type Programs } from './lib/affiliate-core.ts';
// Single source of site identity + monetization wiring. Erasable TS only (also imported by Node scripts).
// Merge both: astro.config (rehype link rewriting) sees process.env but an import.meta.env without PUBLIC_* values.
const env: Record<string, string | undefined> = {
  ...((globalThis as any).process?.env ?? {}),
  ...(((import.meta as any).env as Record<string, string | undefined>) ?? {}),
};

export const site = {
  domain: 'gamedealwave.online',
  url: 'https://gamedealwave.online',
  name: 'GameDealWave',
  tagline: 'Read the fine print before the checkout.',
  description:
    'GameDealWave writes buying checklists for consoles, games, gift cards, storage and controllers, so you can tell whether a listing fits your console before you pay.',
  locale: 'en-US',
  // 아래 ID는 src/data/monetization.json(설정 파일)에 넣으면 head에 그대로 출력된다. 환경변수가 있으면 그쪽이 우선.
  // 빈 문자열이면 아무것도 출력하지 않는다(광고 흔적 0건).
  ga4Id: env.PUBLIC_GA4_ID ?? (monetization as any).ga4Id ?? '',
  gscVerification: env.PUBLIC_GSC_VERIFICATION ?? (monetization as any).gscVerification ?? '',
  /** 새 애드센스 계정(withchcompany)의 ca-pub-… 값. 비어 있으면 계정 메타·로더·광고단위가 모두 꺼진다. */
  adsenseClient: env.PUBLIC_ADSENSE_CLIENT ?? (monetization as any).adsenseClient ?? '',
  naverVerification: '',
  contactEmail: 'contact@gamedealwave.online',
  // Amazon Associates (US). Not issued yet: '' => plain amazon.com product links, no tag, no Associates statement.
  amazonTag: env.PUBLIC_AMAZON_TAG ?? '',
  affiliate: { amazonStoreUrl: '' },
  indexNowKey: 'ca4c78e1dd12f2678364a05ecfa37e33',
  siteUpdated: '2026-10-15',
  providerAllowlist: Object.fromEntries(Object.entries((affiliatesConfig as any).programs).map(([k, p]: [string, any]) => [k, [...p.hosts, ...(p.trackingHosts ?? [])]])) as Record<string, string[]>,
  categories: [
    { slug: 'consoles', name: 'Consoles', code: 'CON', seoTitle: 'Console Buying Checklists: Models, Bundles and Region Checks',
      blurb: "Checklists for buying a PlayStation, Xbox or Nintendo console: model numbers, disc versus digital editions, bundle contents, and what to confirm at checkout." },
    { slug: 'games', name: 'Games & editions', code: 'GAM', seoTitle: 'Game Edition Checklists: Standard, Deluxe and Digital Codes',
      blurb: "How to read game listings before you buy: standard, deluxe and collector editions, codes in a box, Switch 2 game-key cards, and PS4 to PS5 upgrade rules." },
    { slug: 'gift-cards', name: 'Gift cards & wallet funds', code: 'GFT', seoTitle: 'Gaming Gift Card Checklists: Regions, Limits and Scam Signs',
      blurb: "Checklists for PlayStation, Xbox, Nintendo eShop and Steam gift cards: region matching, delivery formats, and the scam patterns the FTC warns shoppers about." },
    { slug: 'storage', name: 'Storage', code: 'STO', seoTitle: 'Console Storage Checklists: PS5 SSDs, Xbox Cards, microSD',
      blurb: "Storage checklists for consoles: PS5 M.2 SSD rules and heatsink limits, Xbox Series expansion cards versus USB drives, and Switch microSD Express cards." },
    { slug: 'controllers', name: 'Controllers', code: 'CTL', seoTitle: 'Controller Checklists: Compatibility, Drift and Batteries',
      blurb: "Controller checklists: platform compatibility, official versus licensed pads, wired or wireless, battery types, stick drift, and what pro controllers add." },
  ],
};

export { AMAZON_STATEMENT };
export const NO_TAG_STATEMENT =
  'Product links go to Amazon product pages without an affiliate tag. We earn nothing from them today; if that changes, this notice changes first.';

export const PROGRAMS = (affiliatesConfig as any).programs as Programs;
const GENERIC_RETAILER = 'This post contains links to a retailer. We may earn a commission if that link is an affiliate link.';

export function programActive(provider: string): boolean {
  return isActive(PROGRAMS, provider);
}
export function amazonTag(): string {
  return amazonTagValue(PROGRAMS, site.amazonTag);
}
export function isAffiliateMode(): boolean {
  return amazonTag().length > 0;
}
export function providerForHost(host: string): string | null {
  return hostToProvider(PROGRAMS, host);
}

export function disclosureFor(provider: string): string {
  return disclosureText(PROGRAMS, provider, { envTag: site.amazonTag, amazonOff: NO_TAG_STATEMENT, generic: GENERIC_RETAILER });
}

// Always the full set: harmless on untagged links, mandatory once a program is on (commerce gate checks it).
export function productRel(): string {
  return 'sponsored nofollow noopener';
}

export function productHref(raw: string, provider?: string): string {
  return hrefFor(PROGRAMS, raw, provider, site.amazonTag);
}

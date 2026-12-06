// Centralized SEO Metadata Engine for securesmm.in
// Ensures clean, duplicate-free, and high-impact SEO metadata for public and private routes.

export interface SeoConfig {
  title: string;
  description: string;
  canonicalPath?: string;
  noIndex?: boolean;
  ogType?: string;
  image?: string;
}

export const CANONICAL_SITE_URL = 'https://securesmm.in';
export const DEFAULT_OG_IMAGE = 'https://securesmm.in/favicon-512x512.png';

export const PRIMARY_SEO: SeoConfig = {
  title: 'securesmm.in – Automated Social Growth & Reseller Hub',
  description:
    'Launch instant Instagram, YouTube, Telegram & Facebook campaigns on securesmm.in with transparent wholesale pricing, live tracking, and zero-fee UPI.',
  canonicalPath: '/',
  noIndex: false,
  ogType: 'website',
  image: DEFAULT_OG_IMAGE,
};

export const PAGE_SEO_REGISTRY: Record<string, SeoConfig> = {
  home: {
    title: 'securesmm.in – Automated Social Growth & Reseller Hub',
    description:
      'Launch instant Instagram, YouTube, Telegram & Facebook campaigns on securesmm.in with transparent wholesale pricing, live tracking, and zero-fee UPI.',
    canonicalPath: '/',
    noIndex: false,
    ogType: 'website',
    image: DEFAULT_OG_IMAGE,
  },
  services: {
    title: 'Live Service Catalog & Wholesale Tariff | securesmm.in',
    description:
      'Explore 2,400+ vetted social growth services for Instagram, YouTube, Telegram, and Facebook with real-time speeds, start times, and wholesale rates.',
    canonicalPath: '/services',
    noIndex: false,
  },
  about: {
    title: 'About securesmm.in – Next-Gen Social Growth Infrastructure',
    description:
      'Discover how securesmm.in powers creators, digital agencies, and resellers with automated fulfillment, transparent metrics, and 24/7 human support.',
    canonicalPath: '/about',
    noIndex: false,
  },
  login: {
    title: 'Member Sign In – Campaign & Wallet Portal | securesmm.in',
    description:
      'Access your securesmm.in workspace to launch social campaigns, monitor live delivery telemetry, and top up with instant zero-fee UPI payments.',
    canonicalPath: '/login',
    noIndex: false,
  },
  register: {
    title: 'Open Free Reseller Account – Start in 30s | securesmm.in',
    description:
      'Register on securesmm.in for instant wholesale access to Instagram, YouTube, Telegram, and Facebook promotion packages with API support.',
    canonicalPath: '/register',
    noIndex: false,
  },
  'api-docs': {
    title: 'Developer API v2 & Automation Endpoints | securesmm.in',
    description:
      'Integrate securesmm.in REST API v2 into your storefront or panel to sync service tariffs, dispatch automated orders, and verify balances live.',
    canonicalPath: '/api-docs',
    noIndex: false,
  },
  faq: {
    title: 'Help Desk & Answers – Delivery, Refills & UPI | securesmm.in',
    description:
      'Find clear guides on securesmm.in order pacing, refill coverage, automated UTR payment verification, and reseller child panel deployment.',
    canonicalPath: '/faq',
    noIndex: false,
  },
  blog: {
    title: 'Creator Growth Playbooks & Platform Guides | securesmm.in',
    description:
      'Read practical social growth strategies covering Instagram Reels discovery, YouTube watch-hour retention, and high-converting Telegram channels.',
    canonicalPath: '/blog',
    noIndex: false,
  },
  contact: {
    title: '24/7 Support Desk – WhatsApp, Telegram & Tickets | securesmm.in',
    description:
      'Reach securesmm.in specialists anytime on WhatsApp (+91-8795005604), Telegram (@securesmmtursted), or priority tickets for rapid order help.',
    canonicalPath: '/contact',
    noIndex: false,
  },
  'child-panels': {
    title: 'Launch a White-Label Child Panel Business | securesmm.in',
    description:
      'Deploy your own branded SMM storefront powered by securesmm.in with automated catalog syncing, custom margins, and ready-to-use UPI checkouts.',
    canonicalPath: '/child-panels',
    noIndex: false,
  },
  affiliates: {
    title: 'Partner & Referral Rewards – Lifetime Share | securesmm.in',
    description:
      'Invite agencies and content creators to securesmm.in and earn recurring commission on every qualifying deposit with live payout tracking.',
    canonicalPath: '/affiliates',
    noIndex: false,
  },
  terms: {
    title: 'Service Terms & Fair Usage Policy | securesmm.in',
    description:
      'Read the terms, refill rules, refund guidelines, and platform standards governing campaigns and reseller accounts on securesmm.in.',
    canonicalPath: '/terms',
    noIndex: false,
  },
  privacy: {
    title: 'Privacy & Data Security Commitments | securesmm.in',
    description:
      'Learn how securesmm.in safeguards your account credentials, order links, and encrypted payment metadata with zero third-party data selling.',
    canonicalPath: '/privacy',
    noIndex: false,
  },

  // Auth alias
  auth: {
    title: 'Member Access – Sign In or Register | securesmm.in',
    description:
      'Sign in or create a securesmm.in account to manage campaigns, check live delivery status, and unlock wholesale reseller pricing.',
    canonicalPath: '/login',
    noIndex: false,
  },

  // Private states: strictly blocked from search engines
  dashboard: {
    title: 'Dashboard – Campaign Workspace | securesmm.in',
    description: 'Manage your social campaigns, wallet balance, and support tickets.',
    canonicalPath: '/',
    noIndex: true,
  },
  admin: {
    title: 'Admin Console – Operations | securesmm.in',
    description: 'securesmm.in administrative console and operations management.',
    canonicalPath: '/',
    noIndex: true,
  },
};

/**
 * Generates Schema.org BreadcrumbList JSON-LD object for any page
 */
export function generateBreadcrumbSchema(pageName: string, pagePath: string) {
  const cleanPath = pagePath.startsWith('/') ? pagePath : `/${pagePath}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${CANONICAL_SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: pageName,
        item: `${CANONICAL_SITE_URL}${cleanPath}`,
      },
    ],
  };
}

/**
 * Updates DOM metadata cleanly, eliminating duplicates and enforcing SEO standards.
 */
export function updateSeoMetadata(config: Partial<SeoConfig> = {}): void {
  if (typeof document === 'undefined') return;

  const title = config.title || PRIMARY_SEO.title;
  const description = config.description || PRIMARY_SEO.description;
  const canonicalPath = config.canonicalPath !== undefined ? config.canonicalPath : PRIMARY_SEO.canonicalPath;
  const noIndex = Boolean(config.noIndex);
  const ogType = config.ogType || 'website';
  const image = config.image || DEFAULT_OG_IMAGE;

  // 1. Title
  document.title = title;

  // 2. Meta Description (single source of truth)
  let descMeta = document.querySelector("meta[name='description']") as HTMLMetaElement | null;
  if (!descMeta) {
    descMeta = document.createElement('meta');
    descMeta.name = 'description';
    document.head.appendChild(descMeta);
  }
  descMeta.content = description;

  // 4. Robots Tag (index, follow vs noindex, nofollow)
  let robotsMeta = document.querySelector("meta[name='robots']") as HTMLMetaElement | null;
  if (!robotsMeta) {
    robotsMeta = document.createElement('meta');
    robotsMeta.name = 'robots';
    document.head.appendChild(robotsMeta);
  }
  robotsMeta.content = noIndex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  // 5. Canonical Link
  const fullCanonicalUrl = canonicalPath
    ? `${CANONICAL_SITE_URL}${canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`}`
    : `${CANONICAL_SITE_URL}/`;

  let canonicalLink = document.querySelector("link[rel='canonical']") as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.rel = 'canonical';
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = fullCanonicalUrl;

  // 6. Open Graph Tags
  const setMetaProperty = (prop: string, val: string) => {
    let el = document.querySelector(`meta[property='${prop}']`) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('property', prop);
      document.head.appendChild(el);
    }
    el.content = val;
  };

  setMetaProperty('og:site_name', 'securesmm.in');
  setMetaProperty('og:title', title);
  setMetaProperty('og:description', description);
  setMetaProperty('og:url', fullCanonicalUrl);
  setMetaProperty('og:type', ogType);
  setMetaProperty('og:image', image);
  setMetaProperty('og:locale', 'en_US');

  // 7. Twitter / X Card Tags
  const setMetaName = (name: string, val: string) => {
    let el = document.querySelector(`meta[name='${name}']`) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.name = name;
      document.head.appendChild(el);
    }
    el.content = val;
  };

  setMetaName('twitter:card', 'summary_large_image');
  setMetaName('twitter:title', title);
  setMetaName('twitter:description', description);
  setMetaName('twitter:image', image);
}

/**
 * Injects or updates dynamic JSON-LD structured data for fast search indexing.
 */
export function updateStructuredData(schemaData: object | null, scriptId = 'securesmm-dynamic-ldjson'): void {
  if (typeof document === 'undefined') return;
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!schemaData) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaData);
}

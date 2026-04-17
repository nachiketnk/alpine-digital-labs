# Alpine Digital Labs — Website PRD
**Version:** 1.0  
**Status:** Ready for Claude Code  
**Last updated:** April 2026  
**Owner:** Alpine Digital Labs  

---

## 1. Overview

### 1.1 Purpose
Build the public web presence for **Alpine Digital Labs**, a Swiss-based AI-native app studio. The site serves three audiences simultaneously:

1. **App Store reviewers / Apple** — stable, unique URLs for privacy policies, app descriptions, and support pages per product (required for App Store submission)
2. **Potential customers** — discover products, understand value, download apps
3. **Potential B2B clients / press** — understand who Alpine Digital Labs is, what they build, and how to engage

### 1.2 Studio identity
> **Alpine Digital Labs**  
> Swiss-based AI-native app studio.  
> We embed intelligence at the core — not as a feature, but as the foundation.

Tagline options (Claude Code: use Option A):
- **Option A:** *Intelligence, by design.*
- **Option B:** *Where AI is the architecture, not the add-on.*

---

## 2. Technical Architecture

### 2.1 Framework
- **Next.js 14 (App Router)** — mandatory, not negotiable
- **Rendering strategy per route:**
  - `/` (landing) → Static (SSG)
  - `/about` → Static (SSG)
  - `/portfolio` → Static (SSG)
  - `/products/[slug]` → Static (SSG with `generateStaticParams`)
  - `/products/[slug]/privacy` → Static (SSG)
  - `/products/[slug]/support` → Static (SSG)
  - `/blog` (future) → ISR
- **Why SSG everywhere possible:** Fastest Time to First Byte, full crawler visibility, zero cold-start latency. These pages do not require server-side data at render time.

### 2.2 Content layer
**Critical requirement for maintainability:** All product content (copy, metadata, screenshots, App Store links) must live in a single structured data file, not scattered across JSX.

```
/data/
  products.ts       ← single source of truth for all product data
  studio.ts         ← studio copy, team, values
  navigation.ts     ← nav items (auto-populated from products.ts)
```

**`products.ts` schema (TypeScript):**
```typescript
export interface Product {
  slug: string;                    // URL segment: /products/lucid
  name: string;                    // "Lucid"
  tagline: string;                 // "Finally clear about your money."
  description: string;             // Short (for portfolio grid, ~120 chars)
  longDescription: string;         // Full (for product page hero, ~300 chars)
  status: 'live' | 'beta' | 'coming-soon';
  platform: ('ios' | 'android' | 'web')[];
  category: string;                // "Finance" | "Productivity" | etc.
  accentColor: string;             // Hex — used for product page theming
  heroImage: string;               // Path to /public/images/products/[slug]/hero.png
  screenshots: string[];           // Array of paths
  appStoreUrl?: string;            // Apple App Store link
  googlePlayUrl?: string;
  websiteUrl?: string;
  features: {
    icon: string;                  // Emoji or icon name
    title: string;
    description: string;
  }[];
  privacyPolicyLastUpdated: string; // ISO date
  privacyPolicyContent: string;    // Markdown string
  supportEmail: string;
  seo: {
    title: string;                 // <title> tag
    description: string;           // meta description (≤160 chars)
    keywords: string[];
    ogImage: string;               // Open Graph image path
  };
}
```

Adding a new product = adding one object to `products.ts`. Zero code changes required elsewhere.

### 2.3 Styling
- **Tailwind CSS v3** with a custom design system defined in `tailwind.config.ts`
- **CSS custom properties** for per-product accent colour theming (set on `<body>` via `data-product` attribute)
- **No component library** (shadcn, MUI, etc.) — handcrafted components only. The site must look distinctive, not template-like.
- **Fonts:** Load via `next/font` (zero layout shift, self-hosted)
  - Display: `Cormorant Garamond` (editorial, Swiss refinement)
  - Body: `DM Sans` (clean, modern, readable at small sizes)
  - Mono: `DM Mono` (for code, rates, data points)

### 2.4 SEO requirements
- `next-sitemap` — auto-generates `sitemap.xml` and `robots.txt` at build time. Config must include all static product pages, privacy pages, and support pages.
- `generateMetadata()` — every page exports fully populated metadata including `openGraph`, `twitter`, `canonical`, `keywords`
- Structured data (JSON-LD) on:
  - Homepage: `Organization` schema
  - Product pages: `SoftwareApplication` schema
  - About page: `Organization` schema
- `robots.txt` — allow all, sitemap reference
- All images: `alt` text mandatory, `next/image` with explicit `width`/`height`
- No `<title>` duplicates across pages

### 2.5 Performance targets
- Lighthouse score: ≥95 on all four metrics (Performance, Accessibility, Best Practices, SEO)
- Core Web Vitals: LCP <2.5s, CLS <0.1, FID <100ms
- All images: WebP format, `next/image` with `priority` on above-fold images
- Fonts: `display: swap`
- No third-party scripts except optional analytics (see §7)

### 2.6 Analytics (optional, add last)
- **Plausible Analytics** (privacy-first, no cookie banner required under GDPR)
- Load via `next/script` with `strategy="afterInteractive"`
- Environment variable: `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`

---

## 3. Page Specifications

### 3.1 Page: Landing (`/`)

**Purpose:** Instant comprehension. Visitor understands what Alpine Digital Labs is and what we build within 5 seconds.

**Sections (in order):**

#### Hero
- Full-viewport height
- Headline: `Intelligence, by design.`
- Subheadline: `Alpine Digital Labs is a Swiss-based AI-native app studio. We build products where AI is the architecture — not the add-on.`
- CTA: `See our products →` (anchor-links to Products section) + `About us` (ghost button)
- Background: Subtle animated noise/grain texture over deep navy (`#0D0C1A`). Optional: very slow-moving abstract geometry (CSS only, no canvas). Not distracting.
- Logo mark: `Alpine Digital Labs` in Cormorant Garamond, lightweight

#### Products strip (3–4 cards)
- Auto-populated from `products.ts`
- Each card: product name, tagline, status badge, platform badge, accent-coloured top border, CTA `Explore →`
- Grid: 1-col mobile, 2-col tablet, auto-fill desktop
- If `status === 'coming-soon'`: card is slightly desaturated, badge reads "Coming soon"

#### Studio philosophy (3 pillars)
Static copy — hardcode these, they won't change often:
1. **AI-native, not AI-adjacent** — We don't bolt AI onto existing app patterns. We rethink the product around what intelligence enables.
2. **Swiss precision** — Small team. Deliberate decisions. No feature bloat.
3. **Real problems first** — Every product we ship solves a problem one of us has lived.

#### Footer
- Studio name + tagline
- Nav links: Products, About, Contact
- Per-product links (auto-generated): Privacy Policy, Support — these are the URLs Apple requires
- Copyright: `© 2026 Alpine Digital Labs. Zurich, Switzerland.`
- No social links unless explicitly added later

---

### 3.2 Page: Portfolio (`/portfolio`)

**Purpose:** Single page to show all products, past and present. Linked from App Store "developer website" field.

**Sections:**

#### Hero
- Headline: `Our Products`
- Subheadline: `AI-native apps built in Zurich. Designed for clarity, powered by intelligence.`

#### Product grid
- Full product cards (larger than landing strip cards)
- Each card includes: hero image/screenshot, name, tagline, category badge, platform badge, status badge, short description, CTA buttons (`App Store`, `View details`)
- Filter tabs: All | iOS | Android | Web (show/hide via JS, no page reload)
- Cards auto-generated from `products.ts`

#### Studio footer CTA
- `Building something with AI? We'd love to hear from you.`
- Email CTA: `nachiketnk@gmail.com`

---

### 3.3 Page: About (`/about`)

**Purpose:** Humanise the studio. Build trust with both consumers and B2B prospects.

**Sections:**

#### Hero
- Headline: `We build AI-native products from Zurich.`
- 2-column layout (desktop): headline left, short studio description right

#### Our story
- Short narrative: Swiss-based, founder-led, building at the intersection of AI and consumer apps, started with a remittance app that became a currency intelligence platform. (Claude Code: use placeholder text here — studio story TBD, mark with `// TODO: Update studio story copy`)

#### How we work
- 3 short paragraphs: Research → Build → Ship. Small team, high conviction, no padding.

#### Products section
- Compact grid linking to each product page (same cards as portfolio, condensed)

#### Contact
- `hello@alpinedigitallabs.com`
- Location: `Zurich, Switzerland 🇨🇭`
- No contact form (reduces maintenance burden; email is sufficient)

---

### 3.4 Page: Product detail (`/products/[slug]`)

**Purpose:** Deep-dive on a single product. Used in App Store marketing links and SEO.

**Rendered from:** `products.ts` data for that slug. `generateStaticParams()` must enumerate all product slugs.

**Sections:**

#### Hero
- Product name (large, display font)
- Tagline
- Platform + status badges
- CTA buttons: `Download on App Store`, `Get it on Google Play`, `Open Web App` (conditional on `product.platform`)
- Hero image (screenshot or device mockup)
- Accent colour from `product.accentColor` applied to hero background gradient

#### Features grid
- Auto-generated from `product.features[]`
- 3-column grid (desktop), 1-col mobile
- Icon + title + description per feature

#### Screenshots carousel
- Horizontal scroll on mobile
- Lightbox on click (desktop)
- Images from `product.screenshots[]`

#### About this app
- `product.longDescription` rendered as prose
- Category, platform, version (if known)

#### Footer CTA
- `Questions? Contact support` → links to `/products/[slug]/support`
- `Privacy policy` → links to `/products/[slug]/privacy`

---

### 3.5 Page: Privacy Policy (`/products/[slug]/privacy`)

**Purpose:** Required by Apple App Store. Each app must have a unique, stable URL. This is non-negotiable for App Store submission.

**Rendered from:** `product.privacyPolicyContent` (Markdown) and `product.privacyPolicyLastUpdated`

**Layout:**
- Minimal. Clean. Legal-readable.
- Header: Product name + "Privacy Policy"
- Last updated date
- Rendered Markdown content (`react-markdown` or `next-mdx-remote`)
- Footer: link back to `/products/[slug]` and `hello@alpinedigitallabs.com`

**SEO:** `noindex` meta tag — privacy policies should not appear in search results.

**Default privacy policy content for Lucid** (Claude Code: populate `products.ts` with this):

```markdown
# Privacy Policy — Lucid

**Last updated:** April 2026

Lucid ("the App") is operated by Alpine Digital Labs, Zurich, Switzerland.

## Data we collect
- **Exchange rate preferences:** your selected currency corridors and transfer amounts. Stored in Supabase and used solely to personalise AI advisor responses.
- **Persona selection:** your onboarding answers (sender type, frequency). Stored to personalise in-app AI content.
- **Device identifiers:** used for push notifications (rate alerts) if you grant permission.

## Data we do NOT collect
- We do not collect your name, email address, or any financial account details.
- We do not see or store your actual transfer amounts or transaction history.
- We do not sell, share, or rent your data to third parties.

## AI processing
Your preferences and corridor data are sent to Anthropic's Claude API to generate personalised rate commentary. No personally identifiable information is included in these requests.

## Data retention
Preference data is retained as long as you have an active account. You may delete your account and all associated data at any time from Settings → Delete Account.

## Contact
For privacy-related questions: privacy@alpinedigitallabs.com

Alpine Digital Labs  
Zurich, Switzerland
```

---

### 3.6 Page: Support (`/products/[slug]/support`)

**Purpose:** Required by Apple App Store. Provides users a way to contact support.

**Layout:**
- Product name + "Support"
- Short intro: `Having trouble with [Product Name]? We're here to help.`
- FAQ section (3–5 common questions, hardcoded per product in `products.ts` as `support.faqs[]`)
- Contact: `For anything not covered above, email us at [product.supportEmail]`
- Response time note: `We typically respond within 1 business day.`
- Link back to product page

---

## 4. Navigation

### Global header
- Logo left: `Alpine Digital Labs` (Cormorant Garamond, lightweight)
- Nav right: `Products`, `Portfolio`, `About`
- Mobile: hamburger → full-screen overlay nav
- Sticky on scroll (with backdrop blur, slight shadow)
- Transparent on hero sections, white/dark on scroll

### Navigation auto-population rule
The nav `Products` dropdown must auto-populate from `products.ts`. When a new product is added to the data file, it appears in the nav automatically. No manual nav editing.

---

## 5. Product: Lucid (Initial Seed Data)

Claude Code must pre-populate `products.ts` with Lucid as the first product entry using the following data:

```typescript
{
  slug: 'lucid',
  name: 'Lucid',
  tagline: 'Finally clear about your money.',
  description: 'AI-powered currency intelligence. Know when to send money home, what your budget means abroad, and get alerts when rates move in your favour.',
  longDescription: 'Lucid is an AI-native currency intelligence app built for people who send money internationally and travellers who want to understand their purchasing power abroad. Unlike basic rate apps, Lucid\'s AI advisor watches your corridor, learns your sending pattern, and tells you honestly whether today is a good day to send — or whether waiting makes sense.',
  status: 'beta',
  platform: ['ios'],
  category: 'Finance',
  accentColor: '#5956C8',
  heroImage: '/images/products/lucid/hero.png',
  screenshots: [
    '/images/products/lucid/screen-1.png',
    '/images/products/lucid/screen-2.png',
    '/images/products/lucid/screen-3.png',
  ],
  appStoreUrl: undefined, // TODO: Add when live
  features: [
    {
      icon: '✦',
      title: 'AI rate advisor',
      description: 'Plain-language read on whether today\'s rate is worth acting on — personalised to how you send.',
    },
    {
      icon: '⇄',
      title: 'Best provider, instantly',
      description: 'Wise, Remitly, XE compared in real time for your corridor.',
    },
    {
      icon: '🔔',
      title: 'Smart alerts, not dumb triggers',
      description: 'AI that tells you when the moment is right — not just when a number hits a threshold.',
    },
    {
      icon: '🌍',
      title: 'Travel purchasing power',
      description: 'See exactly what your daily budget buys in your destination city — coffees, meals, transport.',
    },
    {
      icon: '📊',
      title: 'Rate intelligence',
      description: '30-day rate history with AI annotations. Understand what moved the rate, not just what it is.',
    },
    {
      icon: '🏠',
      title: 'Home screen widgets',
      description: 'AI rate signal on your lock screen and home screen. Know if it\'s a good send day without opening the app.',
    },
  ],
  privacyPolicyLastUpdated: '2026-04-01',
  privacyPolicyContent: `...`, // Full content from §3.5
  supportEmail: 'support@alpinedigitallabs.com',
  support: {
    faqs: [
      {
        question: 'Does Lucid execute transfers?',
        answer: 'No. Lucid is an intelligence layer — we show you rates and recommend providers, but all transfers happen directly through Wise, Remitly, or your chosen service.',
      },
      {
        question: 'How does the AI advisor get my rate data?',
        answer: 'Lucid fetches live rates from provider APIs. Your corridor preferences and persona are used to personalise the AI\'s commentary — we never see your actual financial accounts.',
      },
      {
        question: 'How do I cancel my subscription?',
        answer: 'In iOS: Settings → [your Apple ID] → Subscriptions → Lucid → Cancel. Your access continues until the end of the billing period.',
      },
      {
        question: 'I\'m not receiving rate alerts. What should I do?',
        answer: 'Check that notifications are enabled: iPhone Settings → Lucid → Notifications → Allow Notifications. Also ensure you have at least one active rate alert set in the app.',
      },
    ],
  },
  seo: {
    title: 'Lucid — AI Currency Intelligence | Alpine Digital Labs',
    description: 'Know when to send money home. AI-powered rate advisor for international senders and travellers. Compare Wise, Remitly, and more in real time.',
    keywords: ['currency exchange', 'remittance app', 'exchange rate alert', 'send money abroad', 'USD INR', 'GBP INR', 'AI finance app', 'rate tracker'],
    ogImage: '/images/products/lucid/og-image.png',
  },
}
```

---

## 6. Design System

### Colour tokens (global)
```css
:root {
  --bg:           #FAFAF8;   /* warm white */
  --bg-dark:      #0D0C1A;   /* deep navy — hero backgrounds */
  --surface:      #FFFFFF;
  --surface2:     #F4F3F0;
  --border:       #E8E6E0;
  --text:         #12111E;
  --text-muted:   #7A7A8C;
  --text-inverse: #FAFAF8;

  /* Studio brand */
  --brand:        #3D3A8C;   /* indigo */
  --brand-mid:    #5956C8;
  --brand-light:  #EEEEFF;

  /* Per-product (overridden per page) */
  --product-accent: var(--brand-mid);
}
```

### Typography scale
- `text-hero`: Cormorant Garamond, 72px–96px, weight 300, line-height 1.05
- `text-h1`: Cormorant Garamond, 48px, weight 400
- `text-h2`: Cormorant Garamond, 36px, weight 400
- `text-h3`: DM Sans, 20px, weight 600
- `text-body`: DM Sans, 16px, weight 400, line-height 1.65
- `text-small`: DM Sans, 13px, weight 400
- `text-label`: DM Sans, 11px, weight 600, letter-spacing 0.1em, uppercase
- `text-mono`: DM Mono, 14px

### Component patterns
- **Cards:** 16px border-radius, 1px border (`var(--border)`), subtle shadow on hover (`translateY(-2px)`)
- **Buttons:** Primary — filled `var(--text)` bg, `var(--bg)` text, 14px border-radius, 48px height; Ghost — 1px border, transparent bg
- **Badges:** 100px border-radius pill, 11px DM Sans uppercase, tight padding
- **Section spacing:** 120px vertical on desktop, 80px on mobile
- **Max content width:** 1280px, centered, 48px horizontal padding desktop, 24px mobile

---

## 7. File & Folder Structure

```
alpine-digital-labs/
├── app/
│   ├── layout.tsx                    ← Root layout, global fonts, metadata
│   ├── page.tsx                      ← Landing /
│   ├── about/
│   │   └── page.tsx
│   ├── portfolio/
│   │   └── page.tsx
│   └── products/
│       └── [slug]/
│           ├── page.tsx              ← Product detail
│           ├── privacy/
│           │   └── page.tsx          ← Privacy policy
│           └── support/
│               └── page.tsx          ← Support page
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── MobileNav.tsx
│   ├── ui/
│   │   ├── Badge.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── ProductCard.tsx
│   └── sections/
│       ├── HeroSection.tsx
│       ├── PhilosophySection.tsx
│       ├── ProductsGrid.tsx
│       └── FeatureGrid.tsx
├── data/
│   ├── products.ts                   ← Single source of truth
│   ├── studio.ts
│   └── navigation.ts
├── lib/
│   ├── getProduct.ts                 ← Helper: find product by slug
│   └── structuredData.ts             ← JSON-LD generators
├── public/
│   └── images/
│       └── products/
│           └── lucid/
│               ├── hero.png          ← Placeholder until real assets exist
│               ├── og-image.png
│               └── screen-1.png
├── next.config.ts
├── tailwind.config.ts
├── next-sitemap.config.js
└── package.json
```

---

## 8. SEO — Detailed Requirements

### Sitemap (`next-sitemap.config.js`)
```javascript
module.exports = {
  siteUrl: 'https://alpinedigitallabs.com',
  generateRobotsTxt: true,
  exclude: ['/products/*/privacy'],   // Privacy pages: noindex, exclude from sitemap
  additionalPaths: async (config) => {
    // Generate paths for all products, support pages
    const { products } = await import('./data/products');
    return products.flatMap(p => [
      { loc: `/products/${p.slug}`, priority: 0.9 },
      { loc: `/products/${p.slug}/support`, priority: 0.6 },
    ]);
  },
};
```

### Metadata per page (example for product page)
```typescript
export async function generateMetadata({ params }): Promise<Metadata> {
  const product = getProduct(params.slug);
  return {
    title: product.seo.title,
    description: product.seo.description,
    keywords: product.seo.keywords,
    alternates: { canonical: `https://alpinedigitallabs.com/products/${params.slug}` },
    openGraph: {
      title: product.seo.title,
      description: product.seo.description,
      images: [{ url: product.seo.ogImage, width: 1200, height: 630 }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: product.seo.title,
      description: product.seo.description,
      images: [product.seo.ogImage],
    },
  };
}
```

### JSON-LD: SoftwareApplication (product pages)
```typescript
// lib/structuredData.ts
export function productJsonLd(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    applicationCategory: 'FinanceApplication',
    operatingSystem: product.platform.includes('ios') ? 'iOS' : undefined,
    description: product.description,
    offers: {
      '@type': 'Offer',
      price: '0',         // Free to download (freemium)
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Organization',
      name: 'Alpine Digital Labs',
      url: 'https://alpinedigitallabs.com',
    },
  };
}
```

---

## 9. App Store Requirements — Checklist for Claude Code

These URLs must work and be stable before any App Store submission:

| Product | Required URL | Purpose |
|---|---|---|
| Lucid | `/products/lucid` | App Store "marketing URL" |
| Lucid | `/products/lucid/privacy` | App Store "privacy policy URL" |
| Lucid | `/products/lucid/support` | App Store "support URL" |
| Studio | `/` | Developer website |
| Studio | `/portfolio` | Developer portfolio |

**Validation:**
- All three Lucid URLs must return HTTP 200 (not redirect, not 404)
- Privacy page must render the full privacy policy as readable text (not behind auth)
- Support page must display a working email address
- All pages must be accessible without JavaScript (crawler-compatible)

---

## 10. Implementation Sequence for Claude Code

Claude Code must implement in this exact order:

### Phase 1 — Foundation (~1 hour)
- [ ] `npx create-next-app@latest alpine-digital-labs --typescript --tailwind --app --src-dir false`
- [ ] Install deps: `next-sitemap`, `@next/font`, `react-markdown`
- [ ] Set up `tailwind.config.ts` with full design system tokens
- [ ] Create `data/products.ts` with Lucid seed data (from §5)
- [ ] Create `data/studio.ts` with studio copy
- [ ] Create `lib/getProduct.ts` helper
- [ ] Set up root `layout.tsx` with fonts, global metadata, Header, Footer

### Phase 2 — Core pages (~2 hours)
- [ ] Build `app/page.tsx` — Landing (Hero + Products strip + Philosophy)
- [ ] Build `app/portfolio/page.tsx` — Full portfolio grid
- [ ] Build `app/about/page.tsx` — About page
- [ ] Build `app/products/[slug]/page.tsx` — Product detail (dynamic, SSG)

### Phase 3 — App Store-required pages (~30 min)
- [ ] Build `app/products/[slug]/privacy/page.tsx` — Privacy policy
- [ ] Build `app/products/[slug]/support/page.tsx` — Support
- [ ] Add `noindex` to privacy pages
- [ ] Verify all three Lucid URLs render correctly

### Phase 4 — SEO & structured data (~30 min)
- [ ] `generateMetadata()` on every page
- [ ] JSON-LD on homepage (Organization) and product pages (SoftwareApplication)
- [ ] Configure `next-sitemap.config.js`
- [ ] Add `robots.txt` via next-sitemap

### Phase 5 — Polish (~30 min)
- [ ] Mobile responsive check on all pages (375px, 768px, 1280px)
- [ ] Lighthouse audit — fix any issues below 90
- [ ] Placeholder images where real assets don't exist yet (use `next/image` with blurred placeholder)
- [ ] 404 page (`app/not-found.tsx`)

---

## 11. Environment Variables

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://alpinedigitallabs.com
NEXT_PUBLIC_STUDIO_EMAIL=hello@alpinedigitallabs.com
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=alpinedigitallabs.com  # Optional analytics
```

---

## 12. Deployment

- **Platform:** Vercel (recommended) — zero-config Next.js deployment
- **Domain:** `alpinedigitallabs.com`
- **Build command:** `next build`
- **Output directory:** `.next`
- **Sitemap generation:** runs post-build via `next-sitemap` (add to `package.json` scripts: `"postbuild": "next-sitemap"`)

---

## 13. Out of Scope (v1)

The following are explicitly deferred — do not implement in v1:

- Blog / content marketing section
- Contact form (email link is sufficient)
- Internationalisation (English only)
- Dark mode toggle (dark sections are baked into design, not user-switchable)
- Authentication / user accounts
- CMS integration (Contentful, Sanity, etc.) — `products.ts` is the CMS for now
- Android product support (add to `products.ts` schema but no Android-specific UI)

---

## 14. Notes for Claude Code

1. **Do not use any UI component library.** No shadcn, no Radix, no MUI. All components handcrafted in Tailwind.
2. **Product cards must auto-populate from `products.ts`.** Never hardcode product names, copy, or URLs directly into page JSX.
3. **Adding a new product must require only:** (a) adding a new object to `products.ts`, (b) dropping images into `/public/images/products/[slug]/`. No other changes.
4. **Privacy pages must be `noindex`.** Add `<meta name="robots" content="noindex">` and exclude from sitemap.
5. **All App Store URLs must be stable.** Never change the slug format `/products/[slug]` or the sub-paths `/privacy` and `/support`. These are submitted to Apple and cannot be changed without updating App Store Connect.
6. **Image placeholders:** For any image path that doesn't exist yet (screenshots, hero), render a styled placeholder div with the product accent colour and the image path as text. Do NOT throw build errors on missing images.
7. **Fonts:** Use `next/font/google` with `display: 'swap'` for Cormorant Garamond, DM Sans, and DM Mono.
8. **Mobile nav:** The hamburger menu must be fully keyboard-accessible (focus trap, `Escape` to close).
9. **Structured data:** Inject JSON-LD as a `<script type="application/ld+json">` in the page `<head>` via Next.js `generateMetadata` or a Script component.
10. **SEO validation:** After build, check that `curl https://alpinedigitallabs.com/products/lucid/privacy` returns 200 and the full privacy policy text (not a loading state).

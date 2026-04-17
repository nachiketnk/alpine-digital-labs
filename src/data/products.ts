export interface ProductFeature {
  icon: string;
  title: string;
  description: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  status: 'live' | 'beta' | 'coming-soon';
  platform: ('ios' | 'android' | 'web')[];
  category: string;
  accentColor: string;
  heroImage: string;
  screenshots: string[];
  appStoreUrl?: string;
  googlePlayUrl?: string;
  websiteUrl?: string;
  features: ProductFeature[];
  privacyPolicyLastUpdated: string;
  privacyPolicyContent: string;
  supportEmail: string;
  support: {
    faqs: ProductFaq[];
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
  };
}

export const products: Product[] = [
  {
    slug: 'lucid',
    name: 'Lucid',
    tagline: 'Finally clear about your money.',
    description:
      'AI-powered currency intelligence. Know when to send money home, what your budget means abroad, and get alerts when rates move in your favour.',
    longDescription:
      "Lucid is an AI-native currency intelligence app built for people who send money internationally and travellers who want to understand their purchasing power abroad. Unlike basic rate apps, Lucid's AI advisor watches your corridor, learns your sending pattern, and tells you honestly whether today is a good day to send — or whether waiting makes sense.",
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
    appStoreUrl: undefined,
    features: [
      {
        icon: '✦',
        title: 'AI rate advisor',
        description:
          "Plain-language read on whether today's rate is worth acting on — personalised to how you send.",
      },
      {
        icon: '⇄',
        title: 'Best provider, instantly',
        description: 'Wise, Remitly, XE compared in real time for your corridor.',
      },
      {
        icon: '🔔',
        title: 'Smart alerts, not dumb triggers',
        description:
          'AI that tells you when the moment is right — not just when a number hits a threshold.',
      },
      {
        icon: '🌍',
        title: 'Travel purchasing power',
        description:
          'See exactly what your daily budget buys in your destination city — coffees, meals, transport.',
      },
      {
        icon: '📊',
        title: 'Rate intelligence',
        description:
          '30-day rate history with AI annotations. Understand what moved the rate, not just what it is.',
      },
      {
        icon: '🏠',
        title: 'Home screen widgets',
        description:
          "AI rate signal on your lock screen and home screen. Know if it's a good send day without opening the app.",
      },
    ],
    privacyPolicyLastUpdated: '2026-04-01',
    privacyPolicyContent: `# Privacy Policy — Lucid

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
Zurich, Switzerland`,
    supportEmail: 'support@alpinedigitallabs.com',
    support: {
      faqs: [
        {
          question: 'Does Lucid execute transfers?',
          answer:
            'No. Lucid is an intelligence layer — we show you rates and recommend providers, but all transfers happen directly through Wise, Remitly, or your chosen service.',
        },
        {
          question: 'How does the AI advisor get my rate data?',
          answer:
            "Lucid fetches live rates from provider APIs. Your corridor preferences and persona are used to personalise the AI's commentary — we never see your actual financial accounts.",
        },
        {
          question: 'How do I cancel my subscription?',
          answer:
            'In iOS: Settings → [your Apple ID] → Subscriptions → Lucid → Cancel. Your access continues until the end of the billing period.',
        },
        {
          question: "I'm not receiving rate alerts. What should I do?",
          answer:
            'Check that notifications are enabled: iPhone Settings → Lucid → Notifications → Allow Notifications. Also ensure you have at least one active rate alert set in the app.',
        },
      ],
    },
    seo: {
      title: 'Lucid — AI Currency Intelligence | Alpine Digital Labs',
      description:
        'Know when to send money home. AI-powered rate advisor for international senders and travellers. Compare Wise, Remitly, and more in real time.',
      keywords: [
        'currency exchange',
        'remittance app',
        'exchange rate alert',
        'send money abroad',
        'USD INR',
        'GBP INR',
        'AI finance app',
        'rate tracker',
      ],
      ogImage: '/images/products/lucid/og-image.png',
    },
  },
];

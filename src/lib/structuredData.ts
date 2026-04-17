import { type Product } from '@/data/products';

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Alpine Digital Labs',
    url: 'https://alpinedigitallabs.com',
    description: 'Swiss-based AI-native app studio.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Zurich',
      addressCountry: 'CH',
    },
    email: 'hello@alpinedigitallabs.com',
  };
}

export function productJsonLd(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    applicationCategory: `${product.category}Application`,
    operatingSystem: product.platform.includes('ios') ? 'iOS' : undefined,
    description: product.description,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Organization',
      name: 'Alpine Digital Labs',
      url: 'https://alpinedigitallabs.com',
    },
  };
}

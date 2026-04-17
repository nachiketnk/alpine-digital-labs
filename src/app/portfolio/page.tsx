import type { Metadata } from 'next';
import { PortfolioClient } from './PortfolioClient';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'Portfolio — Our Products',
  description:
    'AI-native apps built in Zurich. Designed for clarity, powered by intelligence. Discover every product from Alpine Digital Labs.',
  alternates: { canonical: 'https://alpinedigitallabs.com/portfolio' },
  openGraph: {
    title: 'Portfolio — Alpine Digital Labs',
    description: 'AI-native apps built in Zurich. Designed for clarity, powered by intelligence.',
    url: 'https://alpinedigitallabs.com/portfolio',
  },
};

export default function PortfolioPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-bg-dark">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-4">
            Alpine Digital Labs
          </p>
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-light text-text-inverse mb-4">
            Our Products
          </h1>
          <p className="text-lg text-text-inverse/60 max-w-xl">
            AI-native apps built in Zurich. Designed for clarity, powered by intelligence.
          </p>
        </div>
      </section>

      {/* Products grid with client-side filter */}
      <section className="py-16 md:py-20 bg-bg">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <PortfolioClient products={products} />
        </div>
      </section>

      {/* Studio CTA */}
      <section className="py-20 bg-surface2 border-t border-border">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 text-center">
          <p className="font-display text-3xl md:text-4xl font-light text-text mb-4">
            Building something with AI?
          </p>
          <p className="text-text-muted mb-8">We&apos;d love to hear from you.</p>
          <a
            href="mailto:hello@alpinedigitallabs.com"
            className="inline-flex items-center h-12 px-6 rounded-[14px] bg-text text-text-inverse text-sm font-semibold hover:bg-text/80 transition-colors"
          >
            hello@alpinedigitallabs.com
          </a>
        </div>
      </section>
    </>
  );
}

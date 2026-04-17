import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { PhilosophySection } from '@/components/sections/PhilosophySection';
import { ProductsGrid } from '@/components/sections/ProductsGrid';
import { organizationJsonLd } from '@/lib/structuredData';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Alpine Digital Labs — Intelligence, by design.',
  description:
    'Swiss-based AI-native app studio. We build products where AI is the architecture — not the add-on.',
  alternates: { canonical: 'https://alpinedigitallabs.com' },
  openGraph: {
    title: 'Alpine Digital Labs — Intelligence, by design.',
    description: 'Swiss-based AI-native app studio. We build products where AI is the architecture — not the add-on.',
    url: 'https://alpinedigitallabs.com',
  },
};

export default function HomePage() {
  const jsonLd = organizationJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HeroSection />

      <section id="products" className="py-20 md:py-[120px] bg-bg">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-3">
                What we build
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-light text-text">Our products</h2>
            </div>
            <Link
              href="/portfolio"
              className="hidden md:inline-flex text-sm text-text-muted hover:text-text transition-colors"
            >
              View all →
            </Link>
          </div>
          <ProductsGrid variant="strip" />
        </div>
      </section>

      <PhilosophySection />
    </>
  );
}

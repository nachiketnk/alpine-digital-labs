import type { Metadata } from 'next';
import Link from 'next/link';
import { studio, howWeWork } from '@/data/studio';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ui/ProductCard';
import { organizationJsonLd } from '@/lib/structuredData';

export const metadata: Metadata = {
  title: 'About — Alpine Digital Labs',
  description:
    'Swiss-based, founder-led AI app studio building at the intersection of AI and consumer apps.',
  alternates: { canonical: 'https://alpinedigitallabs.com/about' },
  openGraph: {
    title: 'About — Alpine Digital Labs',
    description: 'Swiss-based, founder-led AI app studio building at the intersection of AI and consumer apps.',
    url: 'https://alpinedigitallabs.com/about',
  },
};

export default function AboutPage() {
  const jsonLd = organizationJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-bg-dark">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-start">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-6">
                The studio
              </p>
              <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-light text-text-inverse leading-tight">
                We build AI-native products from Zurich.
              </h1>
            </div>
            <div className="md:pt-20">
              <p className="text-base text-text-inverse/60 leading-relaxed">
                {studio.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our story */}
      <section className="py-20 md:py-[120px] bg-bg border-t border-border">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-6">
              Our story
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-light text-text mb-8">
              Built from a real problem.
            </h2>
            {/* TODO: Update studio story copy */}
            <div className="space-y-5 text-base text-text-muted leading-relaxed">
              <p>
                Alpine Digital Labs started with a simple frustration: sending money internationally was a minefield of bad rates, confusing apps, and zero AI-assisted guidance. We built Lucid to solve it for ourselves first.
              </p>
              <p>
                What began as a remittance rate checker became a currency intelligence platform — an AI advisor that watches your corridors, learns your patterns, and tells you honestly when to act. That product taught us something we now design around: when AI is the foundation, not an add-on, the product becomes fundamentally different.
              </p>
              <p>
                We&apos;re a small, Swiss-based team. We ship slowly and deliberately — but what we ship works, and works well.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="py-20 bg-surface2 border-t border-border">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-12">
            How we work
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {howWeWork.map((phase, i) => (
              <div key={i}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs text-text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-sans text-base font-semibold text-text">{phase.step}</h3>
                </div>
                <p className="text-sm text-text-muted leading-relaxed">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-20 md:py-[120px] bg-bg border-t border-border">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-3">
                What we&apos;ve built
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-light text-text">Products</h2>
            </div>
            <Link href="/portfolio" className="hidden md:inline-flex text-sm text-text-muted hover:text-text transition-colors">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} variant="strip" />
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-bg-dark border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-6">
            Get in touch
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-light text-text-inverse mb-8">
            Let&apos;s talk.
          </h2>
          <div className="space-y-3">
            <p>
              <a
                href={`mailto:${studio.email}`}
                className="text-lg text-text-inverse/70 hover:text-text-inverse transition-colors"
              >
                {studio.email}
              </a>
            </p>
            <p className="text-text-muted text-sm">{studio.location} 🇨🇭</p>
          </div>
        </div>
      </section>
    </>
  );
}

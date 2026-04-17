import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProduct, getAllProductSlugs } from '@/lib/getProduct';
import { productJsonLd } from '@/lib/structuredData';
import { StatusBadge, PlatformBadge } from '@/components/ui/Badge';
import { FeatureGrid } from '@/components/sections/FeatureGrid';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';

export async function generateStaticParams() {
  return getAllProductSlugs();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  let product;
  try {
    product = getProduct(slug);
  } catch {
    return {};
  }
  return {
    title: product.seo.title,
    description: product.seo.description,
    keywords: product.seo.keywords,
    alternates: { canonical: `https://alpinedigitallabs.com/products/${slug}` },
    openGraph: {
      title: product.seo.title,
      description: product.seo.description,
      images: [{ url: product.seo.ogImage, width: 1200, height: 630 }],
      url: `https://alpinedigitallabs.com/products/${slug}`,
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

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let product;
  try {
    product = getProduct(slug);
  } catch {
    notFound();
  }

  const jsonLd = productJsonLd(product);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section
        className="pt-32 pb-20 relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${product.accentColor}18 0%, #0D0C1A 60%)` }}
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex flex-wrap gap-2 mb-6">
                <StatusBadge status={product.status} />
                {product.platform.map((p) => <PlatformBadge key={p} platform={p} />)}
              </div>
              <h1 className="font-display text-[clamp(3rem,7vw,5rem)] font-light text-text-inverse leading-tight mb-4">
                {product.name}
              </h1>
              <p className="text-xl text-text-inverse/60 mb-8">{product.tagline}</p>
              <div className="flex flex-wrap gap-3">
                {product.appStoreUrl && (
                  <a
                    href={product.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center h-12 px-6 rounded-[14px] bg-white text-text text-sm font-semibold hover:bg-white/90 transition-colors"
                  >
                    Download on App Store
                  </a>
                )}
                {product.googlePlayUrl && (
                  <a
                    href={product.googlePlayUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center h-12 px-6 rounded-[14px] bg-white text-text text-sm font-semibold hover:bg-white/90 transition-colors"
                  >
                    Get it on Google Play
                  </a>
                )}
                {product.websiteUrl && (
                  <a
                    href={product.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center h-12 px-6 rounded-[14px] bg-white text-text text-sm font-semibold hover:bg-white/90 transition-colors"
                  >
                    Open Web App
                  </a>
                )}
                {!product.appStoreUrl && !product.googlePlayUrl && !product.websiteUrl && (
                  <span className="inline-flex items-center h-12 px-6 rounded-[14px] bg-white/10 text-text-inverse/50 text-sm font-semibold cursor-default">
                    Coming soon
                  </span>
                )}
              </div>
            </div>
            <div className="flex justify-center">
              <div
                className="w-full max-w-xs aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl"
                style={{ boxShadow: `0 32px 80px ${product.accentColor}40` }}
              >
                <ImagePlaceholder
                  src={product.heroImage}
                  alt={`${product.name} app screenshot`}
                  accentColor={product.accentColor}
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 md:py-[120px] bg-bg">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-4">
            Features
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-light text-text mb-12">
            What {product.name} does
          </h2>
          <FeatureGrid features={product.features} />
        </div>
      </section>

      {/* Screenshots */}
      {product.screenshots.length > 0 && (
        <section className="py-20 bg-surface2 border-t border-border">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-12">
              Screenshots
            </p>
            <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
              {product.screenshots.map((src, i) => (
                <div
                  key={i}
                  className="flex-none w-52 aspect-[9/16] rounded-2xl overflow-hidden snap-start"
                >
                  <ImagePlaceholder
                    src={src}
                    alt={`${product.name} screenshot ${i + 1}`}
                    accentColor={product.accentColor}
                    className="w-full h-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About */}
      <section className="py-20 bg-bg border-t border-border">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-6">
              About this app
            </p>
            <h2 className="font-display text-3xl font-light text-text mb-6">{product.name}</h2>
            <p className="text-base text-text-muted leading-relaxed mb-8">{product.longDescription}</p>
            <div className="flex flex-wrap gap-4 text-sm text-text-muted">
              <span>Category: {product.category}</span>
              <span>·</span>
              <span>Platform: {product.platform.join(', ').toUpperCase()}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 bg-bg-dark border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-text-inverse/60 text-sm">Questions or feedback?</p>
          <div className="flex flex-wrap gap-4">
            <Link
              href={`/products/${product.slug}/support`}
              className="text-sm text-text-inverse/70 hover:text-text-inverse transition-colors"
            >
              Contact support →
            </Link>
            <Link
              href={`/products/${product.slug}/privacy`}
              className="text-sm text-text-muted hover:text-text-inverse/60 transition-colors"
            >
              Privacy policy
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

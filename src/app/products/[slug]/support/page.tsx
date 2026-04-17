import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProduct, getAllProductSlugs } from '@/lib/getProduct';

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
    title: `Support — ${product.name}`,
    description: `Get help with ${product.name}. FAQ and contact support from Alpine Digital Labs.`,
    alternates: { canonical: `https://alpinedigitallabs.com/products/${slug}/support` },
    openGraph: {
      title: `${product.name} Support`,
      description: `Get help with ${product.name}.`,
      url: `https://alpinedigitallabs.com/products/${slug}/support`,
    },
  };
}

export default async function SupportPage({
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

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <div className="pt-28 pb-10 border-b border-border bg-surface">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          <Link
            href={`/products/${slug}`}
            className="text-xs font-semibold uppercase tracking-widest text-text-muted hover:text-text transition-colors mb-6 inline-block"
          >
            ← {product.name}
          </Link>
          <h1 className="font-display text-3xl md:text-4xl font-light text-text mb-2">
            {product.name} Support
          </h1>
          <p className="text-base text-text-muted">
            Having trouble with {product.name}? We&apos;re here to help.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto px-6 md:px-12 py-16">
        <h2 className="font-display text-2xl font-light text-text mb-10">Frequently asked questions</h2>
        <div className="space-y-8">
          {product.support.faqs.map((faq, i) => (
            <div key={i} className="border-b border-border pb-8">
              <h3 className="text-base font-semibold text-text mb-3">{faq.question}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div className="mt-16 rounded-2xl bg-surface2 border border-border p-8">
          <h2 className="font-sans text-base font-semibold text-text mb-3">
            Still need help?
          </h2>
          <p className="text-sm text-text-muted mb-4">
            For anything not covered above, email us at{' '}
            <a
              href={`mailto:${product.supportEmail}`}
              className="text-text font-medium hover:text-brand-mid transition-colors"
            >
              {product.supportEmail}
            </a>
          </p>
          <p className="text-xs text-text-muted">We typically respond within 1 business day.</p>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-3xl mx-auto px-6 md:px-12 pb-16 border-t border-border pt-10">
        <Link
          href={`/products/${slug}`}
          className="text-sm text-text-muted hover:text-text transition-colors"
        >
          ← Back to {product.name}
        </Link>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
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
    title: `Privacy Policy — ${product.name}`,
    description: `Privacy policy for ${product.name} by Alpine Digital Labs.`,
    robots: { index: false, follow: false },
  };
}

export default async function PrivacyPage({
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

  const updated = new Date(product.privacyPolicyLastUpdated).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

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
            Privacy Policy
          </h1>
          <p className="text-sm text-text-muted">Last updated: {updated}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 md:px-12 py-16">
        <article className="prose-legal">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {product.privacyPolicyContent}
          </ReactMarkdown>
        </article>
      </div>

      {/* Footer */}
      <div className="max-w-3xl mx-auto px-6 md:px-12 pb-16 border-t border-border pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <Link
          href={`/products/${slug}`}
          className="text-sm text-text-muted hover:text-text transition-colors"
        >
          ← Back to {product.name}
        </Link>
        <a
          href="mailto:privacy@alpinedigitallabs.com"
          className="text-sm text-text-muted hover:text-text transition-colors"
        >
          privacy@alpinedigitallabs.com
        </a>
      </div>
    </div>
  );
}

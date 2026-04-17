import Link from 'next/link';
import { type Product } from '@/data/products';
import { StatusBadge, PlatformBadge, CategoryBadge } from './Badge';
import { ImagePlaceholder } from './ImagePlaceholder';

type Props = {
  product: Product;
  variant?: 'strip' | 'full';
};

export function ProductCard({ product, variant = 'strip' }: Props) {
  const { slug, name, tagline, description, status, platform, accentColor, category, heroImage } = product;
  const href = `/products/${slug}`;
  const dimmed = status === 'coming-soon';

  if (variant === 'full') {
    return (
      <Link
        href={href}
        className={`group block rounded-2xl border border-border bg-surface overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${dimmed ? 'opacity-60' : ''}`}
      >
        <div className="h-48 relative overflow-hidden">
          <ImagePlaceholder
            src={heroImage}
            alt={`${name} hero`}
            accentColor={accentColor}
            className="w-full h-full"
          />
        </div>
        <div className="p-6">
          <div className="flex flex-wrap gap-2 mb-3">
            <StatusBadge status={status} />
            <CategoryBadge category={category} />
            {platform.map((p) => <PlatformBadge key={p} platform={p} />)}
          </div>
          <h3 className="font-display text-2xl font-light text-text mb-1">{name}</h3>
          <p className="text-sm text-text-muted mb-3 leading-relaxed">{tagline}</p>
          <p className="text-sm text-text-muted leading-relaxed line-clamp-2">{description}</p>
          <div className="mt-5 flex gap-3">
            {product.appStoreUrl && (
              <span className="text-xs font-semibold text-brand border border-brand/20 rounded-full px-3 py-1.5">App Store</span>
            )}
            <span className="text-xs font-semibold text-text-muted group-hover:text-text transition-colors">View details →</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={`group block rounded-2xl border border-border bg-surface p-6 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-md relative ${dimmed ? 'opacity-60' : ''}`}
      style={{ borderTopColor: accentColor, borderTopWidth: 2 }}
    >
      <div className="flex flex-wrap gap-2 mb-4">
        <StatusBadge status={status} />
        {platform.map((p) => <PlatformBadge key={p} platform={p} />)}
      </div>
      <h3 className="font-display text-2xl font-light text-text mb-1">{name}</h3>
      <p className="text-sm text-text-muted leading-relaxed mb-5">{tagline}</p>
      <span className="text-xs font-semibold text-text-muted group-hover:text-text transition-colors">
        Explore →
      </span>
    </Link>
  );
}

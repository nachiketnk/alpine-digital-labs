'use client';

import { useState } from 'react';
import { type Product } from '@/data/products';
import { ProductCard } from '@/components/ui/ProductCard';

const filters = [
  { label: 'All', value: 'all' },
  { label: 'iOS', value: 'ios' },
  { label: 'Android', value: 'android' },
  { label: 'Web', value: 'web' },
] as const;

export function PortfolioClient({ products }: { products: Product[] }) {
  const [active, setActive] = useState<string>('all');

  const filtered =
    active === 'all'
      ? products
      : products.filter((p) => p.platform.includes(active as 'ios' | 'android' | 'web'));

  return (
    <>
      {/* Filter tabs */}
      <div className="flex gap-2 mb-10 flex-wrap" role="tablist" aria-label="Filter products by platform">
        {filters.map((f) => (
          <button
            key={f.value}
            role="tab"
            aria-selected={active === f.value}
            onClick={() => setActive(f.value)}
            className={`h-9 px-4 rounded-full text-sm font-medium transition-all duration-200 ${
              active === f.value
                ? 'bg-text text-text-inverse'
                : 'bg-surface2 text-text-muted hover:text-text border border-border hover:border-text/20'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} variant="full" />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-text-muted py-16">No products in this category yet.</p>
      )}
    </>
  );
}

import { products } from '@/data/products';
import { ProductCard } from '@/components/ui/ProductCard';

type Props = {
  variant?: 'strip' | 'full';
  filter?: string;
};

export function ProductsGrid({ variant = 'strip', filter }: Props) {
  const filtered = filter && filter !== 'all'
    ? products.filter((p) => p.platform.includes(filter as 'ios' | 'android' | 'web'))
    : products;

  return (
    <div className={`grid gap-6 ${variant === 'full' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'}`}>
      {filtered.map((product) => (
        <ProductCard key={product.slug} product={product} variant={variant} />
      ))}
    </div>
  );
}

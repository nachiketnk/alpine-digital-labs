import { products, type Product } from '@/data/products';

export function getProduct(slug: string): Product {
  const product = products.find((p) => p.slug === slug);
  if (!product) {
    throw new Error(`Product not found: ${slug}`);
  }
  return product;
}

export function getAllProductSlugs(): { slug: string }[] {
  return products.map((p) => ({ slug: p.slug }));
}

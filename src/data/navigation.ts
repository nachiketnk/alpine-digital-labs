import { products } from './products';

export const navLinks = [
  { label: 'Products', href: '/portfolio' },
  { label: 'About', href: '/about' },
];

export const productNavItems = products.map((p) => ({
  label: p.name,
  href: `/products/${p.slug}`,
  tagline: p.tagline,
  status: p.status,
}));

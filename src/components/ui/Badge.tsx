import { type Product } from '@/data/products';

const statusConfig: Record<Product['status'], { label: string; className: string }> = {
  live: { label: 'Live', className: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
  beta: { label: 'Beta', className: 'bg-brand-light text-brand border border-brand/20' },
  'coming-soon': { label: 'Coming soon', className: 'bg-surface2 text-text-muted border border-border' },
};

const platformLabels: Record<'ios' | 'android' | 'web', string> = {
  ios: 'iOS',
  android: 'Android',
  web: 'Web',
};

export function StatusBadge({ status }: { status: Product['status'] }) {
  const config = statusConfig[status];
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-widest ${config.className}`}>
      {config.label}
    </span>
  );
}

export function PlatformBadge({ platform }: { platform: 'ios' | 'android' | 'web' }) {
  return (
    <span className="inline-flex items-center rounded-full bg-surface2 border border-border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-widest text-text-muted">
      {platformLabels[platform]}
    </span>
  );
}

export function CategoryBadge({ category }: { category: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-surface2 border border-border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-widest text-text-muted">
      {category}
    </span>
  );
}

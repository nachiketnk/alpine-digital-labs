import { type ProductFeature } from '@/data/products';

export function FeatureGrid({ features }: { features: ProductFeature[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature, i) => (
        <div
          key={i}
          className="rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
        >
          <div className="text-2xl mb-4">{feature.icon}</div>
          <h3 className="font-sans text-sm font-semibold text-text mb-2">{feature.title}</h3>
          <p className="text-sm text-text-muted leading-relaxed">{feature.description}</p>
        </div>
      ))}
    </div>
  );
}

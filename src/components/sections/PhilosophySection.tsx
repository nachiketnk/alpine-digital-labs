import { philosophy } from '@/data/studio';

export function PhilosophySection() {
  return (
    <section className="py-[120px] md:py-[120px] py-20 bg-bg-dark">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-12">
          How we think
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {philosophy.map((pillar, i) => (
            <div key={i} className="flex flex-col">
              <div className="w-6 h-px bg-brand-mid mb-6" />
              <h3 className="font-sans text-base font-semibold text-text-inverse mb-3">{pillar.title}</h3>
              <p className="text-sm text-text-inverse/50 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

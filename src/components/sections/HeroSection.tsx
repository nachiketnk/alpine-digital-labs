import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-bg-dark overflow-hidden noise-layer">
      {/* Slow-drifting orbs */}
      <div
        className="orb-a absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #5956C8 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="orb-b absolute -bottom-48 -right-24 w-[500px] h-[500px] rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3D3A8C 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-12 flex flex-col items-start">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-8">
            Alpine Digital Labs
          </p>
          <h1 className="font-display text-[clamp(3rem,8vw,6rem)] font-light leading-[1.02] text-text-inverse mb-8">
            Intelligence,<br />
            <em className="not-italic text-brand-mid">by design.</em>
          </h1>
          <p className="text-lg md:text-xl text-text-inverse/60 leading-relaxed max-w-xl mb-12">
            Alpine Digital Labs is a Swiss-based AI-native app studio. We build products where AI is the architecture — not the add-on.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="#products"
              className="inline-flex items-center h-12 px-6 rounded-[14px] bg-white text-text text-sm font-semibold hover:bg-white/90 transition-colors"
            >
              See our products →
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center h-12 px-6 rounded-[14px] border border-white/20 text-text-inverse text-sm font-semibold hover:bg-white/5 transition-colors"
            >
              About us
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30" aria-hidden="true">
        <div className="w-px h-12 bg-white/40 animate-pulse" />
      </div>
    </section>
  );
}

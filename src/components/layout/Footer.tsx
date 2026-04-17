import Link from 'next/link';
import { studio } from '@/data/studio';
import { products } from '@/data/products';

export function Footer() {
  return (
    <footer className="bg-bg-dark border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <p className="font-display text-xl font-light text-text-inverse mb-2">{studio.name}</p>
            <p className="text-sm text-text-muted leading-relaxed">{studio.tagline}</p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-4">Company</p>
            <ul className="space-y-2">
              <li><Link href="/portfolio" className="text-sm text-text-muted hover:text-text-inverse transition-colors">Products</Link></li>
              <li><Link href="/about" className="text-sm text-text-muted hover:text-text-inverse transition-colors">About</Link></li>
              <li>
                <a href={`mailto:${studio.email}`} className="text-sm text-text-muted hover:text-text-inverse transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Per-product links */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-4">Legal & Support</p>
            <ul className="space-y-2">
              {products.map((p) => (
                <>
                  <li key={`${p.slug}-privacy`}>
                    <Link
                      href={`/products/${p.slug}/privacy`}
                      className="text-sm text-text-muted hover:text-text-inverse transition-colors"
                    >
                      {p.name} — Privacy Policy
                    </Link>
                  </li>
                  <li key={`${p.slug}-support`}>
                    <Link
                      href={`/products/${p.slug}/support`}
                      className="text-sm text-text-muted hover:text-text-inverse transition-colors"
                    >
                      {p.name} — Support
                    </Link>
                  </li>
                </>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-text-muted">{studio.copyright}</p>
          <p className="text-xs text-text-muted">{studio.location}</p>
        </div>
      </div>
    </footer>
  );
}

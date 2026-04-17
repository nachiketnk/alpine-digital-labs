'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { navLinks, productNavItems } from '@/data/navigation';
import { studio } from '@/data/studio';
import { MobileNav } from './MobileNav';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const solidBg = scrolled ? 'bg-bg-dark/95 backdrop-blur-md shadow-sm' : 'bg-transparent';

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${solidBg}`}>
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link href="/" className="font-display text-lg font-light text-text-inverse hover:opacity-80 transition-opacity">
            {studio.name}
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {/* Products dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setDropdownOpen((o) => !o)}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                className="flex items-center gap-1 h-9 px-4 text-sm text-text-inverse/70 hover:text-text-inverse rounded-xl hover:bg-white/8 transition-colors"
              >
                Products
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}>
                  <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              {dropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 rounded-2xl bg-bg-dark border border-white/10 shadow-xl p-2">
                  {productNavItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-3 rounded-xl hover:bg-white/8 transition-colors"
                    >
                      <span className="text-sm font-medium text-text-inverse">{item.label}</span>
                      <span className="block text-xs text-text-muted mt-0.5 truncate">{item.tagline}</span>
                    </Link>
                  ))}
                  <div className="border-t border-white/10 mt-2 pt-2">
                    <Link
                      href="/portfolio"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2.5 rounded-xl hover:bg-white/8 transition-colors text-sm text-text-muted hover:text-text-inverse"
                    >
                      View all products →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="h-9 px-4 flex items-center text-sm text-text-inverse/70 hover:text-text-inverse rounded-xl hover:bg-white/8 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl text-text-inverse/70 hover:text-text-inverse hover:bg-white/10 transition-colors"
            aria-label="Open menu"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M3 5H17M3 10H17M3 15H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </header>

      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

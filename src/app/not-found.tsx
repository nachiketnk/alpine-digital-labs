import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg-dark flex flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs text-text-muted mb-6 uppercase tracking-widest">404</p>
      <h1 className="font-display text-5xl md:text-7xl font-light text-text-inverse mb-6">
        Page not found.
      </h1>
      <p className="text-text-inverse/50 mb-12 max-w-sm">
        This page doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center h-12 px-6 rounded-[14px] bg-white text-text text-sm font-semibold hover:bg-white/90 transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
}

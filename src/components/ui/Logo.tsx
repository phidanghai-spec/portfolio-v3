export function Logo({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden className={className}>
      <rect x="2" y="2" width="28" height="28" rx="8" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.75" />
      <path d="M9.5 22V10h5.2c2.8 0 4.6 1.55 4.6 3.95S17.5 17.9 14.7 17.9H12.2V22H9.5zm2.7-6.2h2.4c1.3 0 2.05-.65 2.05-1.85s-.75-1.85-2.05-1.85H12.2v3.7z" fill="currentColor" />
      <circle cx="22.5" cy="19.5" r="2.2" fill="#2997ff" />
    </svg>
  );
}

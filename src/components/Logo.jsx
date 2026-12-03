/**
 * Letter-spaced serif wordmark for Atelier Interiors.
 */
export function Logo({ tone = 'dark', className = '' }) {
  const colorClass = tone === 'light' ? 'text-ivory' : 'text-charcoal';

  return (
    <span
      className={`font-serif text-xl sm:text-2xl font-normal tracking-[0.28em] uppercase select-none transition-colors duration-300 ${colorClass} ${className}`}
    >
      ATELIER
    </span>
  );
}

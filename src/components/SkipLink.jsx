/**
 * Visually hidden skip link that becomes visible on keyboard focus.
 */
export function SkipLink({ href = '#main-content' }) {
  return (
    <a
      href={href}
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-charcoal focus:text-ivory focus:px-5 focus:py-3 focus:text-xs focus:uppercase focus:tracking-[0.18em]"
    >
      Skip to content
    </a>
  );
}

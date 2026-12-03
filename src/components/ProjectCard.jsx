import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { EditorialImage } from './EditorialImage';

/**
 * Portfolio project card for the Selected Works asymmetric grid.
 * Saves scrollY before navigating to `/projects/:slug` so "Back to Selected Works" restores position.
 * Hover reveal has keyboard-focus parity (`group-focus-within`) and touch visibility (`@media(hover:none)`).
 */
export function ProjectCard({
  project,
  className = '',
  aspectClass = 'aspect-[4/5]',
  sizes,
}) {
  const handleClick = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('atelier:homeScrollY', String(window.scrollY));
    }
  };

  return (
    <article className={`group relative ${className}`}>
      <Link
        to={`/projects/${project.slug}`}
        onClick={handleClick}
        className="block focus-visible:outline-2 focus-visible:outline-bronze focus-visible:outline-offset-4"
      >
        <div className={`relative w-full overflow-hidden bg-beige ${aspectClass}`}>
          <EditorialImage
            slot={project.coverImage}
            sizes={sizes}
            imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03] group-focus-within:scale-[1.03]"
          />

          {/* Subtle hover / focus / touch reveal */}
          <div className="pointer-events-none absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/25 group-focus-within:bg-charcoal/25" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 [@media(hover:none)]:opacity-100 [@media(hover:none)]:translate-y-0">
            <span className="bg-ivory/95 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-charcoal">
              {project.category} · {project.location} · View project
            </span>
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center bg-ivory/95 text-charcoal"
            >
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-charcoal/15 pt-3.5">
          <div>
            <h3 className="font-serif text-2xl sm:text-[1.75rem] font-light tracking-tight text-charcoal transition-colors duration-300 group-hover:text-bronze group-focus-within:text-bronze">
              {project.title}
            </h3>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">
              {project.category} · {project.location}
            </p>
          </div>
          <span className="text-xs tracking-[0.15em] text-muted">{project.year}</span>
        </div>
      </Link>
    </article>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react';
import { Container } from '../components/Container';
import { Button } from '../components/Button';
import { EditorialImage } from '../components/EditorialImage';
import { Lightbox } from '../components/Lightbox';
import { Reveal } from '../components/Reveal';
import { SkipLink } from '../components/SkipLink';
import { Navbar, Footer } from '../sections';
import { projects } from '../data/projects';

/**
 * Project detail page (/projects/:slug) — data-driven from projects.js & images.js.
 */
export function ProjectDetail() {
  const { slug } = useParams();
  return <ProjectDetailContent key={slug} slug={slug} />;
}

function ProjectDetailContent({ slug }) {
  const navigate = useNavigate();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? projects[currentIndex] : null;
  const nextProject =
    currentIndex >= 0 ? projects[(currentIndex + 1) % projects.length] : null;

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const openerRef = useRef(null);

  // Always scroll to top when navigating to a new project
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  const handleBackToWorks = (event) => {
    event.preventDefault();
    navigate('/#projects', { state: { restoreScroll: true } });
  };

  const openLightbox = (index, buttonElement) => {
    openerRef.current = buttonElement;
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-ivory text-charcoal flex flex-col">
        <Helmet>
          <title>Project Not Found — Atelier Interiors</title>
          <meta
            name="description"
            content="The requested illustrative interior design project could not be found."
          />
        </Helmet>
        <SkipLink />
        <Navbar solid />

        <main id="main-content" className="flex-1 pt-36 pb-24">
          <Container>
            <p className="label-uppercase text-bronze mb-4">404 · Portfolio</p>
            <h1 className="font-serif text-5xl sm:text-6xl font-light">
              Project Not Found.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
              The illustrative project you are looking for does not exist or may have been
              moved.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button variant="primary" to="/">
                Return Home
              </Button>
              <Button variant="secondary" to="/#projects">
                View Selected Works
              </Button>
            </div>
          </Container>
        </main>

        <Footer />
      </div>
    );
  }

  const gallerySlots = project.gallery ?? [];

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col">
      <Helmet>
        <title>{project.title} — Atelier Interiors</title>
        <meta name="description" content={project.overview} />
      </Helmet>

      <SkipLink />
      <Navbar solid />

      <main id="main-content" className="flex-1 pt-28 sm:pt-32 pb-20 lg:pb-28">
        <Container>
          {/* Back to Selected Works */}
          <div className="mb-10">
            <a
              href={`${import.meta.env.BASE_URL}#projects`}
              onClick={handleBackToWorks}
              className="group inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] font-medium text-muted transition-colors hover:text-charcoal"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1"
                strokeWidth={1.5}
              />
              <span>Back to Selected Works</span>
            </a>
          </div>

          {/* Header & Metadata */}
          <Reveal>
            <p className="label-uppercase text-bronze mb-4">
              {project.category} · {project.location} · Illustrative project
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light leading-[1.02] max-w-4xl">
              {project.title}
            </h1>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <p className="lg:col-span-6 text-base sm:text-lg leading-relaxed text-muted">
                {project.overview}
              </p>

              <dl className="lg:col-span-5 lg:col-start-8 grid grid-cols-3 gap-6 border-y border-charcoal/15 py-5">
                <div>
                  <dt className="label-uppercase text-muted">Year</dt>
                  <dd className="mt-1.5 text-sm text-charcoal">{project.year}</dd>
                </div>
                <div>
                  <dt className="label-uppercase text-muted">Area</dt>
                  <dd className="mt-1.5 text-sm text-charcoal">{project.area}</dd>
                </div>
                <div>
                  <dt className="label-uppercase text-muted">Scope</dt>
                  <dd className="mt-1.5 text-sm text-charcoal">{project.scope}</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          {/* Hero Cover Photograph */}
          <Reveal delay={0.08} className="mt-12 lg:mt-16">
            <div className="aspect-[16/10] w-full overflow-hidden bg-beige">
              <EditorialImage
                slot={project.coverImage}
                priority
                sizes="(min-width: 1280px) 1284px, 94vw"
              />
            </div>
          </Reveal>

          {/* Data-driven Gallery */}
          {gallerySlots.length > 0 && (
            <section aria-label="Project gallery" className="mt-16 lg:mt-24">
              <div className="flex items-baseline justify-between mb-8 border-b border-charcoal/10 pb-4">
                <h2 className="font-serif text-3xl sm:text-4xl font-light">
                  Project Gallery
                </h2>
                <span className="label-uppercase text-muted">
                  {gallerySlots.length} {gallerySlots.length === 1 ? 'Photograph' : 'Photographs'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
                {gallerySlots.map((slot, index) => {
                  // Asymmetric 7/5 pairing on desktop, gracefully handles 2 or more images
                  const isWide = index % 2 === 0;
                  const colSpan = isWide ? 'md:col-span-7' : 'md:col-span-5';
                  const aspectClass = isWide ? 'aspect-[3/2]' : 'aspect-[4/5]';
                  const sizes = isWide
                    ? '(min-width: 768px) 56vw, 100vw'
                    : '(min-width: 768px) 38vw, 100vw';

                  return (
                    <Reveal key={slot} delay={index * 0.06} className={colSpan}>
                      <button
                        type="button"
                        onClick={(e) => openLightbox(index, e.currentTarget)}
                        aria-label={`Open ${project.title} image ${index + 1} of ${gallerySlots.length} in lightbox`}
                        className="group relative block w-full text-left focus-visible:outline-2 focus-visible:outline-bronze focus-visible:outline-offset-4 cursor-pointer"
                      >
                        <div className={`relative w-full overflow-hidden bg-beige ${aspectClass}`}>
                          <EditorialImage
                            slot={slot}
                            sizes={sizes}
                            imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/20 group-focus-visible:bg-charcoal/20" />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-ivory/95 text-charcoal opacity-0 translate-y-1.5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 [@media(hover:none)]:opacity-100 [@media(hover:none)]:translate-y-0"
                          >
                            <Expand className="h-4 w-4" strokeWidth={1.5} />
                          </span>
                        </div>
                      </button>
                    </Reveal>
                  );
                })}
              </div>
            </section>
          )}

          {/* Next Project (wrap-around) */}
          {nextProject && (
            <nav
              aria-label="Next project"
              className="mt-20 lg:mt-28 border-t border-charcoal/15 pt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              <div>
                <p className="label-uppercase text-muted">Next Project</p>
                <Link
                  to={`/projects/${nextProject.slug}`}
                  className="group mt-2 inline-flex items-center gap-4 font-serif text-3xl sm:text-5xl font-light text-charcoal transition-colors hover:text-bronze"
                >
                  <span>{nextProject.title}</span>
                  <ArrowRight
                    className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1.5"
                    strokeWidth={1.25}
                  />
                </Link>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted">
                  {nextProject.category} · {nextProject.location}
                </p>
              </div>

              <Button
                variant="secondary"
                href={`${import.meta.env.BASE_URL}#projects`}
                onClick={handleBackToWorks}
              >
                All Selected Works
              </Button>
            </nav>
          )}
        </Container>
      </main>

      <Footer />

      <Lightbox
        isOpen={lightboxOpen}
        slots={gallerySlots}
        currentIndex={lightboxIndex}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxOpen(false)}
        projectTitle={project.title}
        openerRef={openerRef}
      />
    </div>
  );
}

import { ArrowRight } from 'lucide-react';
import { Container } from '../components/Container';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

/**
 * Section 03 — Studio Introduction.
 * Asymmetric 12-column composition with 3-line design philosophy and studio image.
 */
export function Intro() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-[72px] sm:py-[96px] lg:py-[144px] border-t border-charcoal/10"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="label-uppercase text-bronze mb-4">About the Studio</p>
              <h2
                id="about-heading"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.06]"
              >
                Designing Beyond the Ordinary.
              </h2>

              <div className="mt-8 space-y-5 text-base leading-relaxed text-muted max-w-xl">
                <p>
                  Founded as a quiet counterpoint to fast, trend-driven interiors, Atelier approaches
                  each commission as an exercise in restraint. We begin with how natural light moves
                  across a room, then layer honest timber, stone, and woven textiles that age with
                  grace.
                </p>
                <p>
                  Working across private residences and bespoke commercial spaces, our practice pairs
                  architectural rigour with tactile warmth — creating rooms that feel grounded from
                  the first morning.
                </p>
              </div>

              {/* 3-line design philosophy */}
              <blockquote className="mt-10 border-t border-b border-charcoal/15 py-7">
                <p className="font-serif text-2xl sm:text-3xl font-light leading-snug text-charcoal">
                  Light first.
                  <br />
                  Materials honest.
                  <br />
                  Spaces that breathe.
                </p>
              </blockquote>

              <div className="mt-8">
                <a
                  href="#about"
                  className="group inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] font-medium text-charcoal border-b border-charcoal/40 pb-1.5 transition-colors hover:text-bronze hover:border-bronze"
                >
                  <span>Learn about the studio</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right asymmetric offset photograph */}
          <div className="lg:col-span-5 lg:col-start-8 lg:mt-16">
            <Reveal delay={0.12}>
              <figure>
                <div className="aspect-[4/5] w-full overflow-hidden bg-beige">
                  <EditorialImage slot="intro" />
                </div>
                <figcaption className="mt-3.5 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-muted">
                  <span>Material Library &amp; Studio</span>
                  <span>Illustrative</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

import { Helmet } from 'react-helmet-async';
import { Container } from '../components/Container';
import { Button } from '../components/Button';
import { EditorialImage } from '../components/EditorialImage';
import { getImageSlot } from '../data/images';

/**
 * Section 02 — Full-bleed Hero.
 */
export function Hero() {
  const heroAsset = getImageSlot('hero');

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[100svh] w-full overflow-hidden bg-charcoal text-ivory flex items-end"
    >
      {heroAsset?.ready && (
        <Helmet>
          <link
            rel="preload"
            as="image"
            href={heroAsset.src}
            imageSrcSet={heroAsset.srcSet}
            imageSizes={heroAsset.sizes}
            fetchPriority="high"
          />
        </Helmet>
      )}

      {/* Background photograph */}
      <div className="absolute inset-0 z-0">
        <EditorialImage
          slot="hero"
          priority
          darkPlaceholder
          sizes="100vw"
          imgClassName="object-center"
        />
        {/* Top gradient scrim for transparent navbar contrast >= 4.5:1 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-charcoal/85 via-charcoal/45 to-transparent"
        />
        {/* Bottom editorial scrim for headline & CTA legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/50 to-charcoal/15"
        />
      </div>

      {/* Foreground editorial copy */}
      <Container className="relative z-20 pt-32 pb-16 sm:pb-20 lg:pb-24">
        <p className="label-uppercase text-sand mb-5 sm:mb-6">
          Studio — Mumbai, India (fictional) · Est. 2012 (illustrative)
        </p>

        <h1 id="hero-heading" className="hero-heading text-ivory max-w-5xl">
          Spaces That Tell Your Story.
        </h1>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <p className="lg:col-span-6 text-base sm:text-lg leading-relaxed text-ivory/90 max-w-xl">
            Atelier is an independent interior design studio crafting calm, considered homes and
            workplaces — where every material, proportion and detail is chosen with intent.
          </p>

          <div className="lg:col-span-6 flex flex-wrap items-center gap-4 lg:justify-end">
            <Button href="#projects" variant="primary-light">
              Explore Our Work
            </Button>
            <Button href="#contact" variant="secondary-light">
              Book a Consultation
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

import { ArrowRight } from 'lucide-react';
import { Container } from '../components/Container';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';
import { services } from '../data/services';

/**
 * Section 04 — Services.
 * Four disciplines with portrait imagery, slow zoom hover, and arrow shift.
 * Clicking "Learn more" scrolls to #contact and preselects that service.
 */
export function Services({ onSelectService }) {
  const handleLearnMore = (event, serviceName) => {
    if (onSelectService) {
      onSelectService(serviceName);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      event.preventDefault();
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-[72px] sm:py-[96px] lg:py-[144px] bg-beige/40 border-t border-charcoal/10"
    >
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14 lg:mb-16">
            <div className="lg:col-span-7">
              <p className="label-uppercase text-bronze mb-4">Disciplines</p>
              <h2
                id="services-heading"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light"
              >
                Our Services.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base leading-relaxed text-muted">
              From early spatial studies to final handover, each engagement is tailored to the
              architecture and rhythm of its occupants.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.06}>
              <article className="group flex h-full flex-col">
                <div className="aspect-[4/5] w-full overflow-hidden bg-beige">
                  <EditorialImage
                    slot={service.imageSlot}
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="mt-5 flex flex-1 flex-col justify-between border-t border-charcoal/15 pt-4">
                  <div>
                    <h3 className="font-serif text-2xl font-light text-charcoal transition-colors duration-300 group-hover:text-bronze">
                      {service.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5">
                    <a
                      href="#contact"
                      onClick={(e) => handleLearnMore(e, service.name)}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-charcoal transition-colors hover:text-bronze group-hover:text-bronze"
                    >
                      <span>Learn more</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        strokeWidth={1.5}
                      />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

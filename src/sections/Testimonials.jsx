import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { testimonials } from '../data/testimonials';

/**
 * Section 08 — Testimonials.
 * Clearly labelled as fictional sample testimonials for portfolio demonstration only.
 */
export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-[72px] sm:py-[96px] lg:py-[144px] bg-beige/40 border-t border-charcoal/10"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16">
            <div>
              <p className="label-uppercase text-bronze mb-4">Client Perspectives</p>
              <h2
                id="testimonials-heading"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light"
              >
                Words &amp; Impressions.
              </h2>
            </div>

            <p className="label-uppercase text-muted border border-charcoal/15 bg-ivory/70 px-3.5 py-2 self-start md:self-end">
              Sample testimonials — fictional, for demonstration only.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {testimonials.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08}>
              <figure className="flex h-full flex-col justify-between border-t border-charcoal/20 pt-7">
                <blockquote className="font-serif text-xl sm:text-2xl font-light leading-relaxed text-charcoal">
                  “{item.quote}”
                </blockquote>

                <figcaption className="mt-8 pt-4 border-t border-charcoal/10">
                  <span className="block text-sm font-medium text-charcoal">
                    {item.author}
                  </span>
                  <span className="mt-1 block text-xs uppercase tracking-[0.16em] text-muted">
                    {item.project}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

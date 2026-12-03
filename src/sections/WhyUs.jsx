import { Compass, Maximize2, Layers, ClipboardCheck } from 'lucide-react';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';

const DIFFERENTIATORS = [
  {
    icon: Compass,
    title: 'Personalised Design Approach',
    description:
      'Every project starts from your habits, collection, and light — never a recycled house template.',
  },
  {
    icon: Maximize2,
    title: 'Functional Space Planning',
    description:
      'Circulation, storage, and natural daylight are resolved on paper before materials are specified.',
  },
  {
    icon: Layers,
    title: 'Attention to Detail',
    description:
      'Quiet junctions, honest stone and timber grains, and custom hardware proportions define the room.',
  },
  {
    icon: ClipboardCheck,
    title: 'End-to-End Project Coordination',
    description:
      'Single-point stewardship from technical drawings and vendor scheduling through final handover.',
  },
];

/**
 * Section 07 — Why Choose Us.
 * Asymmetric 12-column layout with four concise differentiators and line icons.
 */
export function WhyUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="py-[72px] sm:py-[96px] lg:py-[144px] border-t border-charcoal/10"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label-uppercase text-bronze mb-4">Studio Ethos</p>
              <h2
                id="why-us-heading"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.06]"
              >
                Why Choose Atelier.
              </h2>
              <p className="mt-6 text-sm sm:text-base leading-relaxed text-muted max-w-md">
                Thoughtful interiors endure because they balance architectural discipline with
                quiet human warmth.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
            {DIFFERENTIATORS.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.07}>
                  <div className="border-t border-charcoal/15 pt-6">
                    <Icon
                      className="h-5 w-5 text-bronze mb-4"
                      strokeWidth={1.35}
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-2xl font-light text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

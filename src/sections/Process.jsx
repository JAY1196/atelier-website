import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { useReducedMotion } from '../hooks/useReducedMotion';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We begin by understanding how you live or work — studying natural light, spatial constraints, and daily rituals.',
  },
  {
    number: '02',
    title: 'Concept',
    description:
      'Translating intent into architectural mood boards, spatial zoning, and a tactile palette of stone, timber, and textiles.',
  },
  {
    number: '03',
    title: 'Develop',
    description:
      'Refining every layout, lighting circuit, and bespoke joinery drawing until proportions and finishes are resolved.',
  },
  {
    number: '04',
    title: 'Deliver',
    description:
      'Coordinating artisans, site execution, and final styling so the finished space arrives calm, composed, and ready.',
  },
];

/**
 * Section 06 — Design Process.
 * Horizontal 4-step timeline on desktop with a bronze line that draws on scroll; vertical on mobile.
 */
export function Process() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 78%', 'end 60%'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="py-[72px] sm:py-[96px] lg:py-[144px] bg-beige/40 border-t border-charcoal/10"
    >
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16 lg:mb-20">
            <div className="lg:col-span-7">
              <p className="label-uppercase text-bronze mb-4">How We Work</p>
              <h2
                id="process-heading"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light"
              >
                From Vision to Reality.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base leading-relaxed text-muted">
              A measured four-stage methodology designed to keep creative clarity and site
              craftsmanship aligned from first sketch to handover.
            </p>
          </div>
        </Reveal>

        {/* Desktop horizontal timeline */}
        <div className="hidden lg:block">
          <div className="relative mb-12">
            {/* Base hairline track */}
            <div className="h-px w-full bg-charcoal/15" />
            {/* Scroll-drawn bronze line */}
            {prefersReduced ? (
              <div className="absolute inset-y-0 left-0 w-full h-px bg-bronze" />
            ) : (
              <motion.div
                style={{ scaleX: lineScaleX }}
                className="absolute inset-y-0 left-0 w-full h-px bg-bronze origin-left"
              />
            )}
          </div>

          <div className="grid grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08}>
                <div className="relative pt-2">
                  <span className="font-serif text-3xl font-light text-bronze">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-light text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Mobile / tablet vertical timeline */}
        <div className="lg:hidden relative border-l border-charcoal/20 pl-7 space-y-10">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.06}>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-2 h-2.5 w-2.5 rounded-full bg-bronze ring-4 ring-ivory"
                />
                <span className="label-uppercase text-bronze">{step.number}</span>
                <h3 className="mt-1.5 font-serif text-2xl font-light text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

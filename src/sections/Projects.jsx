import { Container } from '../components/Container';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { projects } from '../data/projects';

/**
 * Section 05 — Selected Works.
 * 5 illustrative projects in an asymmetric 12-column staggered layout.
 */
export function Projects() {
  const [first, second, third, fourth, fifth] = projects;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-[72px] sm:py-[96px] lg:py-[144px] border-t border-charcoal/10"
    >
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14 lg:mb-20">
            <div className="lg:col-span-7">
              <p className="label-uppercase text-bronze mb-4">Illustrative projects</p>
              <h2
                id="projects-heading"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light"
              >
                Selected Works.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base leading-relaxed text-muted">
              A curated body of fictional residences and workplaces demonstrating proportion,
              material restraint, and natural light.
            </p>
          </div>
        </Reveal>

        {/* Row 1: Asymmetric 7 / 5 split with vertical offset */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {first && (
            <Reveal className="lg:col-span-7">
              <ProjectCard
                project={first}
                aspectClass="aspect-[4/3] sm:aspect-[16/11]"
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
            </Reveal>
          )}

          {second && (
            <Reveal delay={0.1} className="lg:col-span-5 lg:mt-20">
              <ProjectCard
                project={second}
                aspectClass="aspect-[4/5]"
                sizes="(min-width: 1024px) 38vw, 100vw"
              />
            </Reveal>
          )}
        </div>

        {/* Row 2: Three staggered cards */}
        <div className="mt-14 lg:mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
          {third && (
            <Reveal className="lg:col-span-4">
              <ProjectCard
                project={third}
                aspectClass="aspect-[4/5]"
                sizes="(min-width: 1024px) 31vw, (min-width: 768px) 48vw, 100vw"
              />
            </Reveal>
          )}

          {fourth && (
            <Reveal delay={0.08} className="lg:col-span-4 lg:mt-16">
              <ProjectCard
                project={fourth}
                aspectClass="aspect-[4/5]"
                sizes="(min-width: 1024px) 31vw, (min-width: 768px) 48vw, 100vw"
              />
            </Reveal>
          )}

          {fifth && (
            <Reveal delay={0.16} className="lg:col-span-4 lg:mt-6 md:col-span-2 lg:col-span-4">
              <ProjectCard
                project={fifth}
                aspectClass="aspect-[4/5]"
                sizes="(min-width: 1024px) 31vw, 100vw"
              />
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}

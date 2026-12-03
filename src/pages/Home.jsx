import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { SkipLink } from '../components/SkipLink';
import { getImageSlot } from '../data/images';
import {
  Navbar,
  Hero,
  Intro,
  Services,
  Projects,
  Process,
  WhyUs,
  Testimonials,
  Contact,
  Footer,
} from '../sections';

const SITE_ORIGIN = import.meta.env.VITE_SITE_URL || 'https://jay1196.github.io';

/**
 * Home page — renders all 10 editorial sections in order.
 * Handles scroll restoration from ProjectDetail and hash navigation (/#section).
 */
export function Home() {
  const location = useLocation();
  const [selectedService, setSelectedService] = useState('');
  const heroAsset = getImageSlot('hero');
  const ogImageUrl = heroAsset?.ready
    ? new URL(heroAsset.src, SITE_ORIGIN).toString()
    : null;

  useEffect(() => {
    if (location.state?.restoreScroll) {
      const savedY = sessionStorage.getItem('atelier:homeScrollY');
      if (savedY !== null) {
        sessionStorage.removeItem('atelier:homeScrollY');
        const y = Number(savedY);
        requestAnimationFrame(() => {
          window.scrollTo({ top: Number.isFinite(y) ? y : 0, behavior: 'auto' });
        });
        return;
      }
    }

    if (location.hash) {
      const targetId = location.hash.slice(1);
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <Helmet>
        <title>Atelier Interiors — Calm, Considered Spaces</title>
        <meta
          name="description"
          content="Atelier Interiors is a fictional Mumbai-based interior design studio crafting calm, considered homes and workplaces. Portfolio demonstration website."
        />
        <meta property="og:title" content="Atelier Interiors — Calm, Considered Spaces" />
        <meta
          property="og:description"
          content="Atelier Interiors is a fictional Mumbai-based interior design studio crafting calm, considered homes and workplaces. Portfolio demonstration website."
        />
        <meta property="og:type" content="website" />
        {ogImageUrl && <meta property="og:image" content={ogImageUrl} />}
      </Helmet>

      <SkipLink />
      <Navbar />

      <main id="main-content">
        <Hero />
        <Intro />
        <Services onSelectService={setSelectedService} />
        <Projects />
        <Process />
        <WhyUs />
        <Testimonials />
        <Contact
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>

      <Footer />
    </div>
  );
}

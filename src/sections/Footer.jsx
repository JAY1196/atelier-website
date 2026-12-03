import { useLocation, useNavigate } from 'react-router-dom';
import { Container } from '../components/Container';
import { Logo } from '../components/Logo';
import { Reveal } from '../components/Reveal';
import { services } from '../data/services';

const NAV_LINKS = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', href: '#' },
  { label: 'Pinterest', href: '#' },
  { label: 'LinkedIn', href: '#' },
];

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Section 10 — Editorial Footer.
 */
export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const baseUrl = import.meta.env.BASE_URL;

  const handleAnchor = (event, id) => {
    if (!isHome) {
      event.preventDefault();
      navigate(`/#${id}`);
    }
  };

  return (
    <footer className="bg-charcoal text-ivory border-t border-sand/15 pt-16 sm:pt-20 pb-10">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-ivory/15">
          {/* Studio mark & description */}
          <div className="lg:col-span-4">
            <a
              href={isHome ? '#hero' : `${baseUrl}#hero`}
              onClick={(e) => handleAnchor(e, 'hero')}
              aria-label="Atelier Interiors — Back to top"
            >
              <Logo tone="light" />
            </a>
            <p className="mt-5 text-sm leading-relaxed text-ivory/75 max-w-xs">
              An independent interior design studio crafting calm, considered residences and
              workplaces. Fictional studio for web design demonstration.
            </p>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-2">
            <p className="label-uppercase text-sand mb-4">Navigation</p>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={isHome ? item.href : `${baseUrl}#${item.id}`}
                    onClick={(e) => handleAnchor(e, item.id)}
                    className="text-ivory/80 transition-colors hover:text-sand"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div className="lg:col-span-3">
            <p className="label-uppercase text-sand mb-4">Services</p>
            <ul className="space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href={isHome ? '#services' : `${baseUrl}#services`}
                    onClick={(e) => handleAnchor(e, 'services')}
                    className="text-ivory/80 transition-colors hover:text-sand"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <p className="label-uppercase text-sand mb-4">Contact (Demo)</p>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li>
                <a
                  href="mailto:studio@atelier-demo.example"
                  className="transition-colors hover:text-sand"
                >
                  studio@atelier-demo.example
                </a>
              </li>
              <li>+91 00000 00000 (demo)</li>
              <li className="text-ivory/65">Mumbai, India (fictional)</li>
            </ul>

            <div className="mt-6 flex items-center gap-5 text-xs uppercase tracking-[0.16em]">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={`${social.label} (placeholder link)`}
                  onClick={(e) => e.preventDefault()}
                  className="text-ivory/70 transition-colors hover:text-sand"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
          </div>
        </Reveal>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory/60">
          <p>
            © {CURRENT_YEAR} Atelier Interiors — Portfolio demonstration website. All
            studio details, projects, and testimonials are illustrative.
          </p>
          <p className="uppercase tracking-[0.16em]">Mumbai · Illustrative</p>
        </div>
      </Container>
    </footer>
  );
}

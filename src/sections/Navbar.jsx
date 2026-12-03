import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Container } from '../components/Container';
import { Logo } from '../components/Logo';
import { Button } from '../components/Button';
import { useScrolled } from '../hooks/useScrolled';
import { useActiveSection } from '../hooks/useActiveSection';

const NAV_LINKS = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

const SECTION_IDS = NAV_LINKS.map((item) => item.id);

/**
 * Feature-detects backdrop-filter support and Chromium's SVG url(#filter) support.
 */
function detectBackdropSupport() {
  if (typeof window === 'undefined' || typeof CSS === 'undefined' || !CSS.supports) {
    return { supportsBlur: false, supportsSvgFilter: false };
  }

  const supportsBlur =
    CSS.supports('backdrop-filter', 'blur(14px)') ||
    CSS.supports('-webkit-backdrop-filter', 'blur(14px)');

  const isChromium =
    Boolean(window.chrome) &&
    !/Firefox/i.test(navigator.userAgent) &&
    CSS.supports('backdrop-filter', 'url(#liquid-glass) blur(14px)');

  return { supportsBlur, supportsSvgFilter: isChromium };
}

/**
 * Section 01 — Sticky Liquid Glass Navbar.
 * Transparent over the hero on `/`, transitioning to a frosted/liquid-glass bar after 40px
 * (or from the top on subpages like ProjectDetail).
 */
export function Navbar({ solid = false }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const scrolled = useScrolled(40);
  const activeSection = useActiveSection(SECTION_IDS, isHome);
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);
  const firstMobileLinkRef = useRef(null);

  const { supportsBlur, supportsSvgFilter } = useMemo(() => detectBackdropSupport(), []);
  const isOverHero = isHome && !solid && !scrolled && !mobileOpen;
  const baseUrl = import.meta.env.BASE_URL;

  // Lock body scroll, trap focus inside mobile menu + toggle button, Esc closes, return focus
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      firstMobileLinkRef.current?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileOpen(false);
        requestAnimationFrame(() => {
          menuButtonRef.current?.focus();
        });
        return;
      }

      if (e.key === 'Tab' && headerRef.current) {
        const panel = document.getElementById('mobile-nav-panel');
        const focusables = [
          menuButtonRef.current,
          ...(panel
            ? Array.from(
                panel.querySelectorAll(
                  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
                )
              )
            : []),
        ].filter(Boolean);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleToggleMobile = () => {
    setMobileOpen((prev) => {
      const next = !prev;
      if (!next) {
        requestAnimationFrame(() => {
          menuButtonRef.current?.focus();
        });
      }
      return next;
    });
  };

  const handleNavClick = (event, id) => {
    setMobileOpen(false);
    if (!isHome) {
      event.preventDefault();
      navigate(`/#${id}`);
    }
  };

  const glassStyle = !isOverHero
    ? supportsBlur
      ? {
          backgroundColor: 'rgba(247, 243, 236, 0.78)',
          backdropFilter: supportsSvgFilter
            ? 'url(#liquid-glass) blur(14px) saturate(160%)'
            : 'blur(14px) saturate(160%)',
          WebkitBackdropFilter: 'blur(14px) saturate(160%)',
          boxShadow:
            'inset 0 1px 0 rgba(255, 255, 255, 0.65), 0 8px 28px rgba(43, 41, 38, 0.06)',
        }
      : {
          backgroundColor: 'rgba(247, 243, 236, 0.96)',
        }
    : undefined;

  const mobilePanelStyle = supportsBlur
    ? {
        backgroundColor: 'rgba(247, 243, 236, 0.88)',
        backdropFilter: 'blur(20px) saturate(150%)',
        WebkitBackdropFilter: 'blur(20px) saturate(150%)',
      }
    : {
        backgroundColor: 'rgba(247, 243, 236, 0.98)',
      };

  return (
    <>
      {/* Progressive-enhancement SVG refraction filter for Chromium */}
      {supportsSvgFilter && (
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed h-0 w-0 overflow-hidden"
          width="0"
          height="0"
        >
          <defs>
            <filter id="liquid-glass" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.012 0.015"
                numOctaves="2"
                seed="3"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="8"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      <header
        ref={headerRef}
        style={glassStyle}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isOverHero
            ? 'bg-transparent text-ivory border-b border-ivory/10'
            : 'text-charcoal border-b border-charcoal/12'
        }`}
      >
        <Container className="flex h-20 items-center justify-between gap-6">
          <a
            href={isHome ? '#hero' : `${baseUrl}#hero`}
            onClick={(e) => handleNavClick(e, 'hero')}
            aria-label="Atelier Interiors — Home"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-bronze focus-visible:outline-offset-4"
          >
            <Logo tone={isOverHero ? 'light' : 'dark'} />
          </a>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((item) => {
              const isActive = isHome
                ? activeSection === item.id
                : item.id === 'projects' && location.pathname.startsWith('/projects');

              return (
                <a
                  key={item.id}
                  href={isHome ? item.href : `${baseUrl}#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1 text-xs uppercase tracking-[0.18em] transition-colors duration-200 ${
                    isOverHero
                      ? isActive
                        ? 'text-ivory font-medium'
                        : 'text-ivory/85 hover:text-ivory'
                      : isActive
                        ? 'text-charcoal font-medium'
                        : 'text-muted hover:text-charcoal'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-px transition-transform duration-300 origin-left ${
                      isOverHero ? 'bg-ivory' : 'bg-bronze'
                    } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center">
            <Button
              href={isHome ? '#contact' : `${baseUrl}#contact`}
              onClick={(e) => handleNavClick(e, 'contact')}
              variant={isOverHero ? 'secondary-light' : 'primary'}
              className="px-5 py-3 text-[11px]"
            >
              Book a Consultation
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={handleToggleMobile}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden inline-flex h-11 w-11 items-center justify-center transition-colors cursor-pointer ${
              isOverHero ? 'text-ivory hover:text-sand' : 'text-charcoal hover:text-bronze'
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </Container>

        {/* Mobile full-screen glass panel */}
        {mobileOpen && (
          <div
            id="mobile-nav-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            style={mobilePanelStyle}
            className="lg:hidden fixed inset-x-0 top-20 bottom-0 z-40 flex flex-col justify-between px-6 py-10 overflow-y-auto border-t border-charcoal/10"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-5">
              {NAV_LINKS.map((item, index) => {
                const isActive = isHome && activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    ref={index === 0 ? firstMobileLinkRef : undefined}
                    href={isHome ? item.href : `${baseUrl}#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`font-serif text-4xl font-light tracking-tight transition-colors ${
                      isActive ? 'text-bronze' : 'text-charcoal hover:text-bronze'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="mt-10 border-t border-charcoal/15 pt-8">
              <Button
                href={isHome ? '#contact' : `${baseUrl}#contact`}
                onClick={(e) => handleNavClick(e, 'contact')}
                variant="primary"
                className="w-full justify-center"
              >
                Book a Consultation
              </Button>
              <p className="mt-4 text-xs text-muted">
                Studio — Mumbai, India (fictional)
              </p>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

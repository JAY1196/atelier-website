import { useEffect, useState } from 'react';

/**
 * Tracks the currently active section ID on scroll (both down and up)
 * using viewport geometry so tall sections and reverse scrolling stay accurate.
 * @param {string[]} sectionIds
 * @param {boolean} [enabled=true]
 * @returns {string}
 */
export function useActiveSection(sectionIds, enabled = true) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '');

  useEffect(() => {
    if (typeof window === 'undefined' || !enabled || !sectionIds?.length) return;

    let ticking = false;

    const computeActive = () => {
      ticking = false;
      const offset = 140; // Accounts for sticky 80px header + breathing room

      // If scrolled to the very bottom of the document, highlight the last section
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = id;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(computeActive);
        ticking = true;
      }
    };

    computeActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sectionIds, enabled]);

  return enabled ? activeId : '';
}

import manifest from './images.manifest.json';

// Eagerly import any generated WebP files in src/assets/images/
const imageModules = import.meta.glob('../assets/images/*.webp', {
  eager: true,
  import: 'default',
});

/**
 * Central image slot registry.
 * Maps each named slot to its expected raw filename, dimensions, alt text,
 * and any generated responsive WebP assets from `scripts/optimize-images.mjs`.
 */
export const IMAGE_SLOTS = {
  hero: {
    rawFilename: 'hero.jpg',
    alt: 'Sunlit minimalist living room with travertine, oak, and linen drapery',
    width: 1920,
    height: 1280,
    sizes: '100vw',
  },
  intro: {
    rawFilename: 'intro.jpg',
    alt: 'Architectural studio workspace with material samples and natural daylight',
    width: 1280,
    height: 1600,
    sizes: '(min-width: 1024px) 40vw, 100vw',
  },
  'service-residential': {
    rawFilename: 'service-residential.jpg',
    alt: 'Bespoke residential living room with warm timber and soft neutral upholstery',
    width: 1280,
    height: 1600,
    sizes: '(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw',
  },
  'service-commercial': {
    rawFilename: 'service-commercial.jpg',
    alt: 'Calm modern office lounge with architectural lighting and stone table',
    width: 1280,
    height: 1600,
    sizes: '(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw',
  },
  'service-planning': {
    rawFilename: 'service-planning.jpg',
    alt: 'Open-plan interior spatial layout showing sightlines and natural light',
    width: 1280,
    height: 1600,
    sizes: '(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw',
  },
  'service-turnkey': {
    rawFilename: 'service-turnkey.jpg',
    alt: 'Finished turnkey interior with custom joinery and curated objects',
    width: 1280,
    height: 1600,
    sizes: '(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw',
  },

  // Project 1: The Ivory Residence
  'project-the-ivory-residence-cover': {
    rawFilename: 'project-the-ivory-residence-cover.jpg',
    alt: 'The Ivory Residence — sunlit living room with lime plaster walls and warm oak',
    width: 1280,
    height: 1600,
    sizes: '(min-width: 1024px) 52vw, 100vw',
  },
  'project-the-ivory-residence-1': {
    rawFilename: 'project-the-ivory-residence-1.jpg',
    alt: 'The Ivory Residence — living room seating and travertine coffee table',
    width: 1920,
    height: 1280,
  },
  'project-the-ivory-residence-2': {
    rawFilename: 'project-the-ivory-residence-2.jpg',
    alt: 'The Ivory Residence — dining area with bespoke oak joinery',
    width: 1280,
    height: 1600,
  },

  // Project 2: Urban Retreat
  'project-urban-retreat-cover': {
    rawFilename: 'project-urban-retreat-cover.jpg',
    alt: 'Urban Retreat — calm living space with hand-finished teak and indoor greenery',
    width: 1280,
    height: 1600,
    sizes: '(min-width: 1024px) 38vw, 100vw',
  },
  'project-urban-retreat-1': {
    rawFilename: 'project-urban-retreat-1.jpg',
    alt: 'Urban Retreat — open-plan lounge with natural daylight',
    width: 1920,
    height: 1280,
  },
  'project-urban-retreat-2': {
    rawFilename: 'project-urban-retreat-2.jpg',
    alt: 'Urban Retreat — custom teak shelving and reading nook',
    width: 1280,
    height: 1600,
  },

  // Project 3: The Modern Workspace
  'project-the-modern-workspace-cover': {
    rawFilename: 'project-the-modern-workspace-cover.jpg',
    alt: 'The Modern Workspace — composed commercial studio with warm timber and glass',
    width: 1280,
    height: 1600,
    sizes: '(min-width: 1024px) 31vw, 100vw',
  },
  'project-the-modern-workspace-1': {
    rawFilename: 'project-the-modern-workspace-1.jpg',
    alt: 'The Modern Workspace — reception lounge with travertine desk',
    width: 1920,
    height: 1280,
  },
  'project-the-modern-workspace-2': {
    rawFilename: 'project-the-modern-workspace-2.jpg',
    alt: 'The Modern Workspace — acoustic boardroom with linen wall panels',
    width: 1920,
    height: 1280,
  },

  // Project 4: Serenity Villa
  'project-serenity-villa-cover': {
    rawFilename: 'project-serenity-villa-cover.jpg',
    alt: 'Serenity Villa — airy courtyard living room with linen and stone',
    width: 1280,
    height: 1600,
    sizes: '(min-width: 1024px) 31vw, 100vw',
  },
  'project-serenity-villa-1': {
    rawFilename: 'project-serenity-villa-1.jpg',
    alt: 'Serenity Villa — courtyard veranda and shaded seating',
    width: 1920,
    height: 1280,
  },
  'project-serenity-villa-2': {
    rawFilename: 'project-serenity-villa-2.jpg',
    alt: 'Serenity Villa — double-height dining pavilion',
    width: 1280,
    height: 1600,
  },

  // Project 5: The Linen Loft
  'project-the-linen-loft-cover': {
    rawFilename: 'project-the-linen-loft-cover.jpg',
    alt: 'The Linen Loft — airy duplex living space with sheer drapery and sculptural lighting',
    width: 1280,
    height: 1600,
    sizes: '(min-width: 1024px) 31vw, 100vw',
  },
  'project-the-linen-loft-1': {
    rawFilename: 'project-the-linen-loft-1.jpg',
    alt: 'The Linen Loft — double-height loft living area',
    width: 1920,
    height: 1280,
  },
  'project-the-linen-loft-2': {
    rawFilename: 'project-the-linen-loft-2.jpg',
    alt: 'The Linen Loft — minimalist staircase with bronze handrail',
    width: 1280,
    height: 1600,
  },
};

/**
 * Resolves a named slot into responsive image props (`src`, `srcSet`, `sizes`, `width`, `height`, `alt`, `placeholder`)
 * or returns `{ ready: false, rawFilename, alt, width, height }` when the source photo has not been added yet.
 */
export function getImageSlot(slotName) {
  const meta = IMAGE_SLOTS[slotName] ?? {
    rawFilename: `${slotName}.jpg`,
    alt: slotName.replace(/-/g, ' '),
    width: 1280,
    height: 1600,
    sizes: '100vw',
  };

  const entry = manifest?.[slotName];
  if (!entry || !entry.widths?.length) {
    return {
      ready: false,
      slotName,
      rawFilename: meta.rawFilename,
      alt: meta.alt,
      width: meta.width,
      height: meta.height,
      sizes: meta.sizes ?? '100vw',
    };
  }

  const sources = entry.widths
    .map((w) => {
      const key = `../assets/images/${slotName}-${w}.webp`;
      const url = imageModules[key];
      return url ? { width: w, url } : null;
    })
    .filter(Boolean);

  if (sources.length === 0) {
    return {
      ready: false,
      slotName,
      rawFilename: meta.rawFilename,
      alt: meta.alt,
      width: meta.width,
      height: meta.height,
      sizes: meta.sizes ?? '100vw',
    };
  }

  const defaultSrc =
    sources.find((s) => s.width === 1280)?.url ?? sources[sources.length - 1].url;

  return {
    ready: true,
    slotName,
    rawFilename: meta.rawFilename,
    src: defaultSrc,
    srcSet: sources.map((s) => `${s.url} ${s.width}w`).join(', '),
    sizes: meta.sizes ?? '100vw',
    width: entry.width ?? meta.width,
    height: entry.height ?? meta.height,
    placeholder: entry.placeholder,
    alt: meta.alt,
  };
}

/**
 * Data-driven gallery discovery: returns all numbered gallery slots (`project-<slug>-<n>`)
 * present in `images.manifest.json` (sorted numerically), or falls back to `fallbackSlots`.
 * Allows adding `-3`, `-4`, etc. in `src/assets/raw/` and re-running `optimize-images` without code changes.
 */
export function getProjectGallerySlots(slug, fallbackSlots = []) {
  const prefix = `project-${slug}-`;
  const discovered = Object.keys(manifest || {})
    .filter((key) => {
      if (!key.startsWith(prefix)) return false;
      const suffix = key.slice(prefix.length);
      return /^\d+$/.test(suffix);
    })
    .sort((a, b) => Number(a.slice(prefix.length)) - Number(b.slice(prefix.length)));

  return discovered.length > 0 ? discovered : fallbackSlots;
}

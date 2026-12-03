import { getProjectGallerySlots } from './images';

/**
 * Illustrative portfolio projects for Atelier Interiors (fictional studio).
 * Image slots reference entries in `src/data/images.js` and `images.manifest.json`.
 */
const baseProjects = [
  {
    slug: 'the-ivory-residence',
    title: 'The Ivory Residence',
    category: 'Residential',
    location: 'Mumbai',
    year: '2024',
    area: '3,400 sq ft',
    scope: 'Full Interior Architecture & Turnkey',
    overview:
      'A sunlit sea-facing apartment pared back to lime plaster, travertine, and warm oak — designed for unhurried living above the Arabian Sea.',
    coverImage: 'project-the-ivory-residence-cover',
    gallery: [
      'project-the-ivory-residence-1',
      'project-the-ivory-residence-2',
    ],
  },
  {
    slug: 'urban-retreat',
    title: 'Urban Retreat',
    category: 'Residential',
    location: 'Pune',
    year: '2024',
    area: '2,650 sq ft',
    scope: 'Residential Design & Custom Joinery',
    overview:
      'Quiet, tactile living spaces anchored by indoor greenery, hand-finished teak cabinetry, and soft diffused daylight.',
    coverImage: 'project-urban-retreat-cover',
    gallery: [
      'project-urban-retreat-1',
      'project-urban-retreat-2',
    ],
  },
  {
    slug: 'the-modern-workspace',
    title: 'The Modern Workspace',
    category: 'Commercial',
    location: 'Bengaluru',
    year: '2023',
    area: '5,800 sq ft',
    scope: 'Commercial Design & Space Planning',
    overview:
      'A calm architectural studio balanced between acoustic privacy and open collaboration, grounded in honed stone and natural timber.',
    coverImage: 'project-the-modern-workspace-cover',
    gallery: [
      'project-the-modern-workspace-1',
      'project-the-modern-workspace-2',
    ],
  },
  {
    slug: 'serenity-villa',
    title: 'Serenity Villa',
    category: 'Residential',
    location: 'Goa',
    year: '2023',
    area: '4,900 sq ft',
    scope: 'Turnkey Interiors & Styling',
    overview:
      'Breezy courtyard volumes dressed in terracotta, raw linen, and locally quarried stone to blur the boundary between indoors and garden.',
    coverImage: 'project-serenity-villa-cover',
    gallery: [
      'project-serenity-villa-1',
      'project-serenity-villa-2',
    ],
  },
  {
    slug: 'the-linen-loft',
    title: 'The Linen Loft',
    category: 'Residential',
    location: 'Delhi',
    year: '2022',
    area: '2,100 sq ft',
    scope: 'Space Planning & Interior Design',
    overview:
      'An airy duplex softened by sheer drapery, brushed bronze hardware, and sculptural lighting that shifts from crisp morning to warm dusk.',
    coverImage: 'project-the-linen-loft-cover',
    gallery: [
      'project-the-linen-loft-1',
      'project-the-linen-loft-2',
    ],
  },
];

export const projects = baseProjects.map((project) => ({
  ...project,
  gallery: getProjectGallerySlots(project.slug, project.gallery),
}));

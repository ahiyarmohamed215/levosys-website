/**
 * Confirmed Levosys project portfolio (SRS Section 6.1 / FR-07 / FR-08).
 *
 * STRICT CONTENT INTEGRITY RULES:
 * - Only factual summaries supplied by the owner are populated below.
 * - Do NOT invent challenges, features, tech stacks, testimonials, metrics,
 *   screenshots, client logos, or market-ranking claims.
 * - Optional case-study fields set to null / [] are cleanly omitted in production UI.
 * - Confirm client publication permission before public production launch.
 */

export const projectCategories = ['All', 'Website', 'Digital Presence', 'ERP'];

export const projects = [
  {
    slug: 'autonest',
    index: '01',
    name: 'AutoNest',
    type: 'Car-sales website',
    category: 'Website',
    industry: 'Automotive / Car Sales',
    summary: 'Website created for a car-sales business.',
    publicUrl: 'https://autonest.lk',
    publicUrlLabel: 'autonest.lk',
    accent: 'cerulean',
    coverPattern: 'lanes',
    icon: 'Car',
    // Case-study detail fields — populate only with verified, owner-approved facts.
    context: null,
    challenge: null,
    contribution: null,
    solution: null,
    technologies: [],
    images: [],
    verifiedOutcomes: [],
    publicationApprovalPending: true,
    _todo: [
      'Confirm permission to feature AutoNest publicly (name, logo, screenshots).',
      'Verify https://autonest.lk is the intended active public URL.',
      'Supply optional approved context, challenge, work delivered, tech stack, images, and verified outcomes.',
    ],
  },
  {
    slug: 'intense-clothing',
    index: '02',
    name: 'Intense Clothing',
    type: 'Apparel business — wholesale & retail',
    category: 'Website',
    industry: 'Apparel / Wholesale & Retail',
    summary:
      'Website for an apparel company serving wholesale and retail customers.',
    publicUrl: 'https://intenseclothing.lk',
    publicUrlLabel: 'intenseclothing.lk',
    accent: 'indigo',
    coverPattern: 'weave',
    icon: 'Shirt',
    context: null,
    challenge: null,
    contribution: null,
    solution: null,
    technologies: [],
    images: [],
    verifiedOutcomes: [],
    publicationApprovalPending: true,
    _todo: [
      'Confirm permission to feature Intense Clothing publicly (name, logo, screenshots).',
      'Verify https://intenseclothing.lk is the intended active public URL.',
      'Supply optional approved context, challenge, work delivered, tech stack, images, and verified outcomes.',
    ],
  },
  {
    slug: 'booklocate',
    index: '03',
    name: 'BookLocate',
    type: 'Bookshop / retail',
    category: 'Website',
    industry: 'Books & Retail',
    summary: 'Website for a bookshop and retail business.',
    publicUrl: 'https://booklocate.lk',
    publicUrlLabel: 'booklocate.lk',
    accent: 'amber',
    coverPattern: 'folios',
    icon: 'BookOpen',
    context: null,
    challenge: null,
    contribution: null,
    solution: null,
    technologies: [],
    images: [],
    verifiedOutcomes: [],
    publicationApprovalPending: true,
    _todo: [
      'Confirm permission to feature BookLocate publicly (name, logo, screenshots).',
      'Verify https://booklocate.lk is the intended active public URL.',
      'Supply optional approved context, challenge, work delivered, tech stack, images, and verified outcomes.',
    ],
  },
  {
    slug: 'salty-waves-weligama',
    index: '04',
    name: 'Salty Waves Weligama',
    type: 'Surf rentals & surf lessons',
    category: 'Digital Presence',
    industry: 'Hospitality & Surf Services',
    summary:
      'Digital presence for a business offering surf-related rentals and lessons.',
    publicUrl: null, // Not supplied — do not guess.
    publicUrlLabel: null,
    accent: 'cyan',
    coverPattern: 'waves',
    icon: 'Waves',
    context: null,
    challenge: null,
    contribution: null,
    solution: null,
    technologies: [],
    images: [],
    verifiedOutcomes: [],
    publicationApprovalPending: true,
    _todo: [
      'Confirm permission to feature Salty Waves Weligama publicly.',
      'Add public URL only when supplied and verified by the owner.',
      'Supply optional approved context, challenge, work delivered, tech stack, images, and verified outcomes.',
    ],
  },
  {
    slug: 'bajaj-house-weligama',
    index: '05',
    name: 'Bajaj House Weligama',
    type: 'ERP implementation',
    category: 'ERP',
    industry: 'Auto-Parts Import & Distribution',
    summary:
      'ERP developed for an auto-parts importer and distributor based in Weligama, supplying customers across Sri Lanka.',
    publicUrl: null, // Not supplied — do not guess.
    publicUrlLabel: null,
    accent: 'teal',
    coverPattern: 'grid',
    icon: 'Layers',
    context: null,
    challenge: null,
    contribution: null,
    solution: null,
    technologies: [],
    images: [],
    verifiedOutcomes: [],
    publicationApprovalPending: true,
    _todo: [
      'Confirm exact public client name, permission to feature, and approved wording.',
      'IMPORTANT: Do NOT add market-leader or ranking claims without verified evidence and owner approval.',
      'Supply optional approved context, challenge, work delivered, tech stack, sanitised images, and verified outcomes.',
    ],
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) ?? null;
}

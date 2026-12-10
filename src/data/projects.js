/**
 * Confirmed & owner-approved Levosys project portfolio.
 *
 * CONTENT INTEGRITY NOTES:
 * - Public display and supplied URLs approved by the owner.
 * - Challenge and solution notes reflect owner-approved, high-level business needs
 *   without fabricated client metrics, unconfirmed per-project stack guesses,
 *   confidential internals, or market-leader/ranking claims.
 * - Screenshots are withheld publicly and available upon direct enquiry.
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
    accessNote: null,
    accent: 'cerulean',
    coverPattern: 'lanes',
    icon: 'Car',
    context:
      'A car-sales business needing a dedicated, easy-to-browse online storefront where prospective buyers can explore the business with confidence across mobile and desktop devices.',
    challenge:
      'Vehicle buyers commonly search and compare options online before making a call or visiting in person. Relying only on scattered social posts or direct chats makes it harder to present a professional impression, organise enquiries, and build immediate buyer trust.',
    contribution:
      'Designed and built the public website focused on clean visual presentation, straightforward navigation, responsive mobile browsing, and direct paths for customer enquiries.',
    solution:
      'A structured, responsive website giving AutoNest a central, credible online presence tailored to automotive shoppers.',
    technologies: [],
    images: [],
    mediaNote: 'Project screenshots and a closer walkthrough are available upon enquiry.',
    verifiedOutcomes: [],
    publicationApprovalPending: false,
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
    accessNote: null,
    accent: 'indigo',
    coverPattern: 'weave',
    icon: 'Shirt',
    context:
      'An apparel business serving both wholesale trade buyers and individual retail customers.',
    challenge:
      'Clothing brands handling wholesale and retail together often face friction when presentation and enquiries are split across informal messaging threads. Both everyday shoppers and bulk buyers expect a polished, mobile-friendly site they can trust right away.',
    contribution:
      'Created a modern public apparel website structured to represent the brand cleanly and make it straightforward for retail and wholesale customers to get in touch.',
    solution:
      'A dedicated, responsive web presence helping Intense Clothing showcase its business clearly to both wholesale and retail audiences.',
    technologies: [],
    images: [],
    mediaNote: 'Project screenshots and a closer walkthrough are available upon enquiry.',
    verifiedOutcomes: [],
    publicationApprovalPending: false,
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
    accessNote: null,
    accent: 'amber',
    coverPattern: 'folios',
    icon: 'BookOpen',
    context:
      'A bookshop and retail business looking to extend a dependable presence online for everyday readers and customers.',
    challenge:
      'Retail bookshops serve customers with varied requests who frequently check online or enquire from their phones before visiting in person. Without a clear website, everyday discovery and quick enquiries take unnecessary effort.',
    contribution:
      'Designed and developed the public website for BookLocate with legible typography, clean structure, and mobile-first usability.',
    solution:
      'A focused, easy-to-navigate retail website giving customers a trustworthy online starting point to connect with BookLocate.',
    technologies: [],
    images: [],
    mediaNote: 'Project screenshots and a closer walkthrough are available upon enquiry.',
    verifiedOutcomes: [],
    publicationApprovalPending: false,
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
    publicUrl: 'https://saltywavesweligama.com',
    publicUrlLabel: 'saltywavesweligama.com',
    accessNote: null,
    accent: 'cyan',
    coverPattern: 'waves',
    icon: 'Waves',
    context:
      'A Weligama-based surf business offering surf rentals and surf lessons to visiting and local guests.',
    challenge:
      'Travellers looking for surf lessons or board rentals typically browse on mobile phones while comparing local options. Without a clear, approachable website, sharing available services and guiding visitors into direct enquiries creates extra back-and-forth.',
    contribution:
      'Built a welcoming digital presence tailored to surf rentals and lessons, designed for quick browsing and easy contact on the go.',
    solution:
      'A responsive public website presenting Salty Waves Weligama’s rental and lesson offerings in one clear destination.',
    technologies: [],
    images: [],
    mediaNote: 'Project screenshots and a closer walkthrough are available upon enquiry.',
    verifiedOutcomes: [],
    publicationApprovalPending: false,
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
    publicUrl: null,
    publicUrlLabel: null,
    accessNote: 'Private internal ERP (no public URL)',
    accent: 'teal',
    coverPattern: 'grid',
    icon: 'Layers',
    context:
      'An auto-parts importer and distributor based in Weligama, supplying customers across Sri Lanka.',
    challenge:
      'Import and distribution businesses handling varied auto-parts items across wide customer networks often outgrow spreadsheets and disconnected older tools. Scattered records make routine operational coordination, follow-ups, and day-to-day administration slower and more error-prone.',
    contribution:
      'Developed a private ERP implementation scoped around the practical everyday workflow of an auto-parts importer and distributor.',
    solution:
      'A dedicated internal ERP system built for day-to-day business operations. Because it is a private operational system, there is no public website URL.',
    technologies: [],
    images: [],
    mediaNote:
      'To respect client confidentiality, screens are not published publicly—an appropriate overview can be discussed upon enquiry.',
    verifiedOutcomes: [],
    publicationApprovalPending: false,
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) ?? null;
}

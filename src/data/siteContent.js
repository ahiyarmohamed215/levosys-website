/**
 * Core brand identity, messaging, navigation, audience segments, and contact configuration.
 * Keep all factual values verified against owner approvals before production launch.
 */

export const siteContent = {
  brand: {
    name: 'Levosys',
    shortTag: 'Technology Solutions Partner',
    coreMessage:
      'We help businesses grow and operate smarter, faster and better through technology.',
    heroHeadline: 'Practical technology for growing businesses.',
    supportingIntro:
      'Levosys designs and builds digital solutions tailored to real business needs—from professional websites and online storefronts to ERP systems, POS software, mobile apps, desktop software, and custom-built tools.',
    logoAlt: 'Levosys geometric LS monogram logo',
    // TODO: Replace src/assets/brand/levosys-logo.jpg with official transparent SVG/PNG when supplied.
    logoStatus: 'provisional-raster-jpg',
  },

  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Capabilities', path: '/capabilities' },
    { label: 'Projects', path: '/projects' },
    { label: 'Our Team', path: '/team' },
  ],

  primaryCta: {
    label: 'Contact Us',
    path: '/contact',
  },

  targetCustomers: [
    {
      id: 'sme',
      title: 'Small & medium-sized enterprises',
      summary:
        'Growing businesses seeking structured digital systems and reliable software to streamline day-to-day operations.',
      accent: 'cerulean',
    },
    {
      id: 'sole-traders',
      title: 'Sole traders & owner-operated businesses',
      summary:
        'Independent business owners who need practical, fit-for-purpose websites or focused tools without unnecessary complexity.',
      accent: 'cyan',
    },
    {
      id: 'wholesalers',
      title: 'Wholesalers, importers & distributors',
      summary:
        'Distribution and supply businesses looking to bring clarity to sales, inventory workflows, and operational coordination.',
      accent: 'teal',
    },
    {
      id: 'retail',
      title: 'Retail & trading businesses',
      summary:
        'Shop-front and trading operations aiming to simplify point-of-sale billing, customer service, and internal processes.',
      accent: 'amber',
    },
    {
      id: 'online',
      title: 'Online businesses',
      summary:
        'Businesses that need a trustworthy online presence designed to strengthen customer confidence, enquiries, and orders.',
      accent: 'indigo',
    },
  ],

  about: {
    eyebrow: 'About Levosys',
    headline: 'A practical technology partner focused on real business problems.',
    lead: 'We help businesses grow and operate smarter, faster and better through technology.',
    paragraphs: [
      'Levosys creates websites, business management software, and custom digital products tailored to how each client actually works. Rather than treating every business the same or offering only one narrow product, we start by understanding the workflow, bottleneck, or growth goal in front of you.',
      'Whether a sole trader needs a credible online presence or an importer needs structured operational software, our focus stays grounded in clarity, usability, and dependable execution.',
    ],
    principles: [
      {
        index: '01',
        title: 'Problem first, software second',
        description:
          'Every engagement begins with listening to your operational realities and customer needs before recommending a website, application, or system.',
        accent: 'cerulean',
      },
      {
        index: '02',
        title: 'Fit-for-purpose builds',
        description:
          'We scope solutions to match your current business size and goals—practical tools your team and customers can actually use with confidence.',
        accent: 'teal',
      },
      {
        index: '03',
        title: 'Breadth across platforms',
        description:
          'From public websites to ERP, POS, mobile, desktop, and custom software, we align the right medium to each business requirement.',
        accent: 'indigo',
      },
      {
        index: '04',
        title: 'Direct three-person collaboration',
        description:
          'With a focused team of three, clients communicate directly with the people designing, building, and supporting their technology.',
        accent: 'amber',
      },
    ],
    // TODO: Populate mission, vision, and values only after owner provides approved statements.
    // Empty values are omitted automatically from the production About page.
    mission: null,
    vision: null,
    values: [],
  },

  contact: {
    // IMPORTANT (SRS FR-11): Keep exact supplied domain string 'levosys.si'.
    // Do NOT change the extension silently. Flip domainVerified to true only after
    // confirming exact spelling, DNS configuration, and ownership before launch.
    domain: 'levosys.si',
    domainVerified: false,

    phoneDisplay: '+94 78 605 5054',
    phoneHref: 'tel:+94786055054',
    phoneRaw: '+94786055054',

    whatsappDisplay: '+94 78 605 5054',
    whatsappNumberIntl: '+94786055054',
    whatsappHref: 'https://wa.me/94786055054',

    email: 'levosys215@gmail.com',
    emailHref: 'mailto:levosys215@gmail.com',

    // TODO: Add only if owner approves publishing physical address or social media links.
    address: null,
    socialLinks: [],

    // TODO: If an enquiry form is approved later, connect a real form provider/API
    // without placing secret keys in frontend code.
    formEnabled: false,
  },

  ctaBand: {
    eyebrow: 'Start a conversation',
    heading: 'Have a business challenge technology could simplify?',
    description:
      'Tell us what your business needs—whether a professional website, ERP, POS, mobile app, desktop tool, or custom solution. Reach us directly by email, phone, or WhatsApp.',
  },

  seo: {
    siteTitleSuffix: 'Levosys',
    defaultTitle: 'Levosys | Practical Technology Solutions for Growing Businesses',
    defaultDescription:
      'We help businesses grow and operate smarter, faster and better through technology. Websites, ERP, POS, mobile apps, desktop apps, and custom software.',
  },
};

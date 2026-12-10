/**
 * Core brand identity, messaging, navigation, audience segments, storytelling,
 * and contact configuration. Keep factual values aligned with owner approvals.
 */

export const siteContent = {
  brand: {
    name: 'Levosys',
    shortTag: 'Intelligence. Innovation. Digital Growth.',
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
    eyebrow: 'Our Story',
    headline: 'We saw capable businesses held back by manual work and outdated systems.',
    lead: 'Levosys started with a simple observation: too many businesses struggle with everyday operations when clearer, modern, adaptable technology can bridge the gap.',
    storyIntro:
      'We help businesses grow and operate smarter, faster and better through technology.',
    paragraphs: [
      'Across retail counters, distribution warehouses, growing SMEs, and independent businesses, we saw hardworking owners spending valuable energy stitching together manual processes—or battling old, rigid software that everyone had simply accepted as "just the way things work."',
      'Levosys exists to offer a better path: practical, scalable, and changeable digital solutions built to close the gaps in existing tools, remove everyday operational friction, and adapt cleanly as a business grows.',
    ],
    storyChapters: [
      {
        chapter: 'Chapter 01',
        label: 'What We Saw',
        title: 'Strong businesses slowed down by everyday friction.',
        accent: 'amber',
        pullQuote:
          'Hardworking teams were solving today’s business demands using scattered notes, manual handoffs, and disconnected spreadsheets.',
        body: [
          'When we looked closely at how businesses operated day to day, the challenge was rarely a lack of ambition or effort. Owners knew their customers and understood their trade—yet routine work like tracking sales, checking records, coordinating orders, or keeping a trustworthy online presence demanded far too much manual follow-up.',
          'Meanwhile, clear technological ways to organise and speed up those exact workflows already existed. Businesses simply lacked a practical technology partner who would listen first and build around their reality.',
        ],
      },
      {
        chapter: 'Chapter 02',
        label: 'The Legacy Gap',
        title: 'Old, rigid technologies left real gaps behind.',
        accent: 'coral',
        pullQuote:
          'Using outdated software often meant bending your team around the system instead of having the system support your team.',
        body: [
          'Even where businesses had already invested in software, many were still running older, one-size-fits-all systems that felt slow, cluttered, and difficult to adjust. Simple workflow changes turned into painful workarounds.',
          'Those systems left awkward gaps between how staff actually worked and what the software allowed—pushing teams right back to extra spreadsheets, phone calls, and double entry just to finish a normal day.',
        ],
      },
      {
        chapter: 'Chapter 03',
        label: 'Why We Built Levosys',
        title: 'Scalable, adaptable systems built for how business evolves.',
        accent: 'teal',
        pullQuote:
          'Business needs never stand still—so the technology running your business should be built to grow and change with you.',
        body: [
          'We came together at Levosys to close those technology gaps properly. Instead of patching over outdated habits or selling generic one-off templates, we design modern systems that are clean to use, fast to operate, scalable as volume increases, and flexible enough to adjust when requirements change.',
          'Whether a client needs a credible website that inspires customer confidence or a dedicated ERP, POS, mobile, desktop, or custom application, every piece is shaped to serve the people operating it every day.',
        ],
      },
      {
        chapter: 'Chapter 04',
        label: 'How We Solve It',
        title: 'Listening closely, closing the gaps, and keeping things clear.',
        accent: 'cerulean',
        pullQuote:
          'We start inside your real workflow, strip away unnecessary complexity, and build technology your team can actually rely on.',
        body: [
          'Every project starts with a conversation—not a rigid package. We map how your operation runs right now, identify where existing tools or manual steps slow people down, and define a focused, practical solution.',
          'Because we work as a tight three-person team, there is no translation gap between the people hearing your problem and the people designing, building, and refining your solution. The result is straightforward, maintainable software made for faster, calmer daily operations.',
        ],
      },
    ],
    contrastComparison: [
      {
        topic: 'How systems fit your workflow',
        legacy: 'Rigid, outdated tools that force staff into awkward manual workarounds and double entry.',
        levosys: 'Practical, tailored software shaped around how your team and customers actually operate.',
      },
      {
        topic: 'When your business grows or shifts',
        legacy: 'Hard-to-change legacy setups that break down or feel stuck as requirements evolve.',
        levosys: 'Scalable, changeable architecture designed so features and structure can adapt over time.',
      },
      {
        topic: 'Gaps between tools & processes',
        legacy: 'Disconnected records spread across paper, chats, spreadsheets, and ageing software.',
        levosys: 'Cohesive digital workflows—from public websites to ERP, POS, mobile, and desktop apps.',
      },
      {
        topic: 'Everyday speed & usability',
        legacy: 'Cluttered, slow interfaces that take extra effort to learn and slow down daily tasks.',
        levosys: 'Clear, modern, focused interfaces built to keep everyday operations simple and fast.',
      },
    ],
    principles: [
      {
        index: '01',
        title: 'Start with the real bottleneck',
        description:
          'We take time to understand the day-to-day operational struggle and where existing tools leave gaps before recommending software.',
        accent: 'cerulean',
      },
      {
        index: '02',
        title: 'Build to scale and adapt',
        description:
          'Businesses evolve. We design structured, changeable solutions so your technology grows with you instead of locking you in.',
        accent: 'teal',
      },
      {
        index: '03',
        title: 'Replace clutter with speed',
        description:
          'Clean hierarchy and intuitive flows help staff and customers finish tasks smoothly—without fighting outdated interfaces.',
        accent: 'indigo',
      },
      {
        index: '04',
        title: 'Direct three-person partnership',
        description:
          'Clients work directly with the three people planning, designing, engineering, and refining the product from day one.',
        accent: 'amber',
      },
    ],
    mission:
      'To help businesses grow and operate smarter, faster, and better by replacing manual workarounds and rigid, outdated software with clear, practical, and adaptable digital solutions.',
    vision:
      'To be a trusted, long-term technology partner for growing businesses—where every website, operational system, and custom application evolves smoothly alongside the people who use it.',
    values: [
      'Business-first thinking — understand the real workflow before choosing the technology.',
      'Practical simplicity — build clean, dependable tools that teams can operate comfortably every day.',
      'Built to adapt — design modular, scalable systems that adjust cleanly as needs grow.',
      'Direct, honest partnership — work straight with our three-person team, with clear scope and no empty promises.',
    ],
  },

  contact: {
    // Confirmed live domain for SEO (canonical, og:url, sitemap) — hidden from visible UI text
    domain: 'levosys.si',
    domainVerified: true,
    showDomainInUi: false,

    phoneDisplay: '+94 78 605 5054',
    phoneHref: 'tel:+94786055054',
    phoneRaw: '+94786055054',

    whatsappDisplay: '+94 78 605 5054',
    whatsappNumberIntl: '+94786055054',
    whatsappHref: 'https://wa.me/94786055054',

    email: 'levosys215@gmail.com',
    emailHref: 'mailto:levosys215@gmail.com',

    address: '47/10, Borala Road, Weligama, Sri Lanka',
    businessHours: [
      { days: 'Mon – Thu & Sat', hours: '9:00 AM – 11:00 PM' },
      { days: 'Friday', hours: '9:00 AM – 11:00 AM & 2:00 PM – 11:00 PM' },
      { days: 'Sunday', hours: 'Closed' },
    ],
    socialLinks: [
      {
        id: 'tiktok',
        label: 'TikTok',
        href: 'https://www.tiktok.com/@levosys.si?_r=1&_t=ZS-9C2EASKc804',
      },
      {
        id: 'facebook',
        label: 'Facebook',
        href: 'https://www.facebook.com/share/1A6Saqq4T3/?mibextid=wwXIfr',
      },
      {
        id: 'instagram',
        label: 'Instagram',
        href: 'https://www.instagram.com/levosys?cnvx=MTg0ZjQxa2d1NDQ1aQ==',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/company/levosyss/',
      },
    ],

    // WhatsApp pre-filled enquiry builder (opens wa.me directly; no hidden backend)
    whatsappFormEnabled: true,

    enquiryOptions: {
      businessTypes: [
        'Small or medium-sized enterprise (SME)',
        'Sole trader / owner-operated business',
        'Wholesale, import or distribution',
        'Retail or trading business',
        'Online business',
        'Other business type',
      ],
      serviceChoices: [
        'Website / Online Presence',
        'ERP System',
        'POS System',
        'Mobile Application',
        'Desktop Application',
        'Custom Software / Other',
      ],
      currentStages: [
        'Starting something new',
        'Upgrading or replacing old software',
        'Fixing gaps in current operations',
        'Exploring options — need advice',
      ],
    },
  },

  ctaBand: {
    eyebrow: 'Start a conversation',
    heading: 'Have a business challenge technology could simplify?',
    description:
      'Tell us what your business needs—whether a professional website, ERP, POS, mobile app, desktop tool, or custom solution. Reach us directly by WhatsApp, phone, or email.',
  },

  seo: {
    siteTitleSuffix: 'Levosys',
    defaultTitle: 'Levosys | Intelligence. Innovation. Digital Growth.',
    defaultDescription:
      'We help businesses grow and operate smarter, faster and better through technology. Websites, ERP, POS, mobile apps, desktop apps, and custom software.',
  },
};

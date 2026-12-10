/**
 * Capabilities & delivery approach data.
 * IMPORTANT: Do NOT invent unconfirmed technologies, cloud certifications,
 * third-party integrations, or partner badges. Populate confirmedTechnologies
 * only after Levosys reviews and approves each item.
 */

export const capabilitiesData = {
  eyebrow: 'Capabilities',
  headline: 'Understanding your business first, then building the right digital solution.',
  lead: 'Our strength lies in translating practical operational challenges into clear, dependable websites, business systems, and custom software.',

  deliveryApproach: [
    {
      step: '01',
      title: 'Requirements & Business Understanding',
      description:
        'We listen closely to understand how your business operates today, where friction occurs, and what a useful solution needs to accomplish for owners, staff, and customers.',
      accent: 'cerulean',
    },
    {
      step: '02',
      title: 'Solution Scoping & Structure',
      description:
        'We define a practical scope—identifying whether a website, ERP, POS, mobile app, desktop tool, or custom application best fits the problem.',
      accent: 'cyan',
    },
    {
      step: '03',
      title: 'Design & Engineering',
      description:
        'We focus on clear user journeys, thoughtful visual hierarchy, responsive layouts, and reliable implementation built around real everyday use.',
      accent: 'teal',
    },
    {
      step: '04',
      title: 'Review, Rollout & Refinement',
      description:
        'Before launch, we check usability and core flows closely with your team so the delivered solution works smoothly in day-to-day operations.',
      accent: 'indigo',
    },
  ],

  solutionDomains: [
    {
      id: 'customer-facing',
      title: 'Customer-Facing Presence',
      description:
        'Public websites and digital touchpoints designed to present your business clearly, strengthen customer confidence, and support enquiries or orders.',
      accent: 'cerulean',
    },
    {
      id: 'operations-management',
      title: 'Operational & Business Systems',
      description:
        'ERP and internal workflow tools designed around distribution, wholesale, trading, and everyday business administration.',
      accent: 'teal',
    },
    {
      id: 'sales-point',
      title: 'Sales & Counter Workflows',
      description:
        'Point-of-sale solutions tailored to keep retail and trading transactions organised and straightforward.',
      accent: 'amber',
    },
    {
      id: 'multi-platform',
      title: 'Web, Mobile & Desktop Applications',
      description:
        'Matching each requirement to the right platform—browser-based web software, mobile apps, desktop tools, or custom combinations.',
      accent: 'indigo',
    },
  ],

  /**
   * Owner-confirmed technologies, platforms, and integrations used by Levosys.
   */
  technologySlots: [
    {
      id: 'web-platforms',
      category: 'Web & Frontend Technologies',
      accent: 'cerulean',
      description: 'Modern, responsive interfaces and websites tailored for mobile and desktop.',
      items: [
        'React',
        'Next.js',
        'Vue',
        'JavaScript',
        'TypeScript',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'Vite',
        'Three.js',
        'WordPress',
      ],
    },
    {
      id: 'backend-data',
      category: 'Backend, Databases & Business Systems',
      accent: 'teal',
      description: 'Dependable server architectures and databases powering websites, ERPs, and POS tools.',
      items: [
        'Node.js',
        'Express',
        'PHP',
        'Laravel',
        'Python',
        'Django',
        'FastAPI',
        'Java',
        'Spring Boot',
        'C# / .NET',
        'MySQL',
        'PostgreSQL',
        'MongoDB',
        'Firebase',
        'Supabase',
        'SQLite',
      ],
    },
    {
      id: 'mobile-desktop',
      category: 'Mobile & Desktop Platforms',
      accent: 'indigo',
      description: 'Cross-platform and native applications built for smartphones, counters, and workstations.',
      items: [
        'Flutter',
        'React Native',
        'Android',
        'iOS',
        'Electron',
        'C# / .NET Desktop',
        'JavaFX',
      ],
    },
    {
      id: 'hosting-delivery',
      category: 'Deployment, Hosting & Integrations',
      accent: 'amber',
      description: 'Hosting environments, APIs, payment gateways, and retail hardware connections.',
      items: [
        'Vercel',
        'Cloudflare',
        'AWS',
        'Google Cloud',
        'DigitalOcean',
        'VPS / cPanel',
        'Docker',
        'Git & GitHub',
        'REST APIs',
        'PayHere',
        'Stripe',
        'WhatsApp & SMS APIs',
        'POS Thermal Printers',
        'Barcode Scanners',
      ],
    },
  ],
};

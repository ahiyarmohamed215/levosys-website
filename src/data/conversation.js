/**
 * Conversational prompts that make the website speak directly to visitors
 * and route them to the most relevant service, project, or pre-filled WhatsApp chat.
 */

export const rotatingQuestions = [
  'Still tracking daily orders across scattered spreadsheets?',
  'Using old, rigid software that slows your team down?',
  'Need a website customers trust at first glance?',
  'Ready for a smoother, faster POS at your counter?',
  'Have a unique business workflow off-the-shelf tools miss?',
];

export const conversationOptions = [
  {
    id: 'need-website',
    prompt: 'I need a trustworthy website',
    replyHeading: 'Let’s make your first impression count online.',
    replyBody:
      'A clear, fast, modern website helps customers discover your products or services, trust your business, and contact or enquire effortlessly on phone and desktop.',
    servicePath: '/services#websites',
    serviceLabel: 'Explore Website Development',
    relatedProject: { name: 'AutoNest', slug: 'autonest', type: 'Car-sales website' },
    whatsappText:
      'Hello Levosys! I am looking to build or upgrade a professional website for my business.',
    accent: 'cerulean',
  },
  {
    id: 'manual-ops',
    prompt: 'Manual work is slowing us down',
    replyHeading: 'You shouldn’t have to chase records across paper and chats.',
    replyBody:
      'We design structured ERP and operational management systems shaped around how wholesale, import, distribution, and growing SME teams actually operate every day.',
    servicePath: '/services#erp',
    serviceLabel: 'Explore ERP Systems',
    relatedProject: {
      name: 'Bajaj House Weligama',
      slug: 'bajaj-house-weligama',
      type: 'ERP implementation',
    },
    whatsappText:
      'Hello Levosys! We want to streamline manual operations and explore an ERP or business system.',
    accent: 'teal',
  },
  {
    id: 'old-software',
    prompt: 'Our old software feels rigid',
    replyHeading: 'Your software should adapt to you—not the other way around.',
    replyBody:
      'Many teams settle for ageing, hard-to-change systems filled with workflow gaps. We replace clunky workarounds with scalable, changeable modern software tailored to your process.',
    servicePath: '/about',
    serviceLabel: 'Read how we close tech gaps',
    relatedProject: {
      name: 'Intense Clothing',
      slug: 'intense-clothing',
      type: 'Wholesale & retail website',
    },
    whatsappText:
      'Hello Levosys! We are using older tools with workflow gaps and want a modern, adaptable upgrade.',
    accent: 'indigo',
  },
  {
    id: 'pos-counter',
    prompt: 'I need a smoother POS system',
    replyHeading: 'Keep counter billing quick, calm, and organised.',
    replyBody:
      'Our point-of-sale solutions support day-to-day checkout and retail or trading counter workflows—helping staff serve faster and giving owners clearer everyday records.',
    servicePath: '/services#pos',
    serviceLabel: 'Explore POS Systems',
    relatedProject: { name: 'BookLocate', slug: 'booklocate', type: 'Bookshop / retail' },
    whatsappText:
      'Hello Levosys! I would like to discuss a Point-of-Sale (POS) system for our shop/counter.',
    accent: 'amber',
  },
  {
    id: 'mobile-desktop',
    prompt: 'I want a mobile or desktop app',
    replyHeading: 'Put the right tool on the device your users actually hold.',
    replyBody:
      'Whether your customers and field staff need a focused mobile app or your office workstations need responsive desktop software, we match the platform to the task.',
    servicePath: '/services#mobile-apps',
    serviceLabel: 'Explore Mobile & Desktop Apps',
    relatedProject: {
      name: 'Salty Waves Weligama',
      slug: 'salty-waves-weligama',
      type: 'Digital presence',
    },
    whatsappText:
      'Hello Levosys! I am interested in a mobile or desktop application for my business.',
    accent: 'cyan',
  },
  {
    id: 'custom-idea',
    prompt: 'I have a custom business problem',
    replyHeading: 'Tell us the bottleneck—we’ll help shape the right solution.',
    replyBody:
      'You don’t need a technical spec before reaching out. Share how things work today and what you want to improve, and our three-person team will map out practical options with you.',
    servicePath: '/services#custom-software',
    serviceLabel: 'Explore Custom Software',
    relatedProject: null,
    whatsappText:
      'Hello Levosys! I have a custom business challenge and would like advice on the best technology solution.',
    accent: 'coral',
  },
];

export const routeGreetings = {
  '/': {
    eyebrow: 'Hi there',
    message: 'Looking to modernise a website, workflow, or ageing system?',
    ctaLabel: 'Tell us what you need',
  },
  '/about': {
    eyebrow: 'Our story',
    message: 'Recognise any of these operational struggles in your own business?',
    ctaLabel: 'Let’s talk it through',
  },
  '/services': {
    eyebrow: 'Need help choosing?',
    message: 'Not sure which service fits best? Send a quick 30-second brief.',
    ctaLabel: 'Ask our team',
  },
  '/capabilities': {
    eyebrow: 'Have a question?',
    message: 'Curious how we’d approach your exact process or platform?',
    ctaLabel: 'Start a quick chat',
  },
  '/projects': {
    eyebrow: 'Like what you see?',
    message: 'Imagine a clean solution shaped around your own business.',
    ctaLabel: 'Discuss your project',
  },
  '/team': {
    eyebrow: 'Direct access',
    message: 'Message us directly—you’ll speak straight with our team of three.',
    ctaLabel: 'Message the team',
  },
  '/faq': {
    eyebrow: 'Still unsure?',
    message: 'Have a question not listed here? Ask us straight on WhatsApp.',
    ctaLabel: 'Ask your question',
  },
  '/privacy': {
    eyebrow: 'Privacy first',
    message: 'Questions about how we handle your enquiry details? Reach out anytime.',
    ctaLabel: 'Contact Levosys',
  },
  '/terms': {
    eyebrow: 'Clear terms',
    message: 'Every client project comes with a plain, written agreement upfront.',
    ctaLabel: 'Discuss your project',
  },
};

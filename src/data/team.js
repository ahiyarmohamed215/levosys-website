/**
 * Levosys three-person team structure (SRS Section 6.3 / FR-09).
 *
 * Confirmed headcount: exactly 3 people.
 * Intentionally presented WITHOUT personal names or portrait photos per owner direction.
 * No fictional names, credentials, years of experience, or stock portraits are used.
 * If individual profiles are ever approved in the future, populate `name`, `role`, `bio`,
 * and `photo`, then set `isPublished: true`.
 */

export const teamOverview = {
  headcount: 3,
  eyebrow: 'Our Team',
  headline: 'Three minds. One unified team.',
  lead: 'Levosys is intentionally built as a focused team of three—combining business clarity, modern engineering, and hands-on delivery without agency layers.',
  privacyNote:
    'We choose to present ourselves through the work we do together rather than personal photos or profiles. When you reach out, you speak straight to the three people building your solution.',
  collectiveTraits: [
    {
      index: '01',
      title: 'Zero handoff gap',
      description:
        'The same people who listen to your operational struggles are the ones designing, building, and refining your system.',
      accent: 'cerulean',
    },
    {
      index: '02',
      title: 'Faster decisions & iteration',
      description:
        'Without layers of account managers, feedback moves straight into clear improvements and practical next steps.',
      accent: 'teal',
    },
    {
      index: '03',
      title: 'Shared ownership',
      description:
        'Every project receives aligned attention across strategy, usability, architecture, and everyday reliability.',
      accent: 'indigo',
    },
  ],
};

export const teamMembers = [
  {
    id: 'team-member-1',
    slotNumber: '01',
    isPublished: false,
    // Shared collective pillar presented cleanly without personal names or photos
    pillarTag: 'Member 01 · 1 of 3',
    focusTitle: 'Strategy & Business Discovery',
    focusStatement:
      'Turning messy everyday business friction into clear, structured software requirements.',
    contributions: [
      'Understanding real operational workflows',
      'Identifying gaps in manual or legacy systems',
      'Defining practical, right-sized project scope',
    ],
    icon: 'Compass',
    pattern: 'arcs',
    accent: 'cerulean',
    // Future optional fields if owner later approves publishing individual identities
    name: null,
    role: null,
    bio: null,
    photo: null,
    photoAlt: null,
    profileUrl: null,
  },
  {
    id: 'team-member-2',
    slotNumber: '02',
    isPublished: false,
    pillarTag: 'Member 02 · 1 of 3',
    focusTitle: 'Architecture & Engineering',
    focusStatement:
      'Building scalable, adaptable systems designed to evolve as your business grows.',
    contributions: [
      'Websites, ERP, POS, mobile & desktop builds',
      'Clean, changeable system structure',
      'Closing technical gaps between workflows',
    ],
    icon: 'Layers',
    pattern: 'grid',
    accent: 'teal',
    name: null,
    role: null,
    bio: null,
    photo: null,
    photoAlt: null,
    profileUrl: null,
  },
  {
    id: 'team-member-3',
    slotNumber: '03',
    isPublished: false,
    pillarTag: 'Member 03 · 1 of 3',
    focusTitle: 'Experience & Delivery',
    focusStatement:
      'Crafting modern, approachable interfaces that teams and customers enjoy using every day.',
    contributions: [
      'Clarity-first visual & interaction design',
      'Responsive testing across phones & desktops',
      'Smooth rollout & direct client collaboration',
    ],
    icon: 'Sparkles',
    pattern: 'slash',
    accent: 'indigo',
    name: null,
    role: null,
    bio: null,
    photo: null,
    photoAlt: null,
    profileUrl: null,
  },
];

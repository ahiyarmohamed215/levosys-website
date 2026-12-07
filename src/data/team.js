/**
 * Levosys team profile slots (SRS Section 6.3 / FR-09).
 *
 * Confirmed headcount: exactly 3 people.
 * STRICT RULE: Do NOT invent names, job titles, biographies, years of experience,
 * qualifications, or portrait photos. Replace each slot only when approved details
 * are supplied by the team members, then set `isPublished: true`.
 */

export const teamMembers = [
  {
    id: 'team-member-1',
    slotNumber: '01',
    isPublished: false,
    name: null,
    role: null,
    bio: null,
    photo: null,
    photoAlt: null,
    profileUrl: null,
    accent: 'cerulean',
    _todo: 'Add approved name, job title/role, short biography, portrait, and optional link.',
  },
  {
    id: 'team-member-2',
    slotNumber: '02',
    isPublished: false,
    name: null,
    role: null,
    bio: null,
    photo: null,
    photoAlt: null,
    profileUrl: null,
    accent: 'teal',
    _todo: 'Add approved name, job title/role, short biography, portrait, and optional link.',
  },
  {
    id: 'team-member-3',
    slotNumber: '03',
    isPublished: false,
    name: null,
    role: null,
    bio: null,
    photo: null,
    photoAlt: null,
    profileUrl: null,
    accent: 'indigo',
    _todo: 'Add approved name, job title/role, short biography, portrait, and optional link.',
  },
];

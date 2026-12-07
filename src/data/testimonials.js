/**
 * Client testimonials & verified feedback module.
 *
 * STRICT INTEGRITY RULE:
 * Never publish fabricated reviews, fake customer names, or invented star ratings.
 * Add only genuine, permission-approved quotes from real Levosys clients below
 * and set `isVerified: true` to display them in the Home page card grid.
 *
 * Example verified entry shape:
 * {
 *   id: 'client-1',
 *   isVerified: true,
 *   quote: 'Exact approved quote from the client.',
 *   authorName: 'Approved client name',
 *   authorRole: 'Role / Business owner',
 *   businessName: 'Approved business name',
 *   projectType: 'Website / ERP / POS',
 *   rating: 5, // optional integer 1-5 only if client gave a real score
 *   accent: 'cerulean',
 * }
 */

export const verifiedTestimonials = [];

/**
 * Core real-world questions business owners actually ask Levosys before starting—
 * shown in a clear 2×2 card grid until approved client testimonials are populated.
 */
export const clientPromises = [
  {
    id: 'promise-1',
    index: '01',
    tag: 'Real problem fit',
    question:
      '“Will you really solve the problem in my business the way we need it?”',
    answer:
      'We start inside your real workflow before writing a line of code—not by pushing a generic template. Every requirement is mapped and confirmed with you so the final solution matches how your business truly operates.',
    accent: 'cerulean',
    faqId: 'solve-exact-problem',
  },
  {
    id: 'promise-2',
    index: '02',
    tag: 'Built to hold up',
    question:
      '“Will the solved problem get issues again after using it for a few days?”',
    answer:
      'We build clean, structured systems tested against realistic day-to-day scenarios instead of quick fragile patches. If an unexpected edge case ever appears after rollout, we fix the root cause properly.',
    accent: 'teal',
    faqId: 'issues-after-few-days',
  },
  {
    id: 'promise-3',
    index: '03',
    tag: 'Fast direct response',
    question:
      '“If there is an issue or a change is needed, how fast will you respond and fix it?”',
    answer:
      'No corporate ticket queues. You message or call our three-person team directly on WhatsApp or phone—urgent issues are prioritised promptly, and clear support terms are agreed in writing per project.',
    accent: 'indigo',
    faqId: 'response-and-fix-speed',
  },
  {
    id: 'promise-4',
    index: '04',
    tag: 'Scalable & changeable',
    question: '“What if our business grows or our process changes?”',
    answer:
      'Your software should never lock you into yesterday’s workflow. We design adaptable, modular solutions ready to adjust, expand, and add new features as your business grows.',
    accent: 'amber',
    faqId: 'business-grows-changes',
  },
];

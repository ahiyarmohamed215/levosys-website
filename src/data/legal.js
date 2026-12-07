/**
 * Plain-English Privacy Policy and Terms & Conditions aligned accurately with
 * how the Levosys public v1 static website actually operates.
 *
 * NOTE: Review and confirm legal entity details, governing law, and final wording
 * (with qualified legal counsel if needed) before final production launch.
 * See CONTENT-CHECKLIST.md.
 */

export const legalMeta = {
  lastUpdated: '7 December 2026',
  isDraftNoticeVisible: true,
  draftNotice:
    'Plain-English policy aligned with the current static Levosys website. Formal entity registration details should be reviewed and confirmed by Levosys before relying on it as legal counsel.',
  // TODO: Update once formal legal entity name / city are confirmed by Levosys.
  entityName: 'Levosys',
  jurisdictionNote: 'applicable laws in Sri Lanka',
};

export const privacyPolicy = {
  eyebrow: 'Legal · Privacy',
  title: 'Privacy Policy',
  lead: 'How Levosys handles information when you browse this website or contact our team directly.',
  highlights: [
    {
      label: 'Tracking cookies',
      value: 'None used in v1',
      detail: 'No advertising pixels or analytics cookies are set by this website.',
      accent: 'teal',
    },
    {
      label: 'Form storage',
      value: 'Browser only',
      detail: 'Our WhatsApp brief formats text inside your browser—nothing is saved to a server database.',
      accent: 'cerulean',
    },
    {
      label: 'Direct control',
      value: 'You tap Send',
      detail: 'You review and choose what to send via WhatsApp, email, or phone.',
      accent: 'indigo',
    },
  ],
  sections: [
    {
      id: 'overview',
      number: '01',
      heading: 'Overview',
      paragraphs: [
        'Levosys (“we”, “our”, “us”) respects your privacy. This website is a public informational showcase introducing our services, capabilities, team approach, and selected project examples. It does not offer user accounts, logins, or online payment checkout.',
      ],
    },
    {
      id: 'information-you-share',
      number: '02',
      heading: 'Information You Choose to Share',
      paragraphs: [
        'This website does not automatically submit or store your personal details in a backend database. When you fill in the quick enquiry questions on our Contact page and click “Send via WhatsApp”, your browser formats your answers into a message and opens WhatsApp directly so you can review and send it yourself.',
        'If you contact us directly via WhatsApp (+94 78 605 5054), telephone (+94 78 605 5054), or email (levosys215@gmail.com), we receive only the information you voluntarily provide—such as your name, business name, phone number, email address, and project details.',
      ],
    },
    {
      id: 'how-we-use',
      number: '03',
      heading: 'How We Use Your Information',
      paragraphs: [
        'We use enquiry details solely to respond to your questions, understand your business requirements, prepare requested project proposals or estimates, and communicate about active or potential engagements.',
        'We do not sell, rent, or trade your contact details to third parties for marketing purposes.',
      ],
    },
    {
      id: 'cookies-and-storage',
      number: '04',
      heading: 'Cookies & Browser Storage',
      paragraphs: [
        'This version of the website does not use third-party advertising trackers or analytics cookies. It uses lightweight browser sessionStorage strictly for local interface preferences: remembering if you dismissed the floating greeting pill and ensuring the opening logo splash plays only once per browsing session. Closing your browser tab clears those preferences.',
        'If analytics or additional services are added in the future, this Privacy Policy will be updated before or at the time those changes go live.',
      ],
    },
    {
      id: 'third-party-services',
      number: '05',
      heading: 'Third-Party Services & External Links',
      paragraphs: [
        'Typography on this site is loaded via Google Fonts, which means your browser requests font files from Google servers subject to standard web request handling (such as your IP address and browser headers).',
        'When you click to open WhatsApp, send an email, place a phone call, or visit an external project website listed in our portfolio, you leave this site and interact with those external platforms under their own privacy policies and terms. We are not responsible for the privacy practices of external websites.',
      ],
    },
    {
      id: 'hosting-logs',
      number: '06',
      heading: 'Standard Hosting & Security Logs',
      paragraphs: [
        'Like most websites, the static hosting provider serving this site may maintain standard automated server logs (such as IP address, request timestamp, requested path, and browser user-agent) to protect reliability and security.',
      ],
    },
    {
      id: 'retention-and-rights',
      number: '07',
      heading: 'Data Retention & Your Choices',
      paragraphs: [
        'Direct messages and emails you send to us are retained only for as long as reasonably necessary to follow up on your enquiry, deliver agreed services, or satisfy applicable legal and business record requirements.',
        'You may contact us at any time to request access to, correction of, or deletion of enquiry correspondence you shared directly with Levosys.',
      ],
    },
    {
      id: 'updates-and-contact',
      number: '08',
      heading: 'Changes & Privacy Contact',
      paragraphs: [
        'We may update this Privacy Policy as our website or services evolve. The “Last updated” date at the top of this page reflects the latest revision.',
        'For any privacy-related questions or requests, please email levosys215@gmail.com or reach us at +94 78 605 5054.',
      ],
    },
  ],
};

export const termsAndConditions = {
  eyebrow: 'Legal · Terms',
  title: 'Terms & Conditions',
  lead: 'Clear terms governing your use of the Levosys public website and how separate client project agreements work.',
  highlights: [
    {
      label: 'Website purpose',
      value: 'Informational',
      detail: 'Content introduces Levosys services and factual project summaries.',
      accent: 'cerulean',
    },
    {
      label: 'Client projects',
      value: 'Written agreement',
      detail: 'Scope, pricing, timelines, and support are confirmed separately per project.',
      accent: 'teal',
    },
    {
      label: 'External links',
      value: 'Third-party sites',
      detail: 'Linked client websites are operated independently by their owners.',
      accent: 'amber',
    },
  ],
  sections: [
    {
      id: 'acceptance',
      number: '01',
      heading: 'Acceptance of These Terms',
      paragraphs: [
        'By accessing or using this Levosys website, you agree to these Terms & Conditions. If you do not agree with any part of these terms, please refrain from using the site.',
      ],
    },
    {
      id: 'informational-content',
      number: '02',
      heading: 'General Information Only',
      paragraphs: [
        'All copy, service descriptions, capability notes, and project overviews on this website are provided for general informational purposes. Nothing on this site constitutes a binding offer, guaranteed business outcome, guaranteed revenue result, or formal SLA commitment.',
      ],
    },
    {
      id: 'project-engagements',
      number: '03',
      heading: 'Client Projects, Pricing & Support',
      paragraphs: [
        'Any software development, website build, ERP implementation, POS deployment, mobile or desktop application, custom work, or ongoing maintenance service provided by Levosys is governed by a separate written proposal, quote, or client agreement.',
        'That separate agreement defines exact deliverables, timelines, payment milestones, revision limits, handover ownership, confidentiality, and post-launch support terms for the specific project.',
      ],
    },
    {
      id: 'intellectual-property',
      number: '04',
      heading: 'Intellectual Property',
      paragraphs: [
        'Unless stated otherwise, the Levosys brand name, logo mark, website design, written copy, custom graphics, and frontend source code are owned by or licensed to Levosys. You may view and share links to this website for legitimate enquiry purposes, but you may not copy, resell, or redistribute our brand assets or website code as your own without prior written permission.',
        'Client names, project references, and third-party technology names or trademarks remain the property of their respective owners.',
      ],
    },
    {
      id: 'external-websites',
      number: '05',
      heading: 'Portfolio References & External Links',
      paragraphs: [
        'This site includes factual references and, where supplied, links to external websites (such as autonest.lk, intenseclothing.lk, and booklocate.lk). External sites are managed and updated independently by their respective owners after delivery.',
        'Listing an external URL is for reference only and does not imply ongoing control, endorsement of later third-party changes, or an independent security audit.',
      ],
    },
    {
      id: 'acceptable-use',
      number: '06',
      heading: 'Acceptable Use',
      paragraphs: [
        'You agree not to misuse this website, attempt to disrupt its availability, scrape it abusively, impersonate Levosys, or send spam, malicious content, or unlawful enquiries through our listed WhatsApp, telephone, or email channels.',
      ],
    },
    {
      id: 'availability-liability',
      number: '07',
      heading: 'Availability & Limitation of Liability',
      paragraphs: [
        'We aim to keep this website accurate, responsive, and available, but it is provided on an “as is” and “as available” basis without warranties of uninterrupted operation. To the fullest extent permitted by law, Levosys is not liable for indirect or incidental losses arising from your use of, or inability to access, this public website or any linked third-party website.',
      ],
    },
    {
      id: 'governing-law-changes',
      number: '08',
      heading: 'Updates & Governing Law',
      paragraphs: [
        'We may update these Terms & Conditions periodically by posting a revised version with an updated date. Continued use of the site after changes are posted indicates acceptance of the updated terms.',
        `These terms are intended to be interpreted in accordance with ${legalMeta.jurisdictionNote}, unless otherwise agreed in a separate written contract.`,
        'Questions about these terms may be directed to levosys215@gmail.com or +94 78 605 5054.',
      ],
    },
  ],
};

/**
 * Confirmed Levosys service categories (SRS Section 2.2 / FR-04 / FR-05).
 * Framing explains the business problem each service helps solve without
 * making unverified claims about percentages, sales increases, or cost savings.
 */

export const services = [
  {
    id: 'websites',
    index: '01',
    title: 'Website Development & Online Presence',
    shortTitle: 'Websites & Online Presence',
    icon: 'Globe',
    accent: 'cerulean',
    shortSummary:
      'Professional business websites that help customers discover your brand, build trust, and send enquiries or orders.',
    problemSolved:
      'Businesses relying solely on word-of-mouth or informal social posts often struggle to look credible to new customers searching online.',
    description:
      'We design and build clear, responsive websites structured around what your visitors actually need—presenting your products or services professionally and making it straightforward for customers to reach out or place enquiries.',
    idealFor: ['SMEs', 'Sole traders', 'Retailers', 'Online businesses'],
  },
  {
    id: 'erp',
    index: '02',
    title: 'ERP Systems',
    shortTitle: 'ERP Systems',
    icon: 'Layers',
    accent: 'teal',
    shortSummary:
      'Business management software structured around the day-to-day operational workflows and requirements of your company.',
    problemSolved:
      'Scattered spreadsheets, manual paperwork, and disconnected records slow teams down and make it harder for business owners to see what is happening across operations.',
    description:
      'We develop ERP implementations scoped to match your actual business workflows—helping unify core operational records so teams work from consistent, organised information.',
    idealFor: ['Wholesalers', 'Importers & distributors', 'Growing SMEs'],
  },
  {
    id: 'pos',
    index: '03',
    title: 'Point-of-Sale (POS) Systems',
    shortTitle: 'POS Systems',
    icon: 'ScanBarcode',
    accent: 'amber',
    shortSummary:
      'Point-of-sale solutions supporting checkout, counter workflows, and day-to-day sales operations.',
    problemSolved:
      'Manual billing and handwritten sales logs create slow queues, avoidable mistakes, and extra reconciliation work at the end of each trading day.',
    description:
      'We provide practical POS software built to support reliable everyday selling—keeping front-counter operations straightforward for staff and records clearer for owners.',
    idealFor: ['Retail shops', 'Trading businesses', 'Wholesale counters'],
  },
  {
    id: 'mobile-apps',
    index: '04',
    title: 'Mobile Applications',
    shortTitle: 'Mobile Applications',
    icon: 'Smartphone',
    accent: 'indigo',
    shortSummary:
      'Purpose-built mobile applications created to address specific customer-facing or internal business needs.',
    problemSolved:
      'Some customer journeys and field workflows happen away from a desk, where desktop-only software or cluttered browser screens create friction.',
    description:
      'We design and develop mobile applications focused on practical everyday use—giving your customers or team convenient access right from their mobile devices.',
    idealFor: ['Service businesses', 'Online businesses', 'Field & delivery teams'],
  },
  {
    id: 'desktop-apps',
    index: '05',
    title: 'Desktop Applications',
    shortTitle: 'Desktop Applications',
    icon: 'Monitor',
    accent: 'cyan',
    shortSummary:
      'Dedicated desktop software engineered for focused office, back-office, and operational business processes.',
    problemSolved:
      'Repetitive office tasks and data-heavy workstation workflows often benefit from dedicated desktop tools tailored to how staff operate on-site.',
    description:
      'We build desktop applications shaped around your internal business requirements—prioritising responsiveness, straightforward interfaces, and reliability during daily work.',
    idealFor: ['Offices & back-office teams', 'Distributors', 'Retail management'],
  },
  {
    id: 'custom-software',
    index: '06',
    title: 'Custom Software & Technology Solutions',
    shortTitle: 'Custom Software',
    icon: 'Code2',
    accent: 'coral',
    shortSummary:
      'Bespoke software and technology solutions scoped directly around your unique business requirements.',
    problemSolved:
      'Off-the-shelf tools sometimes force businesses to bend their operations around rigid software—or pay for complexity they never use.',
    description:
      'When standard software does not fit your workflow, we analyse the specific business problem with you and build a custom digital solution tailored to your exact priorities.',
    idealFor: ['Any business with a specific workflow challenge'],
  },
];

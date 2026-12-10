/**
 * Items shown in the slim (~1 cm) home-page technology & capability marquee.
 * Synchronised with the owner-confirmed stack in src/data/capabilities.js plus
 * the six core Levosys solution categories.
 */

export const marqueeItems = [
  // Web & Frontend
  { id: 'react', label: 'React', kind: 'tech', group: 'web' },
  { id: 'nextjs', label: 'Next.js', kind: 'tech', group: 'web' },
  { id: 'vue', label: 'Vue', kind: 'tech', group: 'web' },
  { id: 'javascript', label: 'JavaScript', kind: 'tech', group: 'web' },
  { id: 'typescript', label: 'TypeScript', kind: 'tech', group: 'web' },
  { id: 'html5', label: 'HTML5', kind: 'tech', group: 'web' },
  { id: 'css3', label: 'CSS3', kind: 'tech', group: 'web' },
  { id: 'tailwind', label: 'Tailwind CSS', kind: 'tech', group: 'web' },
  { id: 'vite', label: 'Vite', kind: 'tech', group: 'web' },
  { id: 'threejs', label: 'Three.js', kind: 'tech', group: 'web' },
  { id: 'wordpress', label: 'WordPress', kind: 'tech', group: 'web' },

  // Backend & Databases
  { id: 'nodejs', label: 'Node.js', kind: 'tech', group: 'backend' },
  { id: 'express', label: 'Express', kind: 'tech', group: 'backend' },
  { id: 'php', label: 'PHP / Laravel', kind: 'tech', group: 'backend' },
  { id: 'python', label: 'Python / Django', kind: 'tech', group: 'backend' },
  { id: 'fastapi', label: 'FastAPI', kind: 'tech', group: 'backend' },
  { id: 'java', label: 'Java / Spring Boot', kind: 'tech', group: 'backend' },
  { id: 'dotnet', label: 'C# / .NET', kind: 'tech', group: 'backend' },
  { id: 'mysql', label: 'MySQL', kind: 'tech', group: 'database' },
  { id: 'postgresql', label: 'PostgreSQL', kind: 'tech', group: 'database' },
  { id: 'mongodb', label: 'MongoDB', kind: 'tech', group: 'database' },
  { id: 'firebase', label: 'Firebase', kind: 'tech', group: 'database' },
  { id: 'supabase', label: 'Supabase', kind: 'tech', group: 'database' },
  { id: 'sqlite', label: 'SQLite', kind: 'tech', group: 'database' },

  // Mobile & Desktop
  { id: 'flutter', label: 'Flutter', kind: 'tech', group: 'mobile' },
  { id: 'react-native', label: 'React Native', kind: 'tech', group: 'mobile' },
  { id: 'android', label: 'Android', kind: 'tech', group: 'mobile' },
  { id: 'ios', label: 'iOS', kind: 'tech', group: 'mobile' },
  { id: 'electron', label: 'Electron', kind: 'tech', group: 'desktop' },
  { id: 'dotnet-desktop', label: '.NET Desktop', kind: 'tech', group: 'desktop' },
  { id: 'javafx', label: 'JavaFX', kind: 'tech', group: 'desktop' },

  // Cloud, Deployment & Integrations
  { id: 'vercel', label: 'Vercel', kind: 'tech', group: 'cloud' },
  { id: 'cloudflare', label: 'Cloudflare', kind: 'tech', group: 'cloud' },
  { id: 'aws', label: 'AWS', kind: 'tech', group: 'cloud' },
  { id: 'gcp', label: 'Google Cloud', kind: 'tech', group: 'cloud' },
  { id: 'digitalocean', label: 'DigitalOcean', kind: 'tech', group: 'cloud' },
  { id: 'vps', label: 'VPS / cPanel', kind: 'tech', group: 'cloud' },
  { id: 'docker', label: 'Docker', kind: 'tech', group: 'container' },
  { id: 'git', label: 'Git & GitHub', kind: 'tech', group: 'git' },
  { id: 'rest-api', label: 'REST APIs', kind: 'tech', group: 'api' },
  { id: 'payhere', label: 'PayHere', kind: 'tech', group: 'payment' },
  { id: 'stripe', label: 'Stripe', kind: 'tech', group: 'payment' },
  { id: 'whatsapp-api', label: 'WhatsApp & SMS APIs', kind: 'tech', group: 'messaging' },
  { id: 'thermal-printer', label: 'POS Thermal Printers', kind: 'tech', group: 'printer' },
  { id: 'barcode', label: 'Barcode Scanners', kind: 'tech', group: 'barcode' },

  // Core Solution Categories
  { id: 'websites', label: 'Web Platforms', kind: 'domain' },
  { id: 'erp', label: 'ERP Systems', kind: 'domain' },
  { id: 'pos', label: 'POS Systems', kind: 'domain' },
  { id: 'mobile', label: 'Mobile Apps', kind: 'domain' },
  { id: 'desktop', label: 'Desktop Apps', kind: 'domain' },
  { id: 'custom', label: 'Custom Software', kind: 'domain' },
];

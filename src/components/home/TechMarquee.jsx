import {
  Box,
  Cloud,
  Code2,
  CreditCard,
  Database,
  GitBranch,
  Globe,
  Layers,
  MessageSquare,
  Monitor,
  Printer,
  ScanBarcode,
  Server,
  Smartphone,
  Webhook,
} from 'lucide-react';
import { marqueeItems } from '../../data/marquee';
import styles from './TechMarquee.module.css';

function BrandIcon({ id, group }) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#38BDF8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#38BDF8" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#FBBF24" fillOpacity="0.22" stroke="#FBBF24" strokeWidth="1.4" />
          <path d="M10.2 9.2v6.1c0 1.2-.7 1.8-1.7 1.8-.6 0-1.1-.2-1.4-.6M16.8 10.6c-.4-.6-.9-.9-1.6-.9-.8 0-1.4.4-1.4 1.1 0 .7.5 1 1.5 1.4 1.3.5 2 1.1 2 2.3 0 1.4-1.1 2.3-2.6 2.3-1.2 0-2-.5-2.5-1.3" stroke="#FDE68A" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'vite':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <path d="M12 20.5L3.5 5.6L12 8.2L20.5 5.6L12 20.5Z" stroke="#818CF8" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M13.3 3.5L9.2 11.4H12.2L10.9 16.5L15.6 9.3H12.5L13.3 3.5Z" fill="#FBBF24" />
        </svg>
      );
    case 'threejs':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <path d="M4.5 5.2L19.8 9.6L8.8 20.2L4.5 5.2Z" stroke="#FEFEFE" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M12.1 7.4L14.3 14.9L6.7 12.7L12.1 7.4Z" stroke="#81B3D8" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <path d="M4.8 3.8H19.2L17.8 17.8L12 20.2L6.2 17.8L4.8 3.8Z" stroke="#FB923C" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M15.4 8.2H8.8L9.2 11.8H15L14.5 15.2L12 16L9.5 15.2L9.3 13.8" stroke="#FDBA74" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <path d="M4.8 3.8H19.2L17.8 17.8L12 20.2L6.2 17.8L4.8 3.8Z" stroke="#38BDF8" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M8.6 8.2H15.4L12 11.6H15L14.4 15.2L12 16L9.6 15.2" stroke="#BAE6FD" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
          <path d="M12 3.2L19.6 7.6V16.4L12 20.8L4.4 16.4V7.6L12 3.2Z" stroke="#34D399" strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.2" fill="#34D399" />
        </svg>
      );
    case 'websites':
      return <Globe size={14} aria-hidden="true" />;
    case 'erp':
      return <Layers size={14} aria-hidden="true" />;
    case 'pos':
      return <ScanBarcode size={14} aria-hidden="true" />;
    case 'mobile':
      return <Smartphone size={14} aria-hidden="true" />;
    case 'desktop':
      return <Monitor size={14} aria-hidden="true" />;
    default:
      switch (group) {
        case 'backend':
          return <Server size={14} aria-hidden="true" />;
        case 'database':
          return <Database size={14} aria-hidden="true" />;
        case 'mobile':
          return <Smartphone size={14} aria-hidden="true" />;
        case 'desktop':
          return <Monitor size={14} aria-hidden="true" />;
        case 'cloud':
          return <Cloud size={14} aria-hidden="true" />;
        case 'container':
          return <Box size={14} aria-hidden="true" />;
        case 'git':
          return <GitBranch size={14} aria-hidden="true" />;
        case 'api':
          return <Webhook size={14} aria-hidden="true" />;
        case 'payment':
          return <CreditCard size={14} aria-hidden="true" />;
        case 'messaging':
          return <MessageSquare size={14} aria-hidden="true" />;
        case 'printer':
          return <Printer size={14} aria-hidden="true" />;
        case 'barcode':
          return <ScanBarcode size={14} aria-hidden="true" />;
        default:
          return <Code2 size={14} aria-hidden="true" />;
      }
  }
}

function MarqueeGroup({ hidden = false }) {
  return (
    <ul
      className={`${styles.group} ${hidden ? styles.duplicate : ''}`}
      role="list"
      aria-hidden={hidden || undefined}
    >
      {marqueeItems.map((item) => (
        <li key={item.id} className={styles.item}>
          <span
            className={`${styles.icon} ${
              item.kind === 'domain' ? styles.domainIcon : ''
            }`}
          >
            <BrandIcon id={item.id} group={item.group} />
          </span>
          <span>{item.label}</span>
        </li>
      ))}
      <li className={styles.sep} aria-hidden="true" />
    </ul>
  );
}

/**
 * Slim (~1 cm) continuous seamless horizontal marquee right beneath the Home hero.
 */
export function TechMarquee() {
  return (
    <section
      className={styles.strip}
      aria-label="Technologies and solution areas"
      data-theme="dark"
    >
      <div className={styles.viewport}>
        <div className={styles.track}>
          <MarqueeGroup />
          <MarqueeGroup hidden />
        </div>
      </div>
    </section>
  );
}

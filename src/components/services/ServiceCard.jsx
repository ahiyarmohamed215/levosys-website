import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  Globe,
  Layers,
  Monitor,
  ScanBarcode,
  Smartphone,
} from 'lucide-react';
import styles from './ServiceCard.module.css';

const ICON_MAP = {
  Globe,
  Layers,
  ScanBarcode,
  Smartphone,
  Monitor,
  Code2,
};

export function ServiceCard({ service, compact = false }) {
  const Icon = ICON_MAP[service.icon] || Layers;

  return (
    <article className={`${styles.card} ${styles[service.accent] || styles.cerulean}`}>
      <div className={styles.topRow}>
        <span className={styles.iconBox} aria-hidden="true">
          <Icon size={22} />
        </span>
        <span className={styles.index}>{service.index}</span>
      </div>

      <h3 className={styles.title}>{compact ? service.shortTitle : service.title}</h3>
      <p className={styles.summary}>{service.shortSummary}</p>

      {!compact ? (
        <div className={styles.problemBox}>
          <span className={styles.problemLabel}>Problem addressed</span>
          {service.problemSolved}
        </div>
      ) : null}

      <div className={styles.footer}>
        <Link to={`/services#${service.id}`} className={styles.link}>
          <span>
            Learn more <span className="visually-hidden">about {service.shortTitle}</span>
          </span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

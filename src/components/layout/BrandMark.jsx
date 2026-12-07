import { Link } from 'react-router-dom';
import logoImg from '../../assets/brand/levosys-logo.jpg';
import { siteContent } from '../../data/siteContent';
import styles from './BrandMark.module.css';

export function BrandMark({ showSubtitle = false, size = 'md', onClick }) {
  return (
    <Link
      to="/"
      className={`${styles.brand} ${size === 'lg' ? styles.lg : ''}`}
      onClick={onClick}
      aria-label={`${siteContent.brand.name} — Home`}
    >
      <span className={styles.logoFrame}>
        <img
          src={logoImg}
          alt=""
          aria-hidden="true"
          width="48"
          height="48"
          className={styles.logoImg}
        />
      </span>
      <span className={styles.textGroup}>
        <span className={styles.wordmark}>{siteContent.brand.name}</span>
        {showSubtitle ? (
          <span className={styles.subtitle}>{siteContent.brand.shortTag}</span>
        ) : null}
      </span>
    </Link>
  );
}

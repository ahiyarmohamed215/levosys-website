import { BookOpen, Car, Layers, Shirt, Waves } from 'lucide-react';
import styles from './ProjectCover.module.css';

const ICONS = {
  Car,
  Shirt,
  BookOpen,
  Waves,
  Layers,
};

function PatternLayer({ pattern }) {
  switch (pattern) {
    case 'lanes':
      return (
        <svg className={styles.patternSvg} viewBox="0 0 400 250" fill="none" aria-hidden="true">
          <path d="M-20 220L190 40M40 260L280 20M130 260L390 10" stroke="#D0E2EE" strokeWidth="1.2" />
          <circle cx="315" cy="70" r="56" stroke="#BAE6FD" strokeWidth="1" strokeDasharray="4 6" />
        </svg>
      );
    case 'weave':
      return (
        <svg className={styles.patternSvg} viewBox="0 0 400 250" fill="none" aria-hidden="true">
          <rect x="220" y="24" width="120" height="120" rx="18" stroke="#C7D2FE" strokeWidth="1.2" transform="rotate(14 280 84)" />
          <rect x="250" y="54" width="120" height="120" rx="18" stroke="#E0E7FF" strokeWidth="1" transform="rotate(-10 310 114)" />
        </svg>
      );
    case 'folios':
      return (
        <svg className={styles.patternSvg} viewBox="0 0 400 250" fill="none" aria-hidden="true">
          <rect x="235" y="28" width="90" height="126" rx="10" stroke="#FDE68A" strokeWidth="1.2" />
          <rect x="258" y="42" width="90" height="126" rx="10" stroke="#FEF3C7" strokeWidth="1" />
          <rect x="281" y="56" width="90" height="126" rx="10" stroke="#FFFFFF" strokeWidth="0.9" />
        </svg>
      );
    case 'waves':
      return (
        <svg className={styles.patternSvg} viewBox="0 0 400 250" fill="none" aria-hidden="true">
          <path d="M0 175C80 135 160 215 240 170C310 130 355 170 400 148" stroke="#99F6E4" strokeWidth="1.3" />
          <path d="M0 205C90 165 170 235 260 192C330 160 365 190 400 172" stroke="#BAE6FD" strokeWidth="1.1" />
        </svg>
      );
    default:
      return (
        <svg className={styles.patternSvg} viewBox="0 0 400 250" fill="none" aria-hidden="true">
          <path d="M210 20V230M265 20V230M320 20V230M170 70H370M170 125H370M170 180H370" stroke="#99F6E4" strokeWidth="1" />
          <rect x="265" y="70" width="55" height="55" fill="#99F6E4" fillOpacity="0.16" />
        </svg>
      );
  }
}

/**
 * Displays an owner-approved project image when available, or a bespoke
 * geometric editorial cover (never random client logos or misleading stock screenshots).
 */
export function ProjectCover({ project, tall = false }) {
  const approvedHero = project.images?.[0];
  const Icon = ICONS[project.icon] || Layers;

  if (approvedHero?.src) {
    return (
      <div className={`${styles.cover} ${styles[project.accent]} ${tall ? styles.tall : ''}`}>
        <img
          src={approvedHero.src}
          alt={approvedHero.alt || `${project.name} approved project preview`}
          loading={tall ? 'eager' : 'lazy'}
          className={styles.image}
        />
      </div>
    );
  }

  return (
    <div
      className={`${styles.cover} ${styles[project.accent] || styles.cerulean} ${
        tall ? styles.tall : ''
      }`}
      aria-hidden="true"
    >
      <PatternLayer pattern={project.coverPattern} />
      <span className={styles.diagonalSlash} />

      <div className={styles.topBar}>
        <span className={styles.indexTag}>{project.index}</span>
        <span className={styles.categoryTag}>{project.category}</span>
      </div>

      <div className={styles.centerEmblem}>
        <span className={styles.emblemIcon}>
          <Icon size={tall ? 28 : 22} />
        </span>
        <div>
          <span className={styles.emblemTitle}>{project.name}</span>
          <span className={styles.emblemSub}>{project.industry}</span>
        </div>
      </div>

      <span className={styles.visualNote}>
        {project.publicUrlLabel ? project.publicUrlLabel : project.type}
      </span>
    </div>
  );
}

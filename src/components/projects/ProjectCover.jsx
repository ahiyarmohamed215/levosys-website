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
          {/* Base diagonal rails */}
          <path d="M-20 220L195 30" stroke="#D0E2EE" strokeWidth="1.1" className={styles.baseLine} />
          <path d="M40 265L295 15" stroke="#BAE6FD" strokeWidth="1.2" className={styles.baseLine} />
          <path d="M125 265L395 10" stroke="#D0E2EE" strokeWidth="1.1" className={styles.baseLine} />
          <path d="M210 265L420 65" stroke="#38BDF8" strokeWidth="1" className={styles.baseLine} />

          {/* Glowing running lines streaming up the speed lanes */}
          <path
            d="M-20 220L195 30"
            pathLength="100"
            stroke="#FFFFFF"
            strokeWidth="2"
            className={styles.runLine}
            style={{ '--line-dur': '3.1s', '--line-delay': '0s' }}
          />
          <path
            d="M40 265L295 15"
            pathLength="100"
            stroke="#7DD3FC"
            strokeWidth="2.2"
            className={styles.runLine}
            style={{ '--line-dur': '2.6s', '--line-delay': '-1.1s' }}
          />
          <path
            d="M125 265L395 10"
            pathLength="100"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            className={styles.runLine}
            style={{ '--line-dur': '3.5s', '--line-delay': '-2.2s' }}
          />
          <path
            d="M210 265L420 65"
            pathLength="100"
            stroke="#38BDF8"
            strokeWidth="1.7"
            className={styles.runLineSlow}
            style={{ '--line-dur': '3.9s', '--line-delay': '-0.7s' }}
          />

          {/* Orbiting telemetry arc */}
          <circle cx="315" cy="70" r="56" stroke="#BAE6FD" strokeWidth="1" className={styles.baseLine} />
          <circle
            cx="315"
            cy="70"
            r="56"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeDasharray="18 28 6 28"
            className={styles.orbitRing}
          />
          <circle cx="315" cy="70" r="3" fill="#FFFFFF" className={styles.pulseNode} />
        </svg>
      );

    case 'weave':
      return (
        <svg className={styles.patternSvg} viewBox="0 0 400 250" fill="none" aria-hidden="true">
          {/* Interlocking geometric frames with counter-running tracer threads */}
          <rect
            x="212"
            y="22"
            width="122"
            height="122"
            rx="18"
            stroke="#C7D2FE"
            strokeWidth="1.1"
            transform="rotate(14 273 83)"
            className={styles.baseLine}
          />
          <rect
            x="212"
            y="22"
            width="122"
            height="122"
            rx="18"
            pathLength="100"
            stroke="#FFFFFF"
            strokeWidth="2"
            transform="rotate(14 273 83)"
            className={styles.runLine}
            style={{ '--line-dur': '4.4s', '--line-delay': '0s' }}
          />

          <rect
            x="248"
            y="58"
            width="122"
            height="122"
            rx="18"
            stroke="#E0E7FF"
            strokeWidth="1.1"
            transform="rotate(-11 309 119)"
            className={styles.baseLine}
          />
          <rect
            x="248"
            y="58"
            width="122"
            height="122"
            rx="18"
            pathLength="100"
            stroke="#A5B4FC"
            strokeWidth="2.1"
            transform="rotate(-11 309 119)"
            className={styles.runLineReverse}
            style={{ '--line-dur': '4.8s', '--line-delay': '-1.6s' }}
          />

          {/* Horizontal stitch runners */}
          <path d="M0 198H400" stroke="#C7D2FE" strokeWidth="1" className={styles.baseLine} />
          <path
            d="M0 198H400"
            pathLength="100"
            stroke="#E0E7FF"
            strokeWidth="1.8"
            className={styles.runLineSlow}
            style={{ '--line-dur': '4.1s', '--line-delay': '-0.9s' }}
          />
          <circle cx="273" cy="83" r="3" fill="#E0E7FF" className={styles.pulseNode} />
        </svg>
      );

    case 'folios':
      return (
        <svg className={styles.patternSvg} viewBox="0 0 400 250" fill="none" aria-hidden="true">
          {/* Layered book folio outlines with staggered running golden threads */}
          <rect x="224" y="26" width="90" height="128" rx="10" stroke="#FDE68A" strokeWidth="1.1" className={styles.baseLine} />
          <rect
            x="224"
            y="26"
            width="90"
            height="128"
            rx="10"
            pathLength="100"
            stroke="#FDE68A"
            strokeWidth="2"
            className={styles.runLine}
            style={{ '--line-dur': '4.5s', '--line-delay': '0s' }}
          />

          <rect x="250" y="42" width="90" height="128" rx="10" stroke="#FEF3C7" strokeWidth="1.1" className={styles.baseLine} />
          <rect
            x="250"
            y="42"
            width="90"
            height="128"
            rx="10"
            pathLength="100"
            stroke="#FFFFFF"
            strokeWidth="2"
            className={styles.runLineReverse}
            style={{ '--line-dur': '5.1s', '--line-delay': '-1.4s' }}
          />

          <rect x="276" y="58" width="90" height="128" rx="10" stroke="#FFFFFF" strokeWidth="1" className={styles.baseLine} />
          <rect
            x="276"
            y="58"
            width="90"
            height="128"
            rx="10"
            pathLength="100"
            stroke="#FCD34D"
            strokeWidth="1.9"
            className={styles.runLine}
            style={{ '--line-dur': '4.2s', '--line-delay': '-2.6s' }}
          />

          {/* Subtle reading lines gliding horizontally */}
          <path d="M292 92H348M292 110H338M292 128H344" stroke="#FEF3C7" strokeWidth="1.2" className={styles.baseLine} />
          <path
            d="M292 92H348"
            pathLength="100"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            className={styles.runLineSlow}
            style={{ '--line-dur': '2.8s' }}
          />
        </svg>
      );

    case 'waves':
      return (
        <svg className={styles.patternSvg} viewBox="0 0 400 250" fill="none" aria-hidden="true">
          {/* Flowing surf curves */}
          <path
            d="M-10 140C70 100 150 180 230 138C305 100 355 142 410 116"
            stroke="#BAE6FD"
            strokeWidth="1.1"
            className={styles.baseLine}
          />
          <path
            d="M-10 172C75 130 160 212 242 168C315 128 360 170 410 146"
            stroke="#99F6E4"
            strokeWidth="1.2"
            className={styles.baseLine}
          />
          <path
            d="M-10 204C85 162 170 238 260 194C330 160 368 194 410 174"
            stroke="#E0F2FE"
            strokeWidth="1.1"
            className={styles.baseLine}
          />

          {/* Continuous streaming water crests */}
          <path
            d="M-10 140C70 100 150 180 230 138C305 100 355 142 410 116"
            pathLength="100"
            stroke="#7DD3FC"
            strokeWidth="2.1"
            className={styles.runLine}
            style={{ '--line-dur': '3.8s', '--line-delay': '0s' }}
          />
          <path
            d="M-10 172C75 130 160 212 242 168C315 128 360 170 410 146"
            pathLength="100"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            className={styles.runLine}
            style={{ '--line-dur': '3.2s', '--line-delay': '-1.3s' }}
          />
          <path
            d="M-10 204C85 162 170 238 260 194C330 160 368 194 410 174"
            pathLength="100"
            stroke="#5EEAD4"
            strokeWidth="2"
            className={styles.runLineSlow}
            style={{ '--line-dur': '4.4s', '--line-delay': '-2.1s' }}
          />
          <circle cx="242" cy="168" r="3" fill="#FFFFFF" className={styles.pulseNode} />
        </svg>
      );

    default:
      return (
        <svg className={styles.patternSvg} viewBox="0 0 400 250" fill="none" aria-hidden="true">
          {/* ERP matrix grid base */}
          <path
            d="M195 10V240M250 10V240M305 10V240M360 10V240M145 55H395M145 110H395M145 165H395M145 220H395"
            stroke="#99F6E4"
            strokeWidth="1"
            className={styles.baseLine}
          />
          {/* Breathing highlighted inventory/module cells */}
          <rect
            x="250"
            y="55"
            width="55"
            height="55"
            fill="#5EEAD4"
            className={styles.pulseCell}
            style={{ '--cell-delay': '0s' }}
          />
          <rect
            x="305"
            y="110"
            width="55"
            height="55"
            fill="#BAE6FD"
            className={styles.pulseCell}
            style={{ '--cell-delay': '-1.6s' }}
          />

          {/* Live horizontal & vertical signal runners */}
          <path
            d="M145 55H395"
            pathLength="100"
            stroke="#FFFFFF"
            strokeWidth="2"
            className={styles.runLine}
            style={{ '--line-dur': '3.0s', '--line-delay': '0s' }}
          />
          <path
            d="M145 110H395"
            pathLength="100"
            stroke="#5EEAD4"
            strokeWidth="2"
            className={styles.runLineReverse}
            style={{ '--line-dur': '3.7s', '--line-delay': '-1.2s' }}
          />
          <path
            d="M145 165H395"
            pathLength="100"
            stroke="#99F6E4"
            strokeWidth="1.8"
            className={styles.runLine}
            style={{ '--line-dur': '4.2s', '--line-delay': '-2.1s' }}
          />
          <path
            d="M250 10V240"
            pathLength="100"
            stroke="#FFFFFF"
            strokeWidth="2"
            className={styles.runLine}
            style={{ '--line-dur': '3.4s', '--line-delay': '-0.6s' }}
          />
          <path
            d="M305 10V240"
            pathLength="100"
            stroke="#5EEAD4"
            strokeWidth="1.9"
            className={styles.runLineReverse}
            style={{ '--line-dur': '3.9s', '--line-delay': '-1.8s' }}
          />

          {/* Intersection beacon nodes */}
          <circle cx="250" cy="55" r="3.2" fill="#FFFFFF" className={styles.pulseNode} style={{ '--node-delay': '0s' }} />
          <circle cx="305" cy="110" r="3.2" fill="#5EEAD4" className={styles.pulseNode} style={{ '--node-delay': '-1.1s' }} />
          <circle cx="250" cy="165" r="2.8" fill="#E0F2FE" className={styles.pulseNode} style={{ '--node-delay': '-2.0s' }} />
        </svg>
      );
  }
}

/**
 * Displays an owner-approved project image when available, or a kinetic
 * geometric editorial cover with smoothly running SVG lines (respects
 * prefers-reduced-motion; never uses random client logos or stock screenshots).
 */
export function ProjectCover({ project, tall = false }) {
  const approvedHero = project.images?.[0];
  const Icon = ICONS[project.icon] || Layers;
  const numericIndex = Number.parseInt(project.index, 10) || 1;
  const slashDelay = `${-((numericIndex - 1) * 0.85).toFixed(2)}s`;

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
      style={{ '--slash-delay': slashDelay }}
      aria-hidden="true"
    >
      <PatternLayer pattern={project.coverPattern} />
      <span className={styles.diagonalSlash} />
      <span className={styles.edgeRunner} />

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

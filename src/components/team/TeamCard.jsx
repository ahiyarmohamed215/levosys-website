import { Check, Compass, ExternalLink, Layers, Sparkles } from 'lucide-react';
import styles from './TeamCard.module.css';

const ICONS = {
  Compass,
  Layers,
  Sparkles,
};

const BAND_MAP = {
  cerulean: styles.ceruleanBand,
  teal: styles.tealBand,
  indigo: styles.indigoBand,
};

const TONE_MAP = {
  cerulean: styles.toneCerulean,
  teal: styles.toneTeal,
  indigo: styles.toneIndigo,
};

function GeometricBackdrop({ pattern }) {
  if (pattern === 'grid') {
    return (
      <svg className={styles.patternSvg} viewBox="0 0 360 180" fill="none" aria-hidden="true">
        <path
          d="M190 0V180M240 0V180M290 0V180M150 48H350M150 96H350M150 144H350"
          stroke="#99F6E4"
          strokeWidth="1"
          className={styles.baseLine}
        />
        <rect x="240" y="48" width="50" height="48" fill="#99F6E4" fillOpacity="0.16" />
        <path
          d="M150 48H350"
          pathLength="100"
          stroke="#FFFFFF"
          strokeWidth="1.9"
          className={styles.runLine}
          style={{ '--line-dur': '3.4s' }}
        />
        <path
          d="M150 96H350"
          pathLength="100"
          stroke="#5EEAD4"
          strokeWidth="1.8"
          className={styles.runLineRev}
          style={{ '--line-dur': '4.1s', '--line-delay': '-1.1s' }}
        />
        <path
          d="M240 0V180"
          pathLength="100"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          className={styles.runLine}
          style={{ '--line-dur': '3.8s', '--line-delay': '-0.6s' }}
        />
      </svg>
    );
  }
  if (pattern === 'slash') {
    return (
      <svg className={styles.patternSvg} viewBox="0 0 360 180" fill="none" aria-hidden="true">
        <path
          d="M140 190L310 -10M195 190L365 -10M250 190L390 24"
          stroke="#C7D2FE"
          strokeWidth="1.1"
          className={styles.baseLine}
        />
        <path
          d="M140 190L310 -10"
          pathLength="100"
          stroke="#FFFFFF"
          strokeWidth="2"
          className={styles.runLine}
          style={{ '--line-dur': '3.3s' }}
        />
        <path
          d="M195 190L365 -10"
          pathLength="100"
          stroke="#A5B4FC"
          strokeWidth="2"
          className={styles.runLine}
          style={{ '--line-dur': '2.9s', '--line-delay': '-1.2s' }}
        />
        <rect
          x="228"
          y="34"
          width="74"
          height="74"
          rx="14"
          transform="rotate(14 265 71)"
          stroke="#E0E7FF"
          strokeWidth="1"
          className={styles.baseLine}
        />
        <rect
          x="228"
          y="34"
          width="74"
          height="74"
          rx="14"
          pathLength="100"
          transform="rotate(14 265 71)"
          stroke="#FFFFFF"
          strokeWidth="1.7"
          className={styles.runLineRev}
          style={{ '--line-dur': '4.8s' }}
        />
      </svg>
    );
  }
  return (
    <svg className={styles.patternSvg} viewBox="0 0 360 180" fill="none" aria-hidden="true">
      <circle cx="290" cy="70" r="68" stroke="#BAE6FD" strokeWidth="1.1" className={styles.baseLine} />
      <circle
        cx="290"
        cy="70"
        r="68"
        pathLength="100"
        stroke="#FFFFFF"
        strokeWidth="2"
        className={styles.runLine}
        style={{ '--line-dur': '4.4s' }}
      />
      <circle
        cx="290"
        cy="70"
        r="44"
        stroke="#D0E2EE"
        strokeWidth="1"
        className={styles.baseLine}
      />
      <circle
        cx="290"
        cy="70"
        r="44"
        pathLength="100"
        stroke="#7DD3FC"
        strokeWidth="1.9"
        className={styles.runLineRev}
        style={{ '--line-dur': '3.8s', '--line-delay': '-1.3s' }}
      />
    </svg>
  );
}

/**
 * Displays the three-person Levosys team intentionally WITHOUT personal names
 * or portrait photos (using refined geometric focus cards). Still supports
 * `isPublished: true` if approved individual profiles are ever added later.
 */
export function TeamCard({ member }) {
  const Icon = ICONS[member.icon] || Layers;
  const bandClass = BAND_MAP[member.accent] || styles.ceruleanBand;
  const toneClass = TONE_MAP[member.accent] || styles.toneCerulean;

  if (member.isPublished && member.name) {
    return (
      <article className={`${styles.card} ${toneClass}`}>
        <div className={`${styles.emblemBand} ${bandClass}`}>
          {member.photo ? (
            <img
              src={member.photo}
              alt={member.photoAlt || `${member.name}, ${member.role || 'Levosys team'}`}
              loading="lazy"
              className={styles.portraitImg}
            />
          ) : (
            <>
              <GeometricBackdrop pattern={member.pattern} />
              <span className={styles.slashLine} aria-hidden="true" />
              <div className={styles.bandTop}>
                <span className={styles.tagPill}>Member {member.slotNumber}</span>
                <span className={styles.iconCircle} aria-hidden="true">
                  <Icon size={20} />
                </span>
              </div>
              <span className={styles.bigNumeral} aria-hidden="true">
                {member.slotNumber}
              </span>
            </>
          )}
        </div>

        <div className={styles.body}>
          {member.role ? <span className={styles.roleLabel}>{member.role}</span> : null}
          <h3 className={styles.title}>{member.name}</h3>
          {member.bio ? <p className={styles.statement}>{member.bio}</p> : null}
          {member.profileUrl ? (
            <a
              href={member.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.profileLink}
            >
              <span>
                Profile <span className="visually-hidden">for {member.name}</span>
              </span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </article>
    );
  }

  const slashDelay = `${-((Number.parseInt(member.slotNumber, 10) || 1) - 1) * 1.1}s`;

  return (
    <article
      className={`${styles.card} ${toneClass}`}
      style={{ '--slash-delay': slashDelay }}
    >
      <div className={`${styles.emblemBand} ${bandClass}`} aria-hidden="true">
        <GeometricBackdrop pattern={member.pattern} />
        <span className={styles.slashLine} />
        <div className={styles.bandTop}>
          <span className={styles.tagPill}>{member.pillarTag}</span>
          <span className={styles.iconCircle}>
            <Icon size={20} />
          </span>
        </div>
        <span className={styles.bigNumeral}>{member.slotNumber}</span>
      </div>

      <div className={styles.body}>
        <span className={styles.roleLabel}>Collective Focus · {member.slotNumber} of 03</span>
        <h3 className={styles.title}>{member.focusTitle}</h3>
        <p className={styles.statement}>{member.focusStatement}</p>

        {member.contributions?.length ? (
          <ul className={styles.points} role="list">
            {member.contributions.map((point) => (
              <li key={point} className={styles.point}>
                <Check size={15} className={styles.pointIcon} aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

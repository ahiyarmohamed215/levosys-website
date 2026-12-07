import { ExternalLink, UserRound } from 'lucide-react';
import styles from './TeamCard.module.css';

/**
 * Displays an approved team profile when `member.isPublished` is true,
 * or a tasteful neutral reserved profile card until official details are supplied.
 * Never displays fictional names, job titles, biographies, or stock portraits.
 */
export function TeamCard({ member }) {
  const accentClass = styles[member.accent] || styles.cerulean;

  if (member.isPublished && member.name) {
    return (
      <article className={styles.card}>
        <div className={`${styles.portraitArea} ${accentClass}`}>
          {member.photo ? (
            <img
              src={member.photo}
              alt={member.photoAlt || `${member.name}, ${member.role || 'Levosys team member'}`}
              loading="lazy"
              className={styles.portraitImg}
            />
          ) : (
            <span className={styles.avatarBadge} aria-hidden="true">
              <UserRound size={32} strokeWidth={1.6} />
            </span>
          )}
          <span className={styles.slotNumber}>Member {member.slotNumber}</span>
        </div>

        <div className={styles.body}>
          {member.role ? <span className={styles.role}>{member.role}</span> : null}
          <h3 className={styles.name}>{member.name}</h3>
          {member.bio ? <p className={styles.bio}>{member.bio}</p> : null}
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

  return (
    <article className={styles.card}>
      <div className={`${styles.portraitArea} ${accentClass}`} aria-hidden="true">
        <span className={styles.avatarBadge}>
          <UserRound size={32} strokeWidth={1.5} />
        </span>
        <span className={styles.slotNumber}>Slot {member.slotNumber} of 03</span>
      </div>

      <div className={styles.body}>
        <span className={styles.pendingRole}>Profile pending</span>
        <h3 className={styles.name}>Team Member {member.slotNumber}</h3>
        <p className={styles.bio}>
          Confirmed team member profile will be published here once approved details and
          portrait are supplied.
        </p>
      </div>
    </article>
  );
}

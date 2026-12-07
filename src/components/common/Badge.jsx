import styles from './Badge.module.css';

export function Badge({ children, tone = 'cerulean', dot = false, className = '' }) {
  const classes = [styles.badge, styles[tone] || styles.cerulean, className]
    .filter(Boolean)
    .join(' ');
  return (
    <span className={classes}>
      {dot ? <span className={styles.dot} aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

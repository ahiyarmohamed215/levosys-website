import styles from './SectionHeader.module.css';

export function SectionHeader({
  eyebrow,
  title,
  description,
  as = 'h2',
  align = 'left',
  dark = false,
  action = null,
  className = '',
}) {
  const Heading = as;
  const classes = [
    styles.header,
    align === 'center' ? styles.centered : '',
    action ? styles.split : '',
    dark ? styles.dark : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      <div className={styles.copy}>
        {eyebrow ? <span className={styles.eyebrow}>{eyebrow}</span> : null}
        <Heading className={styles.title}>{title}</Heading>
        {description ? <p className={styles.description}>{description}</p> : null}
      </div>
      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
}

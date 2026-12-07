import styles from './ProjectFilter.module.css';

export function ProjectFilter({ categories, activeCategory, counts, onChange }) {
  return (
    <div className={styles.bar} role="group" aria-label="Filter projects by category">
      {categories.map((category) => {
        const isActive = category === activeCategory;
        return (
          <button
            key={category}
            type="button"
            className={styles.pill}
            aria-pressed={isActive}
            onClick={() => onChange(category)}
          >
            <span>{category}</span>
            <span className={styles.count}>{counts[category] ?? 0}</span>
          </button>
        );
      })}
    </div>
  );
}

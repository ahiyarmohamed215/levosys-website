import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Badge } from '../common/Badge';
import { ProjectCover } from './ProjectCover';
import styles from './ProjectCard.module.css';

export function ProjectCard({ project }) {
  const detailPath = `/projects/${project.slug}`;

  return (
    <article className={styles.card}>
      <Link to={detailPath} className={styles.coverLink} tabIndex={-1} aria-hidden="true">
        <ProjectCover project={project} />
      </Link>

      <div className={styles.body}>
        <div className={styles.metaRow}>
          <Badge tone={project.accent} dot>
            {project.category}
          </Badge>
          <span className={styles.typeText}>{project.type}</span>
        </div>

        <h3 className={styles.title}>
          <Link to={detailPath} className={styles.titleLink}>
            {project.name}
          </Link>
        </h3>

        <p className={styles.summary}>{project.summary}</p>

        <div className={styles.actions}>
          <Link to={detailPath} className={styles.detailLink}>
            <span>
              View overview <span className="visually-hidden">for {project.name}</span>
            </span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>

          {project.publicUrl ? (
            <a
              href={project.publicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.externalLink}
            >
              <span>
                {project.publicUrlLabel}{' '}
                <span className="visually-hidden">(opens in a new tab)</span>
              </span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

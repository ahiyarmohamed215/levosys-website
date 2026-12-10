import { useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { getProjectBySlug, projects } from '../data/projects';
import { PageMeta } from '../components/common/PageMeta';
import { Container } from '../components/common/Container';
import { SectionHeader } from '../components/common/SectionHeader';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { ProjectCover } from '../components/projects/ProjectCover';
import { ProjectCard } from '../components/projects/ProjectCard';
import { ContactCtaBand } from '../components/common/ContactCtaBand';
import { NotFoundPage } from './NotFoundPage';
import styles from './Pages.module.css';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const hasExtendedCaseStudy =
    Boolean(project.context) ||
    Boolean(project.challenge) ||
    Boolean(project.contribution) ||
    Boolean(project.solution) ||
    project.technologies.length > 0 ||
    project.verifiedOutcomes.length > 0;

  const extraImages = project.images.slice(1);
  const relatedProjects = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <>
      <PageMeta
        title={project.name}
        description={`${project.name} (${project.type}) — ${project.summary}`}
      />

      <section className="page-hero-band" data-theme="dark">
        <Container>
          <div className={styles.heroCopy}>
            <Badge tone="dark" dot>
              {project.category} · {project.index}
            </Badge>
            <h1 className={styles.heroTitle}>{project.name}</h1>
            <p className={styles.heroLead}>{project.summary}</p>
            <div className={styles.heroActions}>
              <Button to="/projects" variant="onDarkSecondary" size="sm">
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Back to Projects</span>
              </Button>
              {project.publicUrl ? (
                <Button
                  href={project.publicUrl}
                  external
                  variant="onDarkPrimary"
                  size="sm"
                >
                  <span>Visit {project.publicUrlLabel}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </Button>
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      <section className="section surface-white">
        <Container>
          <ProjectCover project={project} tall />

          <div className={styles.detailLayout}>
            <div className={styles.proseStack}>
              <div className={styles.detailBlock}>
                <h2 className={styles.detailHeading}>Project Overview</h2>
                <p className={styles.proseParagraph}>{project.summary}</p>
              </div>

              {project.context ? (
                <div className={styles.detailBlock}>
                  <h2 className={styles.detailHeading}>Business Context</h2>
                  <p className={styles.proseParagraph}>{project.context}</p>
                </div>
              ) : null}

              {project.challenge ? (
                <div className={styles.detailBlock}>
                  <h2 className={styles.detailHeading}>Challenge</h2>
                  <p className={styles.proseParagraph}>{project.challenge}</p>
                </div>
              ) : null}

              {project.contribution ? (
                <div className={styles.detailBlock}>
                  <h2 className={styles.detailHeading}>Levosys Contribution</h2>
                  <p className={styles.proseParagraph}>{project.contribution}</p>
                </div>
              ) : null}

              {project.solution ? (
                <div className={styles.detailBlock}>
                  <h2 className={styles.detailHeading}>Solution Overview</h2>
                  <p className={styles.proseParagraph}>{project.solution}</p>
                </div>
              ) : null}

              {project.technologies.length > 0 ? (
                <div className={styles.detailBlock}>
                  <h2 className={styles.detailHeading}>Technologies Used</h2>
                  <div className={styles.tagWrap}>
                    {project.technologies.map((tech) => (
                      <Badge key={tech} tone={project.accent}>
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              ) : null}

              {project.verifiedOutcomes.length > 0 ? (
                <div className={styles.detailBlock}>
                  <h2 className={styles.detailHeading}>Verified Outcomes</h2>
                  <ul className={styles.outcomeList}>
                    {project.verifiedOutcomes.map((outcome) => (
                      <li key={outcome}>{outcome}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {extraImages.length > 0 ? (
                <div className={styles.detailBlock}>
                  <h2 className={styles.detailHeading}>Project Gallery</h2>
                  <div className="grid-2">
                    {extraImages.map((img, idx) => (
                      <img
                        key={img.src || idx}
                        src={img.src}
                        alt={img.alt || `${project.name} screenshot ${idx + 2}`}
                        loading="lazy"
                        style={{ borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-light)' }}
                      />
                    ))}
                  </div>
                </div>
              ) : null}

              {hasExtendedCaseStudy && project.images.length === 0 && project.mediaNote ? (
                <div className={styles.detailPlaceholderBox}>
                  <h2 className={styles.infoTitle}>Screenshots &amp; Walkthrough</h2>
                  <p className={styles.infoDesc}>{project.mediaNote}</p>
                  <div style={{ marginBlockStart: '0.4rem' }}>
                    <Button to="/contact" variant="secondary" size="sm">
                      <span>Request on enquiry</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              ) : null}

              {!hasExtendedCaseStudy ? (
                <div className={styles.detailPlaceholderBox}>
                  <h2 className={styles.infoTitle}>Extended Case Study</h2>
                  <p className={styles.infoDesc}>
                    Only confirmed high-level project information is published here at
                    this stage. Additional case-study details—such as project scope,
                    approved media, and technical notes—are shared directly upon enquiry
                    or added once approved for public display.
                  </p>
                  <div style={{ marginBlockStart: '0.4rem' }}>
                    <Button to="/contact" variant="primary" size="sm">
                      <span>Discuss a similar solution</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              ) : null}
            </div>

            <aside className={styles.detailMetaCard} aria-label="Project details">
              <h2 className={styles.infoTitle}>Key Details</h2>
              <dl className={styles.metaList}>
                <div className={styles.metaItem}>
                  <dt className={styles.metaTerm}>Project</dt>
                  <dd className={styles.metaDesc}>{project.name}</dd>
                </div>
                <div className={styles.metaItem}>
                  <dt className={styles.metaTerm}>Project Type</dt>
                  <dd className={styles.metaDesc}>{project.type}</dd>
                </div>
                <div className={styles.metaItem}>
                  <dt className={styles.metaTerm}>Category</dt>
                  <dd className={styles.metaDesc}>{project.category}</dd>
                </div>
                <div className={styles.metaItem}>
                  <dt className={styles.metaTerm}>Sector</dt>
                  <dd className={styles.metaDesc}>{project.industry}</dd>
                </div>
                {project.publicUrl ? (
                  <div className={styles.metaItem}>
                    <dt className={styles.metaTerm}>Website</dt>
                    <dd className={styles.metaDesc}>
                      <a
                        href={project.publicUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.metaExternal}
                      >
                        <span>{project.publicUrlLabel}</span>
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                ) : project.accessNote ? (
                  <div className={styles.metaItem}>
                    <dt className={styles.metaTerm}>Access</dt>
                    <dd className={styles.metaDesc}>{project.accessNote}</dd>
                  </div>
                ) : null}
              </dl>

              <Button to="/contact" variant="brand" fullWidth>
                <span>Enquire about similar work</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
            </aside>
          </div>
        </Container>
      </section>

      <section className="section surface-mist">
        <Container>
          <SectionHeader
            eyebrow="More work"
            title="Other projects"
            action={
              <Button to="/projects" variant="secondary" size="sm">
                <span>All projects</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
            }
          />
          <div className="grid-2">
            {relatedProjects.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </Container>
      </section>

      <ContactCtaBand heading="Building something similar for your business?" />
    </>
  );
}

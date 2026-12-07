import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { projectCategories, projects } from '../data/projects';
import { PageMeta } from '../components/common/PageMeta';
import { Container } from '../components/common/Container';
import { SectionHeader } from '../components/common/SectionHeader';
import { ProjectFilter } from '../components/projects/ProjectFilter';
import { ProjectCard } from '../components/projects/ProjectCard';
import { Reveal } from '../components/common/Reveal';
import { ContactCtaBand } from '../components/common/ContactCtaBand';
import styles from './Pages.module.css';

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const counts = useMemo(() => {
    const map = { All: projects.length };
    projectCategories.forEach((cat) => {
      if (cat !== 'All') {
        map[cat] = projects.filter((p) => p.category === cat).length;
      }
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const gridModifier =
    activeCategory === 'All' && filtered.length === 5
      ? styles.portfolioGridBalanced
      : filtered.length === 1
        ? styles.portfolioGridOne
        : filtered.length === 2
          ? styles.portfolioGridTwo
          : styles.portfolioGridFiltered;

  return (
    <>
      <PageMeta
        title="Projects"
        description="Selected Levosys project portfolio covering websites, digital presence, and ERP software across automotive, apparel, bookshop retail, surf services, and auto-parts distribution."
      />

      <section className="page-hero-band" data-theme="dark">
        <Container>
          <div className={styles.breadcrumb}>
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Projects</span>
          </div>
          <div className={styles.heroCopy}>
            <span className={styles.heroEyebrow}>Project portfolio</span>
            <h1 className={styles.heroTitle}>
              Selected work across websites, digital presence, and ERP.
            </h1>
            <p className={styles.heroLead}>
              Explore factual overviews of businesses Levosys has built solutions for.
              Select any project to view its overview page.
            </p>
          </div>
        </Container>
      </section>

      <section className="section surface-mist">
        <Container>
          <SectionHeader
            eyebrow="Portfolio"
            title="Browse confirmed projects"
            description="Filter by solution category to focus on websites, digital presence, or ERP implementations."
          />

          <ProjectFilter
            categories={projectCategories}
            activeCategory={activeCategory}
            counts={counts}
            onChange={setActiveCategory}
          />

          <p className="visually-hidden" aria-live="polite">
            Showing {filtered.length} of {projects.length} projects
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}.
          </p>

          <div className={`${styles.portfolioGrid} ${gridModifier}`}>
            {filtered.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 45}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>

          <div className={styles.noticeBar} style={{ marginBlockStart: '2.25rem', marginBlockEnd: 0 }}>
            <Info size={18} className={styles.noticeIcon} aria-hidden="true" />
            <p>
              Summaries reflect confirmed project descriptions supplied by Levosys.
              External website links are provided for reference where supplied and open
              in a new tab. Expanded case-study details and screenshots are added only
              with client approval.
            </p>
          </div>
        </Container>
      </section>

      <ContactCtaBand heading="Want to discuss a project for your business?" />
    </>
  );
}

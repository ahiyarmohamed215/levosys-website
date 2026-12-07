import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import logoImg from '../assets/brand/levosys-logo.jpg';
import { siteContent } from '../data/siteContent';
import { PageMeta } from '../components/common/PageMeta';
import { Container } from '../components/common/Container';
import { SectionHeader } from '../components/common/SectionHeader';
import { Button } from '../components/common/Button';
import { Reveal } from '../components/common/Reveal';
import { ContactCtaBand } from '../components/common/ContactCtaBand';
import styles from './Pages.module.css';

const TONE_MAP = {
  cerulean: styles.toneCerulean,
  cyan: styles.toneCyan,
  teal: styles.toneTeal,
  indigo: styles.toneIndigo,
  amber: styles.toneAmber,
  coral: styles.toneCoral,
};

export function AboutPage() {
  const { about, brand, targetCustomers } = siteContent;
  const hasCultureStatements =
    Boolean(about.mission) || Boolean(about.vision) || about.values.length > 0;

  return (
    <>
      <PageMeta
        title="About"
        description="Learn who Levosys is, why we exist, and how our three-person team builds practical technology solutions for businesses."
      />

      <section className="page-hero-band" data-theme="dark">
        <Container>
          <div className={styles.breadcrumb}>
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>About</span>
          </div>
          <div className={styles.heroCopy}>
            <span className={styles.heroEyebrow}>{about.eyebrow}</span>
            <h1 className={styles.heroTitle}>{about.headline}</h1>
            <p className={styles.heroLead}>{about.lead}</p>
            <div className={styles.heroActions}>
              <Button to="/services" variant="onDarkPrimary">
                <span>Explore what we build</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button to="/projects" variant="onDarkSecondary">
                <span>View projects</span>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="section surface-white">
        <Container>
          <div className={styles.storyGrid}>
            <Reveal className={styles.proseStack}>
              <p className={styles.proseLead}>{brand.coreMessage}</p>
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx} className={styles.proseParagraph}>
                  {paragraph}
                </p>
              ))}
              <div>
                <Button to="/team" variant="secondary">
                  <span>See our three-person team</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className={styles.brandShowcaseCard} data-theme="dark">
                <img
                  src={logoImg}
                  alt={brand.logoAlt}
                  width="220"
                  height="215"
                  className={styles.brandShowcaseImg}
                />
                <p className={styles.brandShowcaseCaption}>
                  <strong>{brand.name}</strong> — practical websites, business software,
                  and custom technology solutions.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section surface-mist">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Our approach"
              title="Focused on clarity, usefulness, and dependable delivery."
              description="How we approach every website, business system, and custom software engagement."
            />
          </Reveal>

          <div className="grid-2">
            {about.principles.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 55}>
                <article
                  className={`${styles.infoCard} ${
                    TONE_MAP[item.accent] || styles.toneCerulean
                  }`}
                >
                  <span className={styles.infoIndex}>{item.index}</span>
                  <h3 className={styles.infoTitle}>{item.title}</h3>
                  <p className={styles.infoDesc}>{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {hasCultureStatements ? (
        <section className="section surface-white">
          <Container>
            <SectionHeader
              eyebrow="Direction"
              title="Mission, vision & values"
            />
            <div className="grid-3">
              {about.mission ? (
                <article className={`${styles.infoCard} ${styles.toneCerulean}`}>
                  <span className={styles.infoIndex}>Mission</span>
                  <p className={styles.infoDesc}>{about.mission}</p>
                </article>
              ) : null}
              {about.vision ? (
                <article className={`${styles.infoCard} ${styles.toneTeal}`}>
                  <span className={styles.infoIndex}>Vision</span>
                  <p className={styles.infoDesc}>{about.vision}</p>
                </article>
              ) : null}
              {about.values.length > 0 ? (
                <article className={`${styles.infoCard} ${styles.toneIndigo}`}>
                  <span className={styles.infoIndex}>Values</span>
                  <ul className={styles.outcomeList}>
                    {about.values.map((val) => (
                      <li key={val}>{val}</li>
                    ))}
                  </ul>
                </article>
              ) : null}
            </div>
          </Container>
        </section>
      ) : null}

      <section className="section surface-white">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Who we serve"
              title="Built for businesses across growth stages."
              description="Our work supports independent operators, retailers, wholesale distributors, and online brands."
            />
          </Reveal>

          <div className="grid-3">
            {targetCustomers.map((segment, idx) => (
              <Reveal key={segment.id} delay={idx * 50}>
                <article
                  className={`${styles.infoCard} ${
                    TONE_MAP[segment.accent] || styles.toneCerulean
                  }`}
                >
                  <span className={styles.infoIndex}>0{idx + 1}</span>
                  <h3 className={styles.infoTitle}>{segment.title}</h3>
                  <p className={styles.infoDesc}>{segment.summary}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ContactCtaBand mistBackground />
    </>
  );
}

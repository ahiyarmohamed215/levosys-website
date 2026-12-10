import { ArrowRight, CheckCircle2, MinusCircle } from 'lucide-react';
import logoImg from '../assets/brand/levosys-logo.jpg';
import { siteContent } from '../data/siteContent';
import { PageMeta } from '../components/common/PageMeta';
import { Container } from '../components/common/Container';
import { SectionHeader } from '../components/common/SectionHeader';
import { Badge } from '../components/common/Badge';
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
        description="Read the Levosys story — why we saw businesses struggling with manual work and ageing software, and how we build scalable, adaptable technology to close every gap."
      />

      <section className="page-hero-band" data-theme="dark">
        <Container>
          <div className={styles.heroCopy}>
            <span className={styles.heroEyebrow}>{about.eyebrow}</span>
            <h1 className={styles.heroTitle}>{about.headline}</h1>
            <p className={styles.heroLead}>{about.lead}</p>
            <div className={styles.heroActions}>
              <Button to="/services" variant="onDarkPrimary">
                <span>Explore what we build</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button to="/contact" variant="onDarkSecondary">
                <span>Tell us your challenge</span>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Opening manifesto & brand emblem */}
      <section className="section surface-white">
        <Container>
          <div className={styles.storyGrid}>
            <Reveal className={styles.proseStack}>
              <Badge tone="cerulean" dot>
                {brand.shortTag}
              </Badge>
              <p className={styles.proseLead}>{about.storyIntro}</p>
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx} className={styles.proseParagraph}>
                  {paragraph}
                </p>
              ))}
              <div className={styles.heroActions}>
                <Button to="/projects" variant="primary">
                  <span>See our projects</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
                <Button to="/team" variant="secondary">
                  <span>How our 3-person team works</span>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className={styles.brandShowcaseCard} data-theme="dark">
                <img
                  src={logoImg}
                  alt={brand.logoAlt}
                  width="200"
                  height="196"
                  className={styles.brandShowcaseImg}
                />
                <span className={styles.brandShowcaseTag}>{brand.shortTag}</span>
                <p className={styles.brandShowcaseCaption}>
                  <strong>{brand.name}</strong> — closing the gap between outdated
                  business workflows and modern, adaptable software.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Four-chapter storytelling timeline */}
      <section className="section surface-mist">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="The narrative"
              title="From everyday business struggles to modern, changeable systems."
              description="Here is the story of what we noticed inside real operations—and how we approach fixing the gaps left by older technology."
            />
          </Reveal>

          <ol className={styles.storyTimeline} role="list">
            {about.storyChapters.map((item, idx) => (
              <Reveal key={item.chapter} as="li" delay={idx * 65}>
                <article
                  className={`${styles.chapterCard} ${
                    TONE_MAP[item.accent] || styles.toneCerulean
                  }`}
                >
                  <div className={styles.chapterMetaCol}>
                    <span className={styles.chapterNumber}>0{idx + 1}</span>
                    <Badge tone={item.accent} dot>
                      {item.label}
                    </Badge>
                    <span className={styles.chapterEyebrow}>{item.chapter}</span>
                  </div>

                  <div className={styles.chapterBodyCol}>
                    <h3 className={styles.chapterTitle}>{item.title}</h3>
                    <blockquote className={styles.chapterQuote}>
                      “{item.pullQuote}”
                    </blockquote>
                    <div className={styles.chapterProse}>
                      {item.body.map((text, pIdx) => (
                        <p key={pIdx} className={styles.proseParagraph}>
                          {text}
                        </p>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Old rigid systems vs the Levosys way */}
      <section className="section surface-dark" data-theme="dark">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Bridging the gap"
              title="Moving past rigid, outdated tools."
              description="Why businesses shift from legacy workarounds to scalable, adaptable software built around how they actually operate."
              dark
            />
          </Reveal>

          <div className={styles.contrastList}>
            {about.contrastComparison.map((row, idx) => (
              <Reveal key={row.topic} delay={idx * 55}>
                <article className={styles.contrastRow}>
                  <div className={styles.contrastTopic}>
                    <span className="mono-index" style={{ color: 'var(--color-brand-sky)' }}>
                      0{idx + 1}
                    </span>
                    <h3 className={styles.contrastTopicTitle}>{row.topic}</h3>
                  </div>

                  <div className={styles.contrastOld}>
                    <span className={styles.contrastTagOld}>
                      <MinusCircle size={14} aria-hidden="true" />
                      <span>Older approach</span>
                    </span>
                    <p className={styles.contrastText}>{row.legacy}</p>
                  </div>

                  <div className={styles.contrastNew}>
                    <span className={styles.contrastTagNew}>
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>The Levosys way</span>
                    </span>
                    <p className={styles.contrastTextStrong}>{row.levosys}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Guiding principles */}
      <section className="section surface-white">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="How we solve it"
              title="Four principles behind every build."
              description="Practical thinking that keeps our software usable today and ready to adapt tomorrow."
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
        <section className="section surface-mist">
          <Container>
            <Reveal>
              <SectionHeader
                eyebrow="Direction"
                title="Mission, vision & values"
                description="The compass behind how we partner with businesses and build adaptable technology."
              />
            </Reveal>
            <div className="grid-3">
              {about.mission ? (
                <Reveal delay={0}>
                  <article className={`${styles.infoCard} ${styles.toneCerulean}`}>
                    <span className={styles.infoIndex}>01 · Purpose</span>
                    <h3 className={styles.infoTitle}>Our Mission</h3>
                    <p className={styles.infoDesc}>{about.mission}</p>
                  </article>
                </Reveal>
              ) : null}
              {about.vision ? (
                <Reveal delay={60}>
                  <article className={`${styles.infoCard} ${styles.toneTeal}`}>
                    <span className={styles.infoIndex}>02 · Horizon</span>
                    <h3 className={styles.infoTitle}>Our Vision</h3>
                    <p className={styles.infoDesc}>{about.vision}</p>
                  </article>
                </Reveal>
              ) : null}
              {about.values.length > 0 ? (
                <Reveal delay={120}>
                  <article className={`${styles.infoCard} ${styles.toneIndigo}`}>
                    <span className={styles.infoIndex}>03 · Standards</span>
                    <h3 className={styles.infoTitle}>Our Values</h3>
                    <ul className={styles.outcomeList}>
                      {about.values.map((val) => (
                        <li key={val}>{val}</li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ) : null}
            </div>
          </Container>
        </section>
      ) : null}

      <section className={`section ${hasCultureStatements ? 'surface-white' : 'surface-mist'}`}>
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

      <ContactCtaBand
        mistBackground={hasCultureStatements}
        heading="Ready to replace slow workarounds with something better?"
      />
    </>
  );
}

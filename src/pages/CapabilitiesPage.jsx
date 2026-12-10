import { ArrowRight, Info } from 'lucide-react';
import { capabilitiesData } from '../data/capabilities';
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
};

export function CapabilitiesPage() {
  const hasAnyConfirmedTech = capabilitiesData.technologySlots.some(
    (slot) => slot.items.length > 0
  );

  return (
    <>
      <PageMeta
        title="Capabilities"
        description="Discover how Levosys approaches business requirements, solution scoping, design, and software delivery across web, mobile, desktop, ERP, and POS."
      />

      <section className="page-hero-band" data-theme="dark">
        <Container>
          <div className={styles.heroCopy}>
            <span className={styles.heroEyebrow}>{capabilitiesData.eyebrow}</span>
            <h1 className={styles.heroTitle}>{capabilitiesData.headline}</h1>
            <p className={styles.heroLead}>{capabilitiesData.lead}</p>
            <div className={styles.heroActions}>
              <Button to="/projects" variant="onDarkPrimary">
                <span>View relevant work</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button to="/services" variant="onDarkSecondary">
                <span>Explore services</span>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="section surface-white">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Delivery process"
              title="From business problem to working solution."
              description="Rather than starting with assumptions or over-engineered templates, we follow a straightforward four-stage path."
            />
          </Reveal>

          <ol className="grid-2 list-reset" role="list">
            {capabilitiesData.deliveryApproach.map((stage, idx) => (
              <Reveal key={stage.step} as="li" delay={idx * 55}>
                <article
                  className={`${styles.infoCard} ${
                    TONE_MAP[stage.accent] || styles.toneCerulean
                  }`}
                >
                  <span className={styles.infoIndex}>STAGE {stage.step}</span>
                  <h3 className={styles.infoTitle}>{stage.title}</h3>
                  <p className={styles.infoDesc}>{stage.description}</p>
                </article>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section surface-mist">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Solution areas"
              title="Broad capability across key business touchpoints."
              description="We align each project with the platforms and workflows that best suit your team and customers."
            />
          </Reveal>

          <div className="grid-2">
            {capabilitiesData.solutionDomains.map((domain, idx) => (
              <Reveal key={domain.id} delay={idx * 55}>
                <article
                  className={`${styles.infoCard} ${
                    TONE_MAP[domain.accent] || styles.toneCerulean
                  }`}
                >
                  <span className={styles.infoIndex}>0{idx + 1}</span>
                  <h3 className={styles.infoTitle}>{domain.title}</h3>
                  <p className={styles.infoDesc}>{domain.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section surface-white">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Technical stack"
              title="Platforms & technologies"
              description="We select practical, appropriate tools based on each client’s exact business requirements and long-term maintainability."
            />
          </Reveal>

          {!hasAnyConfirmedTech ? (
            <div className={styles.noticeBar}>
              <Info size={18} className={styles.noticeIcon} aria-hidden="true" />
              <p>
                Detailed technology listings are being finalised and will be published
                here as confirmed by Levosys. To ask about a specific platform, stack, or
                integration requirement, please contact us directly.
              </p>
            </div>
          ) : null}

          <div className="grid-2">
            {capabilitiesData.technologySlots.map((slot, idx) => {
              const populated = slot.items.length > 0;
              return (
                <Reveal key={slot.id} delay={idx * 50}>
                  <article
                    className={`${styles.slotCard} ${
                      populated ? styles.slotPopulated : ''
                    } ${TONE_MAP[slot.accent] || styles.toneCerulean}`}
                  >
                    <div className={styles.slotHeader}>
                      <h3 className={styles.infoTitle}>{slot.category}</h3>
                      {slot.description ? (
                        <p className={styles.slotDesc}>{slot.description}</p>
                      ) : null}
                    </div>
                    {populated ? (
                      <div className={styles.tagWrap}>
                        {slot.items.map((tech) => (
                          <Badge key={tech} tone={slot.accent || 'cerulean'}>
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <p className={styles.slotNote}>
                        Confirmed technologies for this category are available on request
                        and will be updated once published.
                      </p>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <ContactCtaBand mistBackground />
    </>
  );
}

import { ArrowRight, ShieldCheck } from 'lucide-react';
import { teamMembers, teamOverview } from '../data/team';
import { PageMeta } from '../components/common/PageMeta';
import { Container } from '../components/common/Container';
import { SectionHeader } from '../components/common/SectionHeader';
import { Button } from '../components/common/Button';
import { Reveal } from '../components/common/Reveal';
import { TeamCard } from '../components/team/TeamCard';
import { ContactCtaBand } from '../components/common/ContactCtaBand';
import styles from './Pages.module.css';

const TONE_MAP = {
  cerulean: styles.toneCerulean,
  teal: styles.toneTeal,
  indigo: styles.toneIndigo,
};

export function TeamPage() {
  return (
    <>
      <PageMeta
        title="Our Team"
        description="Three minds working as one focused team behind Levosys — uniting business discovery, scalable engineering, and hands-on delivery."
      />

      <section className="page-hero-band" data-theme="dark">
        <Container>
          <div className={styles.heroCopy}>
            <span className={styles.heroEyebrow}>{teamOverview.eyebrow}</span>
            <h1 className={styles.heroTitle}>{teamOverview.headline}</h1>
            <p className={styles.heroLead}>{teamOverview.lead}</p>
            <div className={styles.heroActions}>
              <Button to="/contact" variant="onDarkPrimary">
                <span>Work with our team</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button to="/about" variant="onDarkSecondary">
                <span>Read our story</span>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="section surface-white">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="How the three of us collaborate"
              title="Known by the work we build together."
              description="Across every project, our three-person collective covers discovery, engineering, and delivery side by side."
            />
          </Reveal>

          {/* Clean connected 3-node collective strip (zero photos / zero names) */}
          <Reveal>
            <div className={styles.collectiveBanner}>
              <div className={styles.collectiveNodes} aria-hidden="true">
                <span className={styles.collectiveNode}>01</span>
                <span className={styles.collectiveConnector} />
                <span className={styles.collectiveNode}>02</span>
                <span className={styles.collectiveConnector} />
                <span className={styles.collectiveNode}>03</span>
              </div>
              <div className={styles.collectiveCopy}>
                <span className={styles.collectiveLabel}>
                  <ShieldCheck size={15} aria-hidden="true" />
                  <span>Direct · Private · Work-first</span>
                </span>
                <p className={styles.infoDesc}>{teamOverview.privacyNote}</p>
              </div>
            </div>
          </Reveal>

          <div className="grid-3">
            {teamMembers.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 65}>
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section surface-mist">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Why a tight team works better"
              title="Direct access from first question to working system."
              description="Staying compact keeps communication clear, decisions fast, and accountability right where it belongs."
            />
          </Reveal>
          <div className="grid-3">
            {teamOverview.collectiveTraits.map((item, idx) => (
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

      <ContactCtaBand heading="Speak straight to the three people building your system." />
    </>
  );
}

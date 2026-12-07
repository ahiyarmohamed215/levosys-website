import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { teamMembers } from '../data/team';
import { PageMeta } from '../components/common/PageMeta';
import { Container } from '../components/common/Container';
import { SectionHeader } from '../components/common/SectionHeader';
import { Button } from '../components/common/Button';
import { Reveal } from '../components/common/Reveal';
import { TeamCard } from '../components/team/TeamCard';
import { ContactCtaBand } from '../components/common/ContactCtaBand';
import styles from './Pages.module.css';

const TEAM_ADVANTAGES = [
  {
    index: '01',
    title: 'Direct communication',
    description:
      'Speak directly with the people scoping, designing, and developing your project rather than through multiple account layers.',
    accent: styles.toneCerulean,
  },
  {
    index: '02',
    title: 'Shared project understanding',
    description:
      'Every team member stays closely aligned on your business requirements and priorities from first conversation through rollout.',
    accent: styles.toneTeal,
  },
  {
    index: '03',
    title: 'Focused accountability',
    description:
      'A compact three-person team keeps decisions practical, clear, and responsive to real business feedback.',
    accent: styles.toneIndigo,
  },
];

export function TeamPage() {
  const allPending = teamMembers.every((member) => !member.isPublished);

  return (
    <>
      <PageMeta
        title="Our Team"
        description="Meet the three-person team behind Levosys — practical technology solutions for growing businesses."
      />

      <section className="page-hero-band" data-theme="dark">
        <Container>
          <div className={styles.breadcrumb}>
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Our Team</span>
          </div>
          <div className={styles.heroCopy}>
            <span className={styles.heroEyebrow}>Our team</span>
            <h1 className={styles.heroTitle}>A focused three-person team.</h1>
            <p className={styles.heroLead}>
              Levosys currently brings together three people dedicated to building
              practical, dependable technology solutions for businesses.
            </p>
            <div className={styles.heroActions}>
              <Button to="/contact" variant="onDarkPrimary">
                <span>Contact the team</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="section surface-white">
        <Container>
          <SectionHeader
            eyebrow="Team profiles"
            title="The three people behind Levosys"
            description="Individual profiles are updated directly once each team member’s approved details and portrait are published."
          />

          {allPending ? (
            <div className={styles.noticeBar}>
              <Info size={18} className={styles.noticeIcon} aria-hidden="true" />
              <p>
                Individual names, roles, biographies, and portraits are intentionally
                withheld until approved for public display. Three dedicated profile slots
                are reserved below.
              </p>
            </div>
          ) : null}

          <div className="grid-3">
            {teamMembers.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 60}>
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
              eyebrow="Why a focused team"
              title="Close collaboration from start to launch."
            />
          </Reveal>
          <div className="grid-3">
            {TEAM_ADVANTAGES.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 55}>
                <article className={`${styles.infoCard} ${item.accent}`}>
                  <span className={styles.infoIndex}>{item.index}</span>
                  <h3 className={styles.infoTitle}>{item.title}</h3>
                  <p className={styles.infoDesc}>{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ContactCtaBand heading="Ready to speak directly with the team?" />
    </>
  );
}

import {
  ArrowRight,
  Building2,
  Globe,
  Package,
  Store,
  UserCheck,
} from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { services } from '../data/services';
import { projects } from '../data/projects';
import { capabilitiesData } from '../data/capabilities';
import { teamMembers } from '../data/team';
import { PageMeta } from '../components/common/PageMeta';
import { Container } from '../components/common/Container';
import { SectionHeader } from '../components/common/SectionHeader';
import { Button } from '../components/common/Button';
import { Reveal } from '../components/common/Reveal';
import { ContactCtaBand } from '../components/common/ContactCtaBand';
import { HeroSection } from '../components/hero/HeroSection';
import { TechMarquee } from '../components/home/TechMarquee';
import { LiveGuideSection } from '../components/home/LiveGuideSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { ServiceCard } from '../components/services/ServiceCard';
import { ProjectCard } from '../components/projects/ProjectCard';
import { TeamCard } from '../components/team/TeamCard';
import homeStyles from './HomePage.module.css';
import pageStyles from './Pages.module.css';

const AUDIENCE_ICONS = {
  sme: Building2,
  'sole-traders': UserCheck,
  wholesalers: Package,
  retail: Store,
  online: Globe,
};

const CAP_BAR_CLASSES = {
  cerulean: homeStyles.capBarCerulean,
  cyan: homeStyles.capBarCyan,
  teal: homeStyles.capBarTeal,
  indigo: homeStyles.capBarIndigo,
};

export function HomePage() {
  return (
    <>
      <PageMeta isHome />

      <HeroSection />

      <TechMarquee />

      {/* Company statement & target customers */}
      <section className="section surface-white">
        <Container>
          <div className={homeStyles.statementLayout}>
            <Reveal className={homeStyles.statementSticky}>
              <span className={homeStyles.eyebrow}>Who we partner with</span>
              <h2 className={homeStyles.statementHeading}>
                Technology shaped around how your business actually runs.
              </h2>
              <p className={homeStyles.statementBody}>
                {siteContent.brand.name} is a practical technology partner—not only for
                websites, but for day-to-day operational software and custom digital tools.
                We work directly with business owners and teams to understand real needs
                and deliver appropriate solutions.
              </p>
              <Button to="/about" variant="secondary">
                <span>About Levosys</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </Reveal>

            <ul className={homeStyles.audienceGrid} role="list">
              {siteContent.targetCustomers.map((segment, index) => {
                const Icon = AUDIENCE_ICONS[segment.id] || Building2;
                const isLastOdd =
                  siteContent.targetCustomers.length % 2 === 1 &&
                  index === siteContent.targetCustomers.length - 1;
                return (
                  <Reveal
                    key={segment.id}
                    as="li"
                    delay={index * 55}
                    className={isLastOdd ? homeStyles.audienceWide : ''}
                  >
                    <div
                      className={`${homeStyles.audienceCard} ${
                        homeStyles[segment.accent] || homeStyles.cerulean
                      }`}
                    >
                      <span className={homeStyles.audienceIcon} aria-hidden="true">
                        <Icon size={20} />
                      </span>
                      <div>
                        <h3 className={homeStyles.audienceTitle}>{segment.title}</h3>
                        <p className={homeStyles.audienceSummary}>{segment.summary}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </Container>
      </section>

      {/* Service highlights */}
      <section className="section surface-mist">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Services"
              title="Digital solutions across web, operations, and custom software."
              description="Six focused service categories designed to help businesses solve customer-facing and operational challenges."
              action={
                <Button to="/services" variant="primary">
                  <span>All services</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              }
            />
          </Reveal>

          <div className="grid-3">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 50}>
                <ServiceCard service={service} compact />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Selected projects */}
      <section className="section surface-white">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Selected work"
              title="Real projects across varied business sectors."
              description="From retail and automotive websites to surf services and ERP software for auto-parts distribution."
              action={
                <Button to="/projects" variant="secondary">
                  <span>Explore projects</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              }
            />
          </Reveal>

          <div
            className={`${pageStyles.portfolioGrid} ${pageStyles.portfolioGridBalanced}`}
          >
            {projects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 55}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Capabilities snapshot */}
      <section className="section surface-dark" data-theme="dark">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="How we work"
              title="Structured delivery grounded in business requirements."
              description="We begin by understanding the problem before selecting the platform, keeping scope practical and clear at every stage."
              dark
              action={
                <Button to="/capabilities" variant="onDarkSecondary">
                  <span>Our capabilities</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              }
            />
          </Reveal>

          <ol className={homeStyles.capGrid} role="list">
            {capabilitiesData.deliveryApproach.map((item, index) => (
              <Reveal key={item.step} as="li" delay={index * 60}>
                <div
                  className={`${homeStyles.capCard} ${
                    CAP_BAR_CLASSES[item.accent] || homeStyles.capBarCerulean
                  }`}
                >
                  <span className={homeStyles.capStep}>STEP {item.step}</span>
                  <h3 className={homeStyles.capTitle}>{item.title}</h3>
                  <p className={homeStyles.capDesc}>{item.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={180}>
            <div className={homeStyles.capFooterNote}>
              <span>
                Need to know how we would approach a specific workflow or platform
                requirement?
              </span>
              <Button to="/capabilities" variant="onDarkGhost" size="sm">
                <span>View full capabilities</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Interactive conversational guide speaking directly to the visitor */}
      <LiveGuideSection />

      {/* Verified client reviews (once approved) or honest Q&A trust cards */}
      <TestimonialsSection />

      {/* Team teaser */}
      <section className="section surface-white">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Our team"
              title="Three minds. One focused team."
              description="No agency layers—work straight with the three people handling business discovery, engineering, and delivery."
              action={
                <Button to="/team" variant="secondary">
                  <span>How we work together</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              }
            />
          </Reveal>

          <div className="grid-3">
            {teamMembers.map((member, index) => (
              <Reveal key={member.id} delay={index * 60}>
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ContactCtaBand mistBackground />
    </>
  );
}

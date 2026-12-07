import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  Globe,
  Layers,
  Monitor,
  ScanBarcode,
  Smartphone,
} from 'lucide-react';
import { services } from '../data/services';
import { PageMeta } from '../components/common/PageMeta';
import { Container } from '../components/common/Container';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Reveal } from '../components/common/Reveal';
import { ContactCtaBand } from '../components/common/ContactCtaBand';
import styles from './Pages.module.css';

const ICON_MAP = {
  Globe,
  Layers,
  ScanBarcode,
  Smartphone,
  Monitor,
  Code2,
};

const TONE_MAP = {
  cerulean: styles.toneCerulean,
  cyan: styles.toneCyan,
  teal: styles.toneTeal,
  indigo: styles.toneIndigo,
  amber: styles.toneAmber,
  coral: styles.toneCoral,
};

export function ServicesPage() {
  return (
    <>
      <PageMeta
        title="Services"
        description="Explore Levosys services: website development, ERP systems, POS systems, mobile applications, desktop applications, and custom software solutions."
      />

      <section className="page-hero-band" data-theme="dark">
        <Container>
          <div className={styles.breadcrumb}>
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Services</span>
          </div>
          <div className={styles.heroCopy}>
            <span className={styles.heroEyebrow}>Services</span>
            <h1 className={styles.heroTitle}>
              Practical technology services tailored to each business.
            </h1>
            <p className={styles.heroLead}>
              Whether you need a trustworthy online presence or dedicated business
              management software, we scope each solution around the problem you want to
              solve.
            </p>
            <nav aria-label="Service categories" className={styles.jumpBar}>
              {services.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className={styles.jumpLink}
                >
                  <span className="mono-index">{service.index}</span>
                  <span>{service.shortTitle}</span>
                </a>
              ))}
            </nav>
          </div>
        </Container>
      </section>

      <section className="section surface-mist">
        <Container>
          <div className={styles.serviceDetailList}>
            {services.map((service) => {
              const Icon = ICON_MAP[service.icon] || Layers;
              return (
                <Reveal key={service.id}>
                  <article
                    id={service.id}
                    className={`${styles.serviceDetailCard} ${
                      TONE_MAP[service.accent] || styles.toneCerulean
                    }`}
                  >
                    <div>
                      <div className={styles.serviceDetailHead}>
                        <span className={styles.serviceDetailIcon} aria-hidden="true">
                          <Icon size={24} />
                        </span>
                        <Badge tone={service.accent}>Service {service.index}</Badge>
                      </div>
                      <h2 className={styles.serviceDetailTitle}>{service.title}</h2>
                      <p className={styles.proseParagraph}>{service.description}</p>
                      <div style={{ marginBlockStart: '1.35rem' }}>
                        <Button to="/contact" variant="primary" size="sm">
                          <span>
                            Discuss {service.shortTitle.toLowerCase()}
                          </span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </Button>
                      </div>
                    </div>

                    <div className={styles.serviceAside}>
                      <div>
                        <span className={styles.asideLabel}>
                          Business problem addressed
                        </span>
                        <p className={styles.asideText}>{service.problemSolved}</p>
                      </div>
                      <div>
                        <span className={styles.asideLabel}>Relevant for</span>
                        <div className={styles.tagWrap}>
                          {service.idealFor.map((group) => (
                            <Badge key={group} tone="neutral">
                              {group}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="section-compact surface-white">
        <Container>
          <div className={styles.briefCard}>
            <div>
              <h2 className={styles.detailHeading}>
                Not sure which solution fits best?
              </h2>
              <p className={styles.infoDesc} style={{ marginBlockStart: '0.5rem' }}>
                Explore how we scope business requirements on our Capabilities page, or
                review examples of real projects delivered across different industries.
              </p>
            </div>
            <div className={styles.heroActions} style={{ alignItems: 'center' }}>
              <Button to="/capabilities" variant="secondary">
                <span>View Capabilities</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button to="/projects" variant="primary">
                <span>Browse Projects</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <ContactCtaBand
        mistBackground
        heading="Discuss a business requirement with Levosys."
      />
    </>
  );
}

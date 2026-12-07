import { ArrowRight, Calendar, Info } from 'lucide-react';
import { legalMeta, privacyPolicy } from '../data/legal';
import { PageMeta } from '../components/common/PageMeta';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import { Reveal } from '../components/common/Reveal';
import pageStyles from './Pages.module.css';
import styles from './SupportPages.module.css';

const TONE_MAP = {
  cerulean: styles.toneCerulean,
  teal: styles.toneTeal,
  indigo: styles.toneIndigo,
  amber: styles.toneAmber,
};

export function PrivacyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Policy"
        description="Plain-English Privacy Policy explaining how the Levosys public website handles enquiry details, browser storage, Google Fonts, and external links."
      />

      <section className="page-hero-band" data-theme="dark">
        <Container>
          <div className={pageStyles.heroCopy}>
            <span className={pageStyles.heroEyebrow}>{privacyPolicy.eyebrow}</span>
            <h1 className={pageStyles.heroTitle}>{privacyPolicy.title}</h1>
            <p className={pageStyles.heroLead}>{privacyPolicy.lead}</p>
            <span className={styles.updatedChip}>
              <Calendar size={13} aria-hidden="true" />
              <span>Last updated: {legalMeta.lastUpdated}</span>
            </span>
          </div>
        </Container>
      </section>

      <section className="section surface-white">
        <Container>
          {legalMeta.isDraftNoticeVisible ? (
            <div className={pageStyles.noticeBar}>
              <Info size={18} className={pageStyles.noticeIcon} aria-hidden="true" />
              <p>{legalMeta.draftNotice}</p>
            </div>
          ) : null}

          <div className={styles.highlightGrid}>
            {privacyPolicy.highlights.map((item) => (
              <div
                key={item.label}
                className={`${styles.highlightCard} ${
                  TONE_MAP[item.accent] || styles.toneCerulean
                }`}
              >
                <span className={styles.highlightLabel}>{item.label}</span>
                <strong className={styles.highlightValue}>{item.value}</strong>
                <p className={styles.highlightDetail}>{item.detail}</p>
              </div>
            ))}
          </div>

          <div className={styles.legalLayout}>
            <nav className={styles.tocCard} aria-label="Privacy policy sections">
              <p className={styles.tocTitle}>On this page</p>
              <ol className={styles.tocList}>
                {privacyPolicy.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className={styles.tocLink}>
                      <span className={styles.tocNum}>{section.number}</span>
                      <span>{section.heading}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div>
              <div className={styles.clauseList}>
                {privacyPolicy.sections.map((section) => (
                  <Reveal key={section.id}>
                    <article id={section.id} className={styles.clauseCard}>
                      <div className={styles.clauseHead}>
                        <span className={styles.clauseNum}>{section.number}</span>
                        <h2 className={styles.clauseTitle}>{section.heading}</h2>
                      </div>
                      {section.paragraphs.map((text, idx) => (
                        <p key={idx} className={styles.clauseText}>
                          {text}
                        </p>
                      ))}
                    </article>
                  </Reveal>
                ))}
              </div>

              <div className={styles.legalCrossNav}>
                <span>Also review our Terms &amp; Conditions or contact us directly.</span>
                <div className={pageStyles.heroActions} style={{ marginBlockStart: 0 }}>
                  <Button to="/terms" variant="secondary" size="sm">
                    <span>Terms &amp; Conditions</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Button>
                  <Button to="/contact" variant="primary" size="sm">
                    <span>Contact Levosys</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

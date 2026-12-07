import { ArrowRight, Calendar, Info } from 'lucide-react';
import { legalMeta, termsAndConditions } from '../data/legal';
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

export function TermsPage() {
  return (
    <>
      <PageMeta
        title="Terms & Conditions"
        description="Terms & Conditions for using the Levosys public website and how separate written client project agreements operate."
      />

      <section className="page-hero-band" data-theme="dark">
        <Container>
          <div className={pageStyles.heroCopy}>
            <span className={pageStyles.heroEyebrow}>{termsAndConditions.eyebrow}</span>
            <h1 className={pageStyles.heroTitle}>{termsAndConditions.title}</h1>
            <p className={pageStyles.heroLead}>{termsAndConditions.lead}</p>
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
            {termsAndConditions.highlights.map((item) => (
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
            <nav className={styles.tocCard} aria-label="Terms sections">
              <p className={styles.tocTitle}>On this page</p>
              <ol className={styles.tocList}>
                {termsAndConditions.sections.map((section) => (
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
                {termsAndConditions.sections.map((section) => (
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
                <span>Looking for privacy details or have questions?</span>
                <div className={pageStyles.heroActions} style={{ marginBlockStart: 0 }}>
                  <Button to="/privacy" variant="secondary" size="sm">
                    <span>Privacy Policy</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Button>
                  <Button to="/faq" variant="secondary" size="sm">
                    <span>Read FAQ</span>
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

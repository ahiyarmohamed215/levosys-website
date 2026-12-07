import { useEffect, useId, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, MessageCircle, Send } from 'lucide-react';
import { faqCategories, faqItems } from '../data/faq';
import { siteContent } from '../data/siteContent';
import { PageMeta } from '../components/common/PageMeta';
import { Container } from '../components/common/Container';
import { SectionHeader } from '../components/common/SectionHeader';
import { Button } from '../components/common/Button';
import { Reveal } from '../components/common/Reveal';
import { ContactCtaBand } from '../components/common/ContactCtaBand';
import pageStyles from './Pages.module.css';
import styles from './SupportPages.module.css';

const TONE_MAP = {
  cerulean: styles.toneCerulean,
  teal: styles.toneTeal,
  indigo: styles.toneIndigo,
  amber: styles.toneAmber,
  coral: styles.toneCoral,
  cyan: styles.toneCyan,
};

export function FaqPage() {
  const { hash } = useLocation();
  const askInputId = useId();
  const [activeCategory, setActiveCategory] = useState('All');
  const [openIds, setOpenIds] = useState(() => new Set([faqItems[0].id]));
  const [customQuestion, setCustomQuestion] = useState('');

  // Auto-open and scroll to any linked #faq-id (e.g. from Home Q&A cards)
  useEffect(() => {
    if (!hash) return;
    const targetId = hash.slice(1);
    const match = faqItems.find((item) => item.id === targetId);
    if (!match) return;
    setActiveCategory('All');
    setOpenIds((prev) => new Set([...prev, match.id]));
    window.requestAnimationFrame(() => {
      document.getElementById(match.id)?.scrollIntoView({ behavior: 'auto' });
    });
  }, [hash]);

  const counts = useMemo(() => {
    const map = { All: faqItems.length };
    faqCategories.forEach((cat) => {
      if (cat !== 'All') {
        map[cat] = faqItems.filter((item) => item.category === cat).length;
      }
    });
    return map;
  }, []);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return faqItems;
    return faqItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const allVisibleOpen =
    visibleItems.length > 0 && visibleItems.every((item) => openIds.has(item.id));

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleToggleAll = () => {
    if (allVisibleOpen) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(visibleItems.map((item) => item.id)));
    }
  };

  const handleAskSubmit = (event) => {
    event.preventDefault();
    const cleaned = customQuestion.trim();
    const text = cleaned
      ? `Hello Levosys! I have a question: ${cleaned}`
      : 'Hello Levosys! I have a question about working together.';
    const url = `${siteContent.contact.whatsappHref}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <PageMeta
        title="FAQ"
        description="Honest answers to the most common questions business owners ask Levosys about solving real problems, reliability, response speed, scalability, pricing, and getting started."
      />

      <section className="page-hero-band" data-theme="dark">
        <Container>
          <div className={pageStyles.heroCopy}>
            <span className={pageStyles.heroEyebrow}>Frequently Asked Questions</span>
            <h1 className={pageStyles.heroTitle}>
              Real questions business owners ask before starting.
            </h1>
            <p className={pageStyles.heroLead}>
              Clear, honest answers on whether we can solve your exact problem, how we
              prevent recurring issues, how fast we respond to changes, and how our
              solutions grow with you.
            </p>
            <div className={pageStyles.heroActions}>
              <Button to="/contact" variant="onDarkPrimary">
                <span>Send a WhatsApp brief</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button to="/services" variant="onDarkSecondary">
                <span>Explore services</span>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="section surface-mist">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Browse answers"
              title="Pick a topic or open any question."
              description="Everything answered in plain language—no vague buzzwords or hidden surprises."
            />
          </Reveal>

          <div className={styles.toolbar}>
            <div
              className={styles.filterRow}
              role="group"
              aria-label="Filter questions by topic"
            >
              {faqCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={styles.filterBtn}
                  aria-pressed={cat === activeCategory}
                  onClick={() => setActiveCategory(cat)}
                >
                  <span>{cat}</span>
                  <span className={styles.filterCount}>{counts[cat] ?? 0}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className={styles.expandAllBtn}
              onClick={handleToggleAll}
            >
              {allVisibleOpen ? 'Collapse all' : 'Expand all'}
            </button>
          </div>

          <p className="visually-hidden" aria-live="polite">
            Showing {visibleItems.length} of {faqItems.length} questions
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}.
          </p>

          <div className={styles.faqList}>
            {visibleItems.map((item, idx) => {
              const isOpen = openIds.has(item.id);
              const btnId = `faq-btn-${item.id}`;
              const panelId = `faq-panel-${item.id}`;
              const numLabel = String(idx + 1).padStart(2, '0');
              const directWa = `${siteContent.contact.whatsappHref}?text=${encodeURIComponent(
                `Hello Levosys! I was reading your FAQ ("${item.question}") and wanted to ask more.`
              )}`;

              return (
                <article
                  key={item.id}
                  id={item.id}
                  className={`${styles.faqItem} ${
                    TONE_MAP[item.accent] || styles.toneCerulean
                  } ${isOpen ? styles.faqItemOpen : ''}`}
                >
                  <h3 className={styles.faqHeading}>
                    <button
                      type="button"
                      id={btnId}
                      className={styles.faqTrigger}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                    >
                      <span className={styles.faqTriggerText}>
                        <span className={styles.faqMeta}>
                          <span className={styles.faqNum}>{numLabel}</span>
                          <span className={styles.faqCatPill}>{item.category}</span>
                        </span>
                        <span className={styles.faqQuestion}>{item.question}</span>
                      </span>
                      <span className={styles.faqChevron} aria-hidden="true">
                        <ChevronDown size={18} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    hidden={!isOpen}
                    className={styles.faqPanel}
                  >
                    {item.answer.map((paragraph, pIdx) => (
                      <p key={pIdx} className={styles.faqAnswer}>
                        {paragraph}
                      </p>
                    ))}
                    <a
                      href={directWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.faqInlineAction}
                    >
                      <MessageCircle size={14} aria-hidden="true" />
                      <span>Ask us more about this on WhatsApp</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <Reveal>
            <div className={styles.askBox} data-theme="dark">
              <div>
                <h2 className={styles.askTitle}>Didn’t find your question?</h2>
                <p className={styles.askDesc}>
                  Type your question below and send it straight to our WhatsApp (
                  {siteContent.contact.whatsappDisplay}). You’ll speak directly with our
                  three-person team.
                </p>
              </div>
              <form className={styles.askForm} onSubmit={handleAskSubmit}>
                <label htmlFor={askInputId} className={styles.askLabel}>
                  Your question
                </label>
                <div className={styles.askRow}>
                  <input
                    id={askInputId}
                    type="text"
                    value={customQuestion}
                    onChange={(e) => setCustomQuestion(e.target.value)}
                    placeholder="e.g. Can you build a custom POS for wholesale + retail?"
                    className={styles.askInput}
                  />
                  <Button type="submit" variant="onDarkPrimary" size="md">
                    <Send size={15} aria-hidden="true" />
                    <span>Ask on WhatsApp</span>
                  </Button>
                </div>
              </form>
            </div>
          </Reveal>
        </Container>
      </section>

      <ContactCtaBand heading="Ready to walk through your business needs?" />
    </>
  );
}

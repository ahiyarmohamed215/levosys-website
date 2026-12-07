import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { PageMeta } from '../components/common/PageMeta';
import { Container } from '../components/common/Container';
import { SectionHeader } from '../components/common/SectionHeader';
import { Button } from '../components/common/Button';
import { Reveal } from '../components/common/Reveal';
import styles from './Pages.module.css';

const BRIEF_POINTS = [
  'A brief overview of your business (for example: retail, wholesale/distribution, automotive, services, or online store).',
  'The main challenge you want to address or goal you want to achieve.',
  'The type of solution you are considering—website, ERP, POS, mobile app, desktop app, or custom software.',
  'Any helpful references, existing website links, or preferred timeline.',
];

export function ContactPage() {
  const { contact } = siteContent;
  const [copiedKey, setCopiedKey] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  const handleCopy = async (key, value, label) => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(value);
        setCopiedKey(key);
        setStatusMessage(`${label} copied to clipboard.`);
        window.setTimeout(() => {
          setCopiedKey((current) => (current === key ? null : current));
        }, 2400);
      } else {
        setStatusMessage(`Copy not supported automatically. Value: ${value}`);
      }
    } catch {
      setStatusMessage(`Could not copy automatically. Please select ${value}.`);
    }
  };

  return (
    <>
      <PageMeta
        title="Contact"
        description="Contact Levosys directly via email, telephone, or WhatsApp to discuss websites, ERP, POS, mobile apps, desktop apps, or custom software."
      />

      <section className="page-hero-band" data-theme="dark">
        <Container>
          <div className={styles.breadcrumb}>
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Contact</span>
          </div>
          <div className={styles.heroCopy}>
            <span className={styles.heroEyebrow}>Contact Levosys</span>
            <h1 className={styles.heroTitle}>Let’s talk about your business needs.</h1>
            <p className={styles.heroLead}>
              Reach our team directly via WhatsApp, telephone, or email. No long intake
              portals—just a straightforward conversation about what you want to build or
              improve.
            </p>
          </div>
        </Container>
      </section>

      <section className="section surface-mist">
        <Container>
          <SectionHeader
            eyebrow="Direct channels"
            title="Choose the contact method that suits you best."
          />

          {/* Single polite live region for clipboard copy confirmation */}
          <p className="visually-hidden" aria-live="polite" aria-atomic="true">
            {statusMessage}
          </p>

          <div className="grid-3">
            {/* WhatsApp */}
            <Reveal delay={0}>
              <article className={`${styles.contactCard} ${styles.toneTeal}`}>
                <span className={styles.serviceDetailIcon} aria-hidden="true">
                  <MessageCircle size={24} />
                </span>
                <span className={styles.infoIndex}>Fastest messaging</span>
                <h3 className={styles.infoTitle}>WhatsApp</h3>
                <p className={styles.infoDesc}>
                  Start a direct chat with Levosys to share your requirements or arrange a
                  quick call.
                </p>
                <p className={styles.contactValue}>{contact.whatsappDisplay}</p>
                <div className={styles.contactActions}>
                  <Button href={contact.whatsappHref} external variant="whatsapp" size="sm">
                    <span>Open WhatsApp</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </Button>
                  <button
                    type="button"
                    className={styles.copyBtn}
                    onClick={() =>
                      handleCopy('wa', contact.whatsappNumberIntl, 'WhatsApp number')
                    }
                  >
                    {copiedKey === 'wa' ? (
                      <>
                        <Check size={14} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" />
                        <span>
                          Copy <span className="visually-hidden">WhatsApp number</span>
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            </Reveal>

            {/* Phone */}
            <Reveal delay={60}>
              <article className={`${styles.contactCard} ${styles.toneCerulean}`}>
                <span className={styles.serviceDetailIcon} aria-hidden="true">
                  <Phone size={24} />
                </span>
                <span className={styles.infoIndex}>Direct voice call</span>
                <h3 className={styles.infoTitle}>Telephone</h3>
                <p className={styles.infoDesc}>
                  Call us directly to walk through your project idea, timeline, or
                  operational workflow.
                </p>
                <p className={styles.contactValue}>{contact.phoneDisplay}</p>
                <div className={styles.contactActions}>
                  <Button href={contact.phoneHref} variant="primary" size="sm">
                    <Phone size={14} aria-hidden="true" />
                    <span>Call Now</span>
                  </Button>
                  <button
                    type="button"
                    className={styles.copyBtn}
                    onClick={() => handleCopy('phone', contact.phoneRaw, 'Phone number')}
                  >
                    {copiedKey === 'phone' ? (
                      <>
                        <Check size={14} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" />
                        <span>
                          Copy <span className="visually-hidden">phone number</span>
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            </Reveal>

            {/* Email */}
            <Reveal delay={120}>
              <article className={`${styles.contactCard} ${styles.toneIndigo}`}>
                <span className={styles.serviceDetailIcon} aria-hidden="true">
                  <Mail size={24} />
                </span>
                <span className={styles.infoIndex}>Written enquiries</span>
                <h3 className={styles.infoTitle}>Email</h3>
                <p className={styles.infoDesc}>
                  Ideal for sending detailed project summaries, requirements documents, or
                  questions.
                </p>
                <p className={styles.contactValue}>{contact.email}</p>
                <div className={styles.contactActions}>
                  <Button href={contact.emailHref} variant="brand" size="sm">
                    <Mail size={14} aria-hidden="true" />
                    <span>Send Email</span>
                  </Button>
                  <button
                    type="button"
                    className={styles.copyBtn}
                    onClick={() => handleCopy('email', contact.email, 'Email address')}
                  >
                    {copiedKey === 'email' ? (
                      <>
                        <Check size={14} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" />
                        <span>
                          Copy <span className="visually-hidden">email address</span>
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            </Reveal>
          </div>

          {contact.domainVerified ? (
            <div style={{ marginBlockStart: '1.5rem' }}>
              <article className={`${styles.infoCard} ${styles.toneCyan}`}>
                <div className={styles.serviceDetailHead} style={{ marginBlockEnd: 0 }}>
                  <span className={styles.serviceDetailIcon} aria-hidden="true">
                    <Globe size={20} />
                  </span>
                  <div>
                    <span className={styles.infoIndex}>Official website</span>
                    <p className={styles.contactValue}>
                      <a
                        href={`https://${contact.domain}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.metaExternal}
                      >
                        <span>{contact.domain}</span>
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    </p>
                  </div>
                </div>
              </article>
            </div>
          ) : null}
        </Container>
      </section>

      <section className="section surface-white">
        <Container>
          <Reveal>
            <div className={styles.briefCard}>
              <div>
                <SectionHeader
                  eyebrow="Helpful tip"
                  title="What to share when reaching out"
                  description="You do not need a technical specification to contact us. A few practical details help us respond clearly."
                  className=""
                />
              </div>

              <ul className={styles.checkList} role="list">
                {BRIEF_POINTS.map((point) => (
                  <li key={point} className={styles.checkItem}>
                    <CheckCircle2
                      size={19}
                      className={styles.checkIcon}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

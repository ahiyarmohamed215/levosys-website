import { useId, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { PageMeta } from '../components/common/PageMeta';
import { Container } from '../components/common/Container';
import { SectionHeader } from '../components/common/SectionHeader';
import { Button } from '../components/common/Button';
import { Reveal } from '../components/common/Reveal';
import styles from './Pages.module.css';

const INITIAL_FORM = {
  name: '',
  businessName: '',
  phone: '',
  businessType: '',
  services: [],
  stage: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!values.businessType) {
    errors.businessType = 'Please choose the closest business type.';
  }
  if (values.services.length === 0) {
    errors.services = 'Please select at least one service or solution area.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message =
      'Please share a short summary of your challenge or goal (at least 10 characters).';
  }
  return errors;
}

function buildWhatsAppMessage(values) {
  const lines = [
    'Hello Levosys, I would like to discuss a business solution.',
    '',
    `*Name:* ${values.name.trim()}`,
  ];

  if (values.businessName.trim()) {
    lines.push(`*Business:* ${values.businessName.trim()}`);
  }
  if (values.phone.trim()) {
    lines.push(`*Phone / WhatsApp:* ${values.phone.trim()}`);
  }
  if (values.businessType) {
    lines.push(`*Business Type:* ${values.businessType}`);
  }
  if (values.services.length > 0) {
    lines.push(`*Service(s) Needed:* ${values.services.join(', ')}`);
  }
  if (values.stage) {
    lines.push(`*Current Stage:* ${values.stage}`);
  }

  lines.push('', '*Challenge / Goal:*', values.message.trim());
  return lines.join('\n');
}

function buildPlainEmailBody(values) {
  return buildWhatsAppMessage(values).replaceAll('*', '');
}

export function ContactPage() {
  const { contact } = siteContent;
  const { businessTypes, serviceChoices, currentStages } = contact.enquiryOptions;

  const idPrefix = useId();
  const nameRef = useRef(null);
  const businessTypeRef = useRef(null);
  const firstServiceRef = useRef(null);
  const messageRef = useRef(null);

  const [values, setValues] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState({});
  const [submittedOnce, setSubmittedOnce] = useState(false);
  const [prepared, setPrepared] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  const allErrors = validateForm(values);
  const visibleError = (field) =>
    submittedOnce || touched[field] ? allErrors[field] : undefined;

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
        setStatusMessage(`Automatic copy unavailable. Value: ${value}`);
      }
    } catch {
      setStatusMessage(`Could not copy automatically. Please copy manually.`);
    }
  };

  const handleFieldChange = (field, nextValue) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleToggleService = (service) => {
    setTouched((prev) => ({ ...prev, services: true }));
    setValues((prev) => {
      const exists = prev.services.includes(service);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((item) => item !== service)
          : [...prev.services, service],
      };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedOnce(true);

    const errors = validateForm(values);
    if (Object.keys(errors).length > 0) {
      setStatusMessage('Please complete the highlighted required questions before sending.');
      if (errors.name) nameRef.current?.focus();
      else if (errors.businessType) businessTypeRef.current?.focus();
      else if (errors.services) firstServiceRef.current?.focus();
      else if (errors.message) messageRef.current?.focus();
      return;
    }

    const formattedMessage = buildWhatsAppMessage(values);
    const whatsappUrl = `${contact.whatsappHref}?text=${encodeURIComponent(formattedMessage)}`;
    const emailSubject = encodeURIComponent(
      `New enquiry from ${values.name.trim()}${
        values.businessName.trim() ? ` (${values.businessName.trim()})` : ''
      }`
    );
    const emailBody = encodeURIComponent(buildPlainEmailBody(values));
    const mailtoUrl = `${contact.emailHref}?subject=${emailSubject}&body=${emailBody}`;

    setPrepared({
      text: formattedMessage,
      whatsappUrl,
      mailtoUrl,
    });
    setStatusMessage(
      'Your enquiry message is ready and opening in WhatsApp. Review and tap Send inside WhatsApp.'
    );

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    setValues(INITIAL_FORM);
    setTouched({});
    setSubmittedOnce(false);
    setPrepared(null);
    setStatusMessage('Form cleared.');
  };

  const nameId = `${idPrefix}-name`;
  const nameErrId = `${idPrefix}-name-err`;
  const bizNameId = `${idPrefix}-biz`;
  const phoneId = `${idPrefix}-phone`;
  const bizTypeId = `${idPrefix}-biztype`;
  const bizTypeErrId = `${idPrefix}-biztype-err`;
  const servicesHintId = `${idPrefix}-svc-hint`;
  const servicesErrId = `${idPrefix}-svc-err`;
  const msgId = `${idPrefix}-msg`;
  const msgHintId = `${idPrefix}-msg-hint`;
  const msgErrId = `${idPrefix}-msg-err`;

  return (
    <>
      <PageMeta
        title="Contact"
        description="Answer a few quick questions to send your project enquiry straight to Levosys on WhatsApp, or contact us directly by phone or email."
      />

      <section className="page-hero-band" data-theme="dark">
        <Container>
          <div className={styles.heroCopy}>
            <span className={styles.heroEyebrow}>Contact Levosys</span>
            <h1 className={styles.heroTitle}>Tell us what your business needs.</h1>
            <p className={styles.heroLead}>
              Answer a few quick questions below and send them straight to our WhatsApp
              pre-filled with your details—or reach us directly by phone or email.
            </p>
          </div>
        </Container>
      </section>

      <section className="section surface-mist">
        <Container>
          <SectionHeader
            eyebrow="Quick WhatsApp brief"
            title="Start a focused conversation in under a minute."
            description="No waiting in generic ticket queues—your answers open directly in WhatsApp so you can review and send straight to our team."
          />

          {/* Single polite live region for validation, copy & WhatsApp status updates */}
          <p className="visually-hidden" aria-live="polite" aria-atomic="true">
            {statusMessage}
          </p>

          <div className={styles.enquiryLayout}>
            <Reveal>
              <form
                className={styles.enquiryFormCard}
                onSubmit={handleSubmit}
                noValidate
                aria-label="Project enquiry form for WhatsApp"
              >
                <div className={styles.fieldGrid2}>
                  <div className={styles.fieldGroup}>
                    <label htmlFor={nameId} className={styles.label}>
                      Your name
                      <span className={styles.requiredMark} aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      ref={nameRef}
                      id={nameId}
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      onBlur={() => handleBlur('name')}
                      aria-invalid={visibleError('name') ? 'true' : undefined}
                      aria-describedby={visibleError('name') ? nameErrId : undefined}
                      placeholder="Your full name"
                      className={`${styles.input} ${
                        visibleError('name') ? styles.inputError : ''
                      }`}
                    />
                    {visibleError('name') ? (
                      <span id={nameErrId} className={styles.errorMsg}>
                        {visibleError('name')}
                      </span>
                    ) : null}
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor={bizNameId} className={styles.label}>
                      Business name
                      <span className={styles.optionalTag}>(optional)</span>
                    </label>
                    <input
                      id={bizNameId}
                      type="text"
                      autoComplete="organization"
                      value={values.businessName}
                      onChange={(e) => handleFieldChange('businessName', e.target.value)}
                      placeholder="Your business or shop name"
                      className={styles.input}
                    />
                  </div>
                </div>

                <div className={styles.fieldGrid2}>
                  <div className={styles.fieldGroup}>
                    <label htmlFor={bizTypeId} className={styles.label}>
                      Business type
                      <span className={styles.requiredMark} aria-hidden="true">
                        *
                      </span>
                    </label>
                    <select
                      ref={businessTypeRef}
                      id={bizTypeId}
                      required
                      value={values.businessType}
                      onChange={(e) => handleFieldChange('businessType', e.target.value)}
                      onBlur={() => handleBlur('businessType')}
                      aria-invalid={visibleError('businessType') ? 'true' : undefined}
                      aria-describedby={
                        visibleError('businessType') ? bizTypeErrId : undefined
                      }
                      className={`${styles.select} ${
                        visibleError('businessType') ? styles.inputError : ''
                      }`}
                    >
                      <option value="">Select business type…</option>
                      {businessTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {visibleError('businessType') ? (
                      <span id={bizTypeErrId} className={styles.errorMsg}>
                        {visibleError('businessType')}
                      </span>
                    ) : null}
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor={phoneId} className={styles.label}>
                      Phone / WhatsApp number
                      <span className={styles.optionalTag}>(optional)</span>
                    </label>
                    <input
                      id={phoneId}
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="+94 7X XXX XXXX"
                      className={styles.input}
                    />
                  </div>
                </div>

                <fieldset
                  className={styles.fieldset}
                  aria-describedby={
                    visibleError('services')
                      ? `${servicesHintId} ${servicesErrId}`
                      : servicesHintId
                  }
                >
                  <legend className={styles.legend}>
                    What do you need help with?
                    <span className={styles.requiredMark} aria-hidden="true">
                      *
                    </span>
                  </legend>
                  <span id={servicesHintId} className={styles.hint}>
                    Select one or more solution areas.
                  </span>
                  <div className={styles.choiceGrid}>
                    {serviceChoices.map((service, idx) => {
                      const checked = values.services.includes(service);
                      return (
                        <label key={service} className={styles.choicePill}>
                          <input
                            ref={idx === 0 ? firstServiceRef : undefined}
                            type="checkbox"
                            className={styles.choiceInput}
                            checked={checked}
                            onChange={() => handleToggleService(service)}
                          />
                          {checked ? <Check size={14} aria-hidden="true" /> : null}
                          <span>{service}</span>
                        </label>
                      );
                    })}
                  </div>
                  {visibleError('services') ? (
                    <span id={servicesErrId} className={styles.errorMsg}>
                      {visibleError('services')}
                    </span>
                  ) : null}
                </fieldset>

                <fieldset className={styles.fieldset}>
                  <legend className={styles.legend}>
                    Where is your business right now?
                    <span className={styles.optionalTag}>(optional)</span>
                  </legend>
                  <div className={styles.choiceGrid}>
                    {currentStages.map((stageOption) => {
                      const selected = values.stage === stageOption;
                      return (
                        <label key={stageOption} className={styles.choicePill}>
                          <input
                            type="radio"
                            name={`${idPrefix}-stage`}
                            value={stageOption}
                            className={styles.choiceInput}
                            checked={selected}
                            onChange={() => handleFieldChange('stage', stageOption)}
                          />
                          {selected ? <Check size={14} aria-hidden="true" /> : null}
                          <span>{stageOption}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className={styles.fieldGroup}>
                  <label htmlFor={msgId} className={styles.label}>
                    What challenge or goal should we solve?
                    <span className={styles.requiredMark} aria-hidden="true">
                      *
                    </span>
                  </label>
                  <span id={msgHintId} className={styles.hint}>
                    Briefly describe slow manual tasks, gaps in old software, or the
                    website/system you want to build.
                  </span>
                  <textarea
                    ref={messageRef}
                    id={msgId}
                    required
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    onBlur={() => handleBlur('message')}
                    aria-invalid={visibleError('message') ? 'true' : undefined}
                    aria-describedby={
                      visibleError('message') ? `${msgHintId} ${msgErrId}` : msgHintId
                    }
                    placeholder="e.g. We manage orders and stock manually across spreadsheets and want a faster, cleaner system for our team…"
                    className={`${styles.textarea} ${
                      visibleError('message') ? styles.inputError : ''
                    }`}
                  />
                  {visibleError('message') ? (
                    <span id={msgErrId} className={styles.errorMsg}>
                      {visibleError('message')}
                    </span>
                  ) : null}
                </div>

                <div className={styles.formFooter}>
                  <div className={styles.formSubmitRow}>
                    <Button type="submit" variant="whatsapp" size="lg">
                      <Send size={16} aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </Button>
                    <button type="button" className={styles.copyBtn} onClick={handleReset}>
                      <RotateCcw size={14} aria-hidden="true" />
                      <span>Clear</span>
                    </button>
                  </div>
                  <p className={styles.formDisclaimer}>
                    This opens WhatsApp directly with your formatted answers ready to
                    send to <strong>{contact.whatsappDisplay}</strong>. You can review or
                    edit the message before sending—no data is stored on this site.
                  </p>
                </div>

                {prepared ? (
                  <div className={styles.preparedCard} role="region" aria-label="Prepared WhatsApp message">
                    <span className={styles.preparedTitle}>
                      <CheckCircle2 size={18} aria-hidden="true" />
                      <span>WhatsApp message ready — tap Send inside WhatsApp</span>
                    </span>
                    <pre className={styles.messagePreview}>{prepared.text}</pre>
                    <div className={styles.preparedActions}>
                      <Button
                        href={prepared.whatsappUrl}
                        external
                        variant="whatsapp"
                        size="sm"
                      >
                        <MessageCircle size={14} aria-hidden="true" />
                        <span>Open WhatsApp again</span>
                        <ExternalLink size={13} aria-hidden="true" />
                      </Button>
                      <button
                        type="button"
                        className={styles.copyBtn}
                        onClick={() =>
                          handleCopy('prepared', prepared.text, 'Prepared enquiry message')
                        }
                      >
                        {copiedKey === 'prepared' ? (
                          <>
                            <Check size={14} aria-hidden="true" />
                            <span>Copied message</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} aria-hidden="true" />
                            <span>Copy message</span>
                          </>
                        )}
                      </button>
                      <Button href={prepared.mailtoUrl} variant="secondary" size="sm">
                        <Mail size={14} aria-hidden="true" />
                        <span>Send via Email instead</span>
                      </Button>
                    </div>
                  </div>
                ) : null}
              </form>
            </Reveal>

            {/* Direct contact cards sidebar */}
            <aside className={styles.contactSidebar} aria-label="Direct contact channels">
              <Reveal delay={40}>
                <article className={`${styles.contactCard} ${styles.toneTeal}`}>
                  <span className={styles.infoIndex}>Direct messaging</span>
                  <h3 className={styles.infoTitle}>WhatsApp</h3>
                  <p className={styles.infoDesc}>
                    Prefer to message right away without filling in questions? Open a
                    direct chat.
                  </p>
                  <p className={styles.contactValue}>{contact.whatsappDisplay}</p>
                  <div className={styles.contactActions}>
                    <Button href={contact.whatsappHref} external variant="whatsapp" size="sm">
                      <MessageCircle size={14} aria-hidden="true" />
                      <span>Open WhatsApp</span>
                      <ExternalLink size={13} aria-hidden="true" />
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

              <Reveal delay={90}>
                <article className={`${styles.contactCard} ${styles.toneCerulean}`}>
                  <span className={styles.infoIndex}>Direct voice call</span>
                  <h3 className={styles.infoTitle}>Telephone</h3>
                  <p className={styles.infoDesc}>
                    Call us directly to walk through your current workflow or software
                    requirement.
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

              <Reveal delay={140}>
                <article className={`${styles.contactCard} ${styles.toneIndigo}`}>
                  <span className={styles.infoIndex}>Written enquiries</span>
                  <h3 className={styles.infoTitle}>Email</h3>
                  <p className={styles.infoDesc}>
                    Send detailed summaries, requirement documents, or general questions.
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

              {contact.address ? (
                <Reveal delay={185}>
                  <article className={`${styles.contactCard} ${styles.toneCyan}`}>
                    <span className={styles.infoIndex}>Location</span>
                    <h3 className={styles.infoTitle}>Address</h3>
                    <p className={styles.contactValue}>{contact.address}</p>
                    <div className={styles.contactActions}>
                      <button
                        type="button"
                        className={styles.copyBtn}
                        onClick={() => handleCopy('address', contact.address, 'Address')}
                      >
                        {copiedKey === 'address' ? (
                          <>
                            <Check size={14} aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <MapPin size={14} aria-hidden="true" />
                            <span>
                              Copy <span className="visually-hidden">address</span>
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                </Reveal>
              ) : null}

              {contact.businessHours?.length > 0 ? (
                <Reveal delay={230}>
                  <article className={`${styles.contactCard} ${styles.toneAmber}`}>
                    <span className={styles.infoIndex}>
                      <Clock size={12} aria-hidden="true" className={styles.inlineMetaIcon} />{' '}
                      Availability
                    </span>
                    <h3 className={styles.infoTitle}>Working Hours</h3>
                    <dl className={styles.hoursList}>
                      {contact.businessHours.map((slot) => (
                        <div key={slot.days} className={styles.hoursRow}>
                          <dt className={styles.hoursDays}>{slot.days}</dt>
                          <dd className={styles.hoursTime}>{slot.hours}</dd>
                        </div>
                      ))}
                    </dl>
                  </article>
                </Reveal>
              ) : null}
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}

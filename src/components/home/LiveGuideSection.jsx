import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Pause, Play } from 'lucide-react';
import logoImg from '../../assets/brand/levosys-logo.jpg';
import { siteContent } from '../../data/siteContent';
import { conversationOptions, rotatingQuestions } from '../../data/conversation';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { Reveal } from '../common/Reveal';
import styles from './LiveGuideSection.module.css';

/**
 * Interactive conversational band that speaks directly to visitors and adapts
 * its response based on the business challenge they tap.
 */
export function LiveGuideSection() {
  const reducedMotion = useReducedMotion();
  const [questionIndex, setQuestionIndex] = useState(0);
  const [rotationPaused, setRotationPaused] = useState(false);
  const [selectedId, setSelectedId] = useState(conversationOptions[0].id);

  useEffect(() => {
    if (reducedMotion || rotationPaused) return undefined;
    const timer = window.setInterval(() => {
      setQuestionIndex((prev) => (prev + 1) % rotatingQuestions.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [reducedMotion, rotationPaused]);

  const active =
    conversationOptions.find((item) => item.id === selectedId) ||
    conversationOptions[0];

  const whatsappUrl = `${siteContent.contact.whatsappHref}?text=${encodeURIComponent(
    active.whatsappText
  )}`;

  return (
    <section className="section surface-white">
      <Container>
        <Reveal>
          <div className={styles.card} data-theme="dark">
            <div>
              <div className={styles.topBar}>
                <span className={styles.liveBadge}>
                  <span className={styles.liveDot} aria-hidden="true" />
                  <span>Tell us what brings you here</span>
                </span>
                {!reducedMotion ? (
                  <button
                    type="button"
                    className={styles.pausePromptBtn}
                    onClick={() => setRotationPaused((prev) => !prev)}
                  >
                    {rotationPaused ? (
                      <>
                        <Play size={11} aria-hidden="true" />
                        <span>Resume prompts</span>
                      </>
                    ) : (
                      <>
                        <Pause size={11} aria-hidden="true" />
                        <span>Pause prompts</span>
                      </>
                    )}
                  </button>
                ) : null}
              </div>

              <div className={styles.questionStage}>
                <h2 key={questionIndex} className={`${styles.rotatingTitle} ${styles.questionSwap}`}>
                  {rotatingQuestions[questionIndex]}
                </h2>
              </div>

              <p className={styles.subPrompt}>
                Tap what sounds closest to your business right now—we’ll point you
                straight to how Levosys can help.
              </p>

              <div
                className={styles.pillGroup}
                role="group"
                aria-label="Choose your business situation"
              >
                {conversationOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    className={styles.choiceBtn}
                    aria-pressed={option.id === active.id}
                    onClick={() => setSelectedId(option.id)}
                  >
                    {option.prompt}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.replyCard} aria-live="polite" aria-atomic="true">
              <div className={styles.speakerRow}>
                <span className={styles.avatar}>
                  <img
                    src={logoImg}
                    alt=""
                    aria-hidden="true"
                    width="38"
                    height="38"
                    className={styles.avatarImg}
                  />
                </span>
                <div>
                  <span className={styles.speakerName}>Levosys Team</span>
                  <span className={styles.speakerMeta}>
                    Interactive guide · Direct reply
                  </span>
                </div>
              </div>

              <div key={`u-${active.id}`} className={`${styles.userBubble} ${styles.replySwap}`}>
                “{active.prompt}”
              </div>

              <div
                key={`r-${active.id}`}
                className={`${styles.replyBodyWrap} ${styles.replySwap}`}
              >
                <h3 className={styles.replyHeading}>{active.replyHeading}</h3>
                <p className={styles.replyText}>{active.replyBody}</p>

                {active.relatedProject ? (
                  <Link
                    to={`/projects/${active.relatedProject.slug}`}
                    className={styles.projectChip}
                  >
                    <span>
                      <span className={styles.projectChipLabel}>Related example</span>
                      <strong>{active.relatedProject.name}</strong> ·{' '}
                      {active.relatedProject.type}
                    </span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                ) : null}
              </div>

              <div className={styles.replyActions}>
                <Button href={whatsappUrl} external variant="onDarkPrimary" size="sm">
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>Chat about this on WhatsApp</span>
                </Button>
                <Button to={active.servicePath} variant="onDarkSecondary" size="sm">
                  <span>{active.serviceLabel}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Quote, Star } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import { faqItems } from '../../data/faq';
import { clientPromises, verifiedTestimonials } from '../../data/testimonials';
import { Container } from '../common/Container';
import { SectionHeader } from '../common/SectionHeader';
import { Button } from '../common/Button';
import { Reveal } from '../common/Reveal';
import styles from './TestimonialsSection.module.css';

/**
 * Displays verified, permission-approved client reviews once added to
 * `src/data/testimonials.js` (`isVerified: true`). Until real reviews are
 * added, presents honest conversational Q&A commitment cards—never fake
 * customer quotes, invented names, or fabricated star ratings.
 */
export function TestimonialsSection() {
  const publishedReviews = verifiedTestimonials.filter(
    (item) => item.isVerified && item.quote && item.authorName
  );

  const feedbackWhatsapp = `${siteContent.contact.whatsappHref}?text=${encodeURIComponent(
    'Hello Levosys! I worked with your team and would like to share a client review.'
  )}`;

  if (publishedReviews.length > 0) {
    return (
      <section className="section surface-mist">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Client voices"
              title="What businesses say about working with us."
              description="Verified feedback shared with permission by real Levosys clients."
            />
          </Reveal>

          <div className="grid-3">
            {publishedReviews.map((review, idx) => (
              <Reveal key={review.id} delay={idx * 60}>
                <article
                  className={`${styles.card} ${
                    styles[review.accent] || styles.cerulean
                  }`}
                >
                  <div className={styles.topRow}>
                    {review.projectType ? (
                      <span className={styles.tag}>{review.projectType}</span>
                    ) : null}
                    {typeof review.rating === 'number' ? (
                      <span
                        className={styles.stars}
                        aria-label={`Rated ${review.rating} out of 5`}
                      >
                        {Array.from({ length: Math.min(Math.max(review.rating, 1), 5) }).map(
                          (_, sIdx) => (
                            <Star key={sIdx} size={14} fill="currentColor" aria-hidden="true" />
                          )
                        )}
                      </span>
                    ) : (
                      <Quote size={20} className={styles.quoteIcon} aria-hidden="true" />
                    )}
                  </div>

                  <blockquote className={styles.quote}>“{review.quote}”</blockquote>

                  <div className={styles.authorRow}>
                    <span className={styles.authorName}>{review.authorName}</span>
                    <span className={styles.authorMeta}>
                      {[review.authorRole, review.businessName]
                        .filter(Boolean)
                        .join(' · ')}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="section surface-mist">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Before we start"
            title="Real questions business owners ask us first."
            description="Straightforward answers on solving your exact problem, long-term reliability, response speed, and scaling as you grow. Verified client reviews also appear here as approved."
            action={
              <Button to="/faq" variant="primary">
                <span>View all {faqItems.length} FAQs</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        <div className="grid-2">
          {clientPromises.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 60}>
              <article
                className={`${styles.card} ${styles[item.accent] || styles.cerulean}`}
              >
                <div className={styles.topRow}>
                  <span className={styles.tagGroup}>
                    <span className={styles.numTag}>{item.index}</span>
                    <span className={styles.tag}>{item.tag}</span>
                  </span>
                  <Quote size={19} className={styles.quoteIcon} aria-hidden="true" />
                </div>
                <h3 className={styles.question}>{item.question}</h3>
                <p className={styles.answer}>{item.answer}</p>
                {item.faqId ? (
                  <Link to={`/faq#${item.faqId}`} className={styles.readMoreLink}>
                    <span>
                      Read full answer{' '}
                      <span className="visually-hidden">for {item.tag}</span>
                    </span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <div className={styles.feedbackStrip}>
            <span>
              <strong>Have a different question—or worked with Levosys?</strong> Read the
              full FAQ or send us genuine feedback directly on WhatsApp.
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
              <Button to="/faq" variant="secondary" size="sm">
                <span>Browse FAQ</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Button>
              <Button href={feedbackWhatsapp} external variant="secondary" size="sm">
                <MessageCircle size={15} aria-hidden="true" />
                <span>Share a verified review</span>
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

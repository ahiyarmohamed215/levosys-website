import { ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import { Container } from './Container';
import { Button } from './Button';
import { Reveal } from './Reveal';
import styles from './ContactCtaBand.module.css';

export function ContactCtaBand({
  heading = siteContent.ctaBand.heading,
  description = siteContent.ctaBand.description,
  eyebrow = siteContent.ctaBand.eyebrow,
  mistBackground = false,
  showContactPageLink = true,
}) {
  const { contact } = siteContent;

  return (
    <section className={`${styles.wrapper} ${mistBackground ? styles.mistBg : ''}`}>
      <Container>
        <Reveal>
          <div className={styles.band} data-theme="dark">
            <div className={styles.slashGlow} aria-hidden="true" />
            <div className={styles.content}>
              <span className={styles.eyebrow}>{eyebrow}</span>
              <h2 className={styles.heading}>{heading}</h2>
              <p className={styles.description}>{description}</p>
            </div>
            <div className={styles.actions}>
              <Button href={contact.whatsappHref} external variant="onDarkPrimary" size="lg">
                <MessageCircle size={18} aria-hidden="true" />
                <span>WhatsApp</span>
              </Button>
              <Button href={contact.emailHref} variant="onDarkSecondary" size="lg">
                <Mail size={18} aria-hidden="true" />
                <span>Email Us</span>
              </Button>
              {showContactPageLink ? (
                <Button to="/contact" variant="onDarkGhost" size="lg">
                  <span>All contact options</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Button>
              ) : (
                <Button href={contact.phoneHref} variant="onDarkSecondary" size="lg">
                  <Phone size={18} aria-hidden="true" />
                  <span>Call</span>
                </Button>
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

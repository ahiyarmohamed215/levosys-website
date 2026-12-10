import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import { services } from '../../data/services';
import { Container } from '../common/Container';
import { BrandMark } from './BrandMark';
import styles from './Footer.module.css';

function SocialIcon({ id }) {
  switch (id) {
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-7.6h2.55l.38-2.96H13.5V8.55c0-.86.24-1.44 1.47-1.44h1.57V4.46c-.27-.04-1.2-.12-2.29-.12-2.26 0-3.81 1.38-3.81 3.92v2.18H7.88v2.96h2.56V21h3.06z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.96 1.96 0 1 0 5.29 7.42 1.96 1.96 0 0 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.22 8.22A3.64 3.64 0 0 0 12.92 10.03V8.5H9.56C9.6 9.48 9.56 19.5 9.56 19.5H12.92V13.36C12.92 13.02 12.95 12.69 13.05 12.45A2.08 2.08 0 0 1 14.99 11.06C16.34 11.06 17.06 12.09 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    default:
      return null;
  }
}

export function Footer() {
  const year = new Date().getFullYear();
  const { brand, contact, navigation } = siteContent;

  return (
    <footer className={styles.footer} data-theme="dark">
      <div className={styles.topAccent} aria-hidden="true" />
      <Container>
        <div className={styles.main}>
          <div className={styles.brandCol}>
            <BrandMark showSubtitle size="lg" />
            <p className={styles.proposition}>{brand.coreMessage}</p>
            <p className={styles.teamNote}>{brand.shortTag}</p>
            {contact.socialLinks.length > 0 ? (
              <ul className={styles.socialList} role="list" aria-label="Social media">
                {contact.socialLinks.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialBtn}
                      aria-label={`${brand.name} on ${social.label} (opens in a new tab)`}
                    >
                      <SocialIcon id={social.id} />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <nav aria-label="Footer company">
            <h2 className={styles.colHeading}>Company</h2>
            <ul className={styles.linkList}>
              {navigation.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className={styles.footerLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/faq" className={styles.footerLink}>
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className={styles.footerLink}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Footer services">
            <h2 className={styles.colHeading}>Services</h2>
            <ul className={styles.linkList}>
              {services.map((service) => (
                <li key={service.id}>
                  <Link to={`/services#${service.id}`} className={styles.footerLink}>
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={styles.colHeading}>Direct Contact</h2>
            <ul className={styles.contactList} role="list">
              <li>
                <a href={contact.emailHref} className={styles.contactLink}>
                  <Mail size={16} className={styles.contactIcon} aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
              </li>
              <li>
                <a href={contact.phoneHref} className={styles.contactLink}>
                  <Phone size={16} className={styles.contactIcon} aria-hidden="true" />
                  <span>{contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                >
                  <MessageCircle size={16} className={styles.contactIcon} aria-hidden="true" />
                  <span>WhatsApp: {contact.whatsappDisplay}</span>
                </a>
              </li>
              {contact.address ? (
                <li>
                  <div className={styles.addressItem}>
                    <MapPin size={16} className={styles.contactIcon} aria-hidden="true" />
                    <span>{contact.address}</span>
                  </div>
                </li>
              ) : null}
              {contact.businessHours?.length > 0 ? (
                <li>
                  <div className={styles.addressItem}>
                    <Clock size={16} className={styles.contactIcon} aria-hidden="true" />
                    <div className={styles.hoursBlock}>
                      {contact.businessHours.map((slot) => (
                        <span key={slot.days} className={styles.hoursLine}>
                          <strong>{slot.days}:</strong> {slot.hours}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {year} {brand.name}. All rights reserved.</p>
          <nav className={styles.legalLinks} aria-label="Legal">
            <Link to="/privacy" className={styles.domainLink}>
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/terms" className={styles.domainLink}>
              Terms &amp; Conditions
            </Link>
          </nav>
        </div>
      </Container>
    </footer>
  );
}

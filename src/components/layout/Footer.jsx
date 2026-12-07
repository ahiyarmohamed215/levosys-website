import { Link } from 'react-router-dom';
import { Globe, Mail, MessageCircle, Phone } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import { services } from '../../data/services';
import { Container } from '../common/Container';
import { BrandMark } from './BrandMark';
import styles from './Footer.module.css';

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
              {contact.domainVerified ? (
                <li>
                  <a
                    href={`https://${contact.domain}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactLink}
                  >
                    <Globe size={16} className={styles.contactIcon} aria-hidden="true" />
                    <span>{contact.domain}</span>
                  </a>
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
            {contact.domainVerified ? (
              <>
                <span aria-hidden="true">·</span>
                <a
                  href={`https://${contact.domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.domainLink}
                >
                  {contact.domain}
                </a>
              </>
            ) : null}
          </nav>
        </div>
      </Container>
    </footer>
  );
}

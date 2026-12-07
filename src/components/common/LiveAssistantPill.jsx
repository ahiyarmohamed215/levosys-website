import { useEffect, useId, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone, Send, X } from 'lucide-react';
import logoImg from '../../assets/brand/levosys-logo.jpg';
import { siteContent } from '../../data/siteContent';
import { routeGreetings } from '../../data/conversation';
import styles from './LiveAssistantPill.module.css';

const DISMISS_KEY = 'levosys-assistant-dismissed';

function getGreetingForPath(pathname) {
  if (routeGreetings[pathname]) return routeGreetings[pathname];
  if (pathname.startsWith('/projects/')) {
    return {
      eyebrow: 'Similar goal?',
      message: 'Want a clean system built around your own business like this?',
      ctaLabel: 'Discuss a similar build',
    };
  }
  return routeGreetings['/'];
}

export function LiveAssistantPill() {
  const { pathname } = useLocation();
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.sessionStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  // Hide on Contact page (visitor is already filling out the brief) or once dismissed
  if (dismissed || pathname === '/contact') {
    return null;
  }

  const greeting = getGreetingForPath(pathname);

  const handleDismiss = () => {
    setOpen(false);
    setDismissed(true);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  };

  return (
    <div className={styles.wrap} data-theme="dark">
      {open ? (
        <div
          id={panelId}
          className={styles.panel}
          role="dialog"
          aria-label="Quick help from Levosys"
        >
          <div className={styles.panelHead}>
            <span className={styles.panelWho}>
              <span className={styles.miniAvatar} aria-hidden="true">
                <img src={logoImg} alt="" width="28" height="28" />
              </span>
              <span>{greeting.eyebrow} · Levosys</span>
            </span>
            <button
              type="button"
              className={styles.closeMini}
              onClick={() => setOpen(false)}
              aria-label="Close quick help"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>

          <p className={styles.panelMsg}>{greeting.message}</p>

          <div className={styles.panelLinks}>
            <Link
              to="/contact"
              className={`${styles.panelAction} ${styles.panelActionPrimary}`}
              onClick={() => setOpen(false)}
            >
              <span className={styles.panelActionLeft}>
                <Send size={14} aria-hidden="true" />
                <span>{greeting.ctaLabel}</span>
              </span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <a
              href={siteContent.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.panelAction}
            >
              <span className={styles.panelActionLeft}>
                <MessageCircle size={14} aria-hidden="true" />
                <span>Open WhatsApp chat</span>
              </span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
            <a href={siteContent.contact.phoneHref} className={styles.panelAction}>
              <span className={styles.panelActionLeft}>
                <Phone size={14} aria-hidden="true" />
                <span>Call {siteContent.contact.phoneDisplay}</span>
              </span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : null}

      <div className={styles.pillRow}>
        <button
          type="button"
          className={styles.trigger}
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls={panelId}
        >
          <span className={styles.miniAvatar} aria-hidden="true">
            <img src={logoImg} alt="" width="28" height="28" />
          </span>
          <span className={styles.pulseDot} aria-hidden="true" />
          <span className={styles.desktopCopy}>{greeting.message}</span>
          <span className={styles.mobileCopy}>Ask us</span>
        </button>

        <button
          type="button"
          className={styles.dismissBtn}
          onClick={handleDismiss}
          aria-label="Hide greeting"
        >
          <X size={13} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

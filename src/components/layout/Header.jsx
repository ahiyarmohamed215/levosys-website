import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Mail, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { BrandMark } from './BrandMark';
import styles from './Header.module.css';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialogRef = useRef(null);
  const sheetRef = useRef(null);
  const drawerId = useId();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeDrawer = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setDrawerOpen(false);
  }, []);

  const openDrawer = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      setDrawerOpen(true);
    }
  }, []);

  // Automatically close drawer on route change.
  useEffect(() => {
    closeDrawer();
  }, [pathname, closeDrawer]);

  // Keep aria-expanded synced if closed natively via Escape key.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    const handleClose = () => setDrawerOpen(false);
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, []);

  // Close drawer if viewport expands past desktop breakpoint while open.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 62rem)');
    const handleResize = (event) => {
      if (event.matches) closeDrawer();
    };
    mq.addEventListener('change', handleResize);
    return () => mq.removeEventListener('change', handleResize);
  }, [closeDrawer]);

  const handleBackdropClick = (event) => {
    if (sheetRef.current && !sheetRef.current.contains(event.target)) {
      closeDrawer();
    }
  };

  return (
    <>
      <header
        className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
        data-theme="dark"
      >
        <Container className={styles.inner}>
          <BrandMark />

          <nav className={styles.desktopNav} aria-label="Primary">
            <ul className={styles.navList}>
              {siteContent.navigation.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={styles.navLink}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.desktopAction}>
            <Button to={siteContent.primaryCta.path} variant="onDarkPrimary" size="sm">
              <span>{siteContent.primaryCta.label}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
          </div>

          <button
            type="button"
            className={styles.menuButton}
            onClick={openDrawer}
            aria-expanded={drawerOpen}
            aria-controls={drawerId}
          >
            <Menu size={19} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </Container>
      </header>

      {/* Native top-layer modal <dialog> drawer handles focus containment, inert background, Escape & focus return */}
      <dialog
        ref={dialogRef}
        id={drawerId}
        className="mobile-drawer"
        aria-label="Mobile menu"
        onClick={handleBackdropClick}
        data-theme="dark"
      >
        <div className={styles.drawerLayout}>
          <div ref={sheetRef} className={`${styles.drawerSheet} mobile-drawer-panel`}>
            <div>
              <div className={styles.drawerTop}>
                <BrandMark onClick={closeDrawer} />
                <button
                  type="button"
                  className={styles.closeButton}
                  onClick={closeDrawer}
                  aria-label="Close menu"
                  autoFocus
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile">
                <ul className={styles.drawerList}>
                  {siteContent.navigation.map((item) => (
                    <li key={item.path}>
                      <NavLink
                        to={item.path}
                        end={item.path === '/'}
                        className={styles.drawerLink}
                        onClick={closeDrawer}
                      >
                        <span>{item.label}</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className={styles.drawerFooter}>
              <Button
                to={siteContent.primaryCta.path}
                variant="onDarkPrimary"
                fullWidth
                onClick={closeDrawer}
              >
                <span>{siteContent.primaryCta.label}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>

              <div className={styles.drawerQuickLinks}>
                <a href={siteContent.contact.phoneHref} className={styles.drawerQuickLink}>
                  <Phone size={15} aria-hidden="true" />
                  <span>{siteContent.contact.phoneDisplay}</span>
                </a>
                <a
                  href={siteContent.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.drawerQuickLink}
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>WhatsApp Chat</span>
                </a>
                <a href={siteContent.contact.emailHref} className={styles.drawerQuickLink}>
                  <Mail size={15} aria-hidden="true" />
                  <span>{siteContent.contact.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}

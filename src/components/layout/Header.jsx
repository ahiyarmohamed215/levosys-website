import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Cpu,
  HelpCircle,
  Home,
  Info,
  Layers,
  LayoutGrid,
  Mail,
  MessageCircle,
  Phone,
  Users,
  X,
} from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import { Button } from '../common/Button';
import { BrandMark } from './BrandMark';
import styles from './Header.module.css';

const MOBILE_PRIMARY_TABS = [
  { label: 'Home', path: '/', icon: Home, end: true },
  { label: 'Services', path: '/services', icon: Layers },
  { label: 'About', path: '/about', icon: Info },
  { label: 'Contact', path: '/contact', icon: MessageCircle },
];

const MOBILE_MORE_LINKS = [
  { label: 'Projects', path: '/projects', icon: Briefcase },
  { label: 'Capabilities', path: '/capabilities', icon: Cpu },
  { label: 'Our Team', path: '/team', icon: Users },
  { label: 'FAQ', path: '/faq', icon: HelpCircle },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const dialogRef = useRef(null);
  const sheetCardRef = useRef(null);
  const sheetId = useId();
  const { pathname } = useLocation();

  const isMoreRouteActive = MOBILE_MORE_LINKS.some((item) =>
    pathname === item.path || pathname.startsWith(`${item.path}/`)
  );
  const isContactActive = pathname === '/contact';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeSheet = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setSheetOpen(false);
  }, []);

  const openSheet = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      sheetCardRef.current?.focus({ preventScroll: true });
      setSheetOpen(true);
    }
  }, []);

  useEffect(() => {
    closeSheet();
  }, [pathname, closeSheet]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    const handleClose = () => setSheetOpen(false);
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 62rem)');
    const handleResize = (event) => {
      if (event.matches) closeSheet();
    };
    mq.addEventListener('change', handleResize);
    return () => mq.removeEventListener('change', handleResize);
  }, [closeSheet]);

  const handleBackdropClick = (event) => {
    if (sheetCardRef.current && !sheetCardRef.current.contains(event.target)) {
      closeSheet();
    }
  };

  return (
    <>
      {/* Top Floating Rounded Pill (Full nav dock on desktop, compact brand pill on mobile) */}
      <header
        className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
        data-theme="dark"
      >
        <div className={styles.topPill}>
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
            <Button
              to={siteContent.primaryCta.path}
              variant="onDarkPrimary"
              size="sm"
              className={`${styles.pillCta} ${
                isContactActive ? styles.pillCtaActive : ''
              }`}
              aria-current={isContactActive ? 'page' : undefined}
            >
              <span>{siteContent.primaryCta.label}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
          </div>

          <Link
            to="/contact"
            className={styles.mobileTopCta}
            aria-label="Contact Levosys"
          >
            <span>Talk to us</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Mobile Floating Rounded Bottom App Dock (< 62rem) */}
      <div className={styles.mobileDockWrap} data-theme="dark">
        <nav className={styles.mobileDock} aria-label="Mobile app bar">
          <ul className={styles.dockList}>
            {MOBILE_PRIMARY_TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <li key={tab.path}>
                  <NavLink
                    to={tab.path}
                    end={tab.end}
                    className={styles.dockItem}
                  >
                    <Icon size={19} strokeWidth={2} aria-hidden="true" />
                    <span className={styles.dockLabel}>{tab.label}</span>
                  </NavLink>
                </li>
              );
            })}
            <li>
              <button
                type="button"
                className={styles.dockItem}
                onClick={sheetOpen ? closeSheet : openSheet}
                aria-expanded={sheetOpen}
                aria-controls={sheetId}
                data-active={isMoreRouteActive || sheetOpen ? 'true' : undefined}
              >
                <LayoutGrid size={19} strokeWidth={2} aria-hidden="true" />
                <span className={styles.dockLabel}>More</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Native top-layer modal <dialog> rounded bottom sheet for secondary pages & quick contact */}
      <dialog
        ref={dialogRef}
        id={sheetId}
        className="mobile-sheet"
        aria-label="More pages"
        onClick={handleBackdropClick}
        data-theme="dark"
      >
        <div className={styles.sheetBackdropLayout}>
          <div
            ref={sheetCardRef}
            tabIndex={-1}
            className={`${styles.sheetCard} mobile-sheet-card`}
          >
            <div className={styles.sheetHandle} aria-hidden="true" />

            <div className={styles.sheetHeader}>
              <span className={styles.sheetTitle}>Explore Levosys</span>
              <button
                type="button"
                className={styles.sheetCloseBtn}
                onClick={closeSheet}
                aria-label="Close menu"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Additional pages">
              <ul className={styles.sheetNavList}>
                {MOBILE_MORE_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.path}>
                      <NavLink
                        to={item.path}
                        className={styles.sheetLink}
                        onClick={closeSheet}
                      >
                        <span className={styles.sheetLinkLeft}>
                          <Icon size={18} aria-hidden="true" />
                          <span>{item.label}</span>
                        </span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className={styles.sheetQuickRow}>
              <a
                href={siteContent.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.sheetQuickBtn}
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a href={siteContent.contact.phoneHref} className={styles.sheetQuickBtn}>
                <Phone size={17} aria-hidden="true" />
                <span>Call</span>
              </a>
              <a href={siteContent.contact.emailHref} className={styles.sheetQuickBtn}>
                <Mail size={17} aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}

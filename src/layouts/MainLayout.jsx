import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ScrollToTop } from '../components/common/ScrollToTop';
import { ScrollProgress } from '../components/common/ScrollProgress';
import { LiveAssistantPill } from '../components/common/LiveAssistantPill';
import styles from './MainLayout.module.css';

export function MainLayout() {
  const { pathname } = useLocation();

  return (
    <div className={styles.layout}>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>
      <ScrollProgress />
      <ScrollToTop />
      <Header />
      <main id="main-content" className={styles.main} tabIndex={-1}>
        <div key={pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
      <Footer />
      <LiveAssistantPill />
    </div>
  );
}

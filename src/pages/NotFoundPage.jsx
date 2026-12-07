import { ArrowLeft, Home } from 'lucide-react';
import { PageMeta } from '../components/common/PageMeta';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';
import styles from './Pages.module.css';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found"
        description="The requested page could not be found on the Levosys website."
      />

      <section className={styles.notFound} data-theme="dark">
        <Container>
          <div className={styles.notFoundInner}>
            <span className={styles.notFoundCode} aria-hidden="true">
              404
            </span>
            <h1 className={styles.heroTitle} style={{ fontSize: 'var(--text-3xl)' }}>
              Page not found
            </h1>
            <p className={styles.heroLead} style={{ textAlign: 'center' }}>
              The page you are looking for may have moved or does not exist. Use one of
              the links below to get back on track.
            </p>
            <div className={styles.notFoundLinks}>
              <Button to="/" variant="onDarkPrimary">
                <Home size={16} aria-hidden="true" />
                <span>Go to Home</span>
              </Button>
              <Button to="/services" variant="onDarkSecondary">
                <span>Services</span>
              </Button>
              <Button to="/projects" variant="onDarkSecondary">
                <span>Projects</span>
              </Button>
              <Button to="/contact" variant="onDarkGhost">
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Contact Us</span>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

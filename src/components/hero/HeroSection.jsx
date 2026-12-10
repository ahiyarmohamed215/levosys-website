import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { HeroErrorBoundary } from './HeroErrorBoundary';
import { HeroFallback } from './HeroFallback';
import { loadHeroScene3D } from '../../routes/pageLoaders';
import styles from './HeroSection.module.css';

const HeroScene3D = lazy(loadHeroScene3D);
const DESKTOP_HERO_QUERY = '(min-width: 60rem)';

const SERVICE_TAGS = [
  'Websites',
  'ERP',
  'POS',
  'Mobile Apps',
  'Desktop Apps',
  'Custom Software',
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const webgl = useWebGLSupport();
  const [isDesktopHero, setIsDesktopHero] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(DESKTOP_HERO_QUERY).matches;
  });
  const [sceneFailed, setSceneFailed] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mediaQuery = window.matchMedia(DESKTOP_HERO_QUERY);
    const handleChange = (event) => {
      setIsDesktopHero(event.matches);
      if (!event.matches) {
        setSceneReady(false);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handleFallback = useCallback(() => {
    setSceneFailed(true);
    setSceneReady(false);
  }, []);

  const handleReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const shouldRender3D =
    isDesktopHero && webgl.checked && webgl.supported && !prefersReducedMotion && !sceneFailed;

  // On desktop with WebGL available, wait cleanly for the real 3D canvas instead of flashing the mobile SVG first.
  const shouldRenderFallback =
    !isDesktopHero || prefersReducedMotion || sceneFailed || (webgl.checked && !webgl.supported);

  return (
    <section className={styles.hero} data-theme="dark">
      <div className={styles.gridOverlay} aria-hidden="true" />
      <div className={styles.ambientGlow} aria-hidden="true" />

      <Container className={styles.inner}>
        <div className={styles.copyCol}>
          <span className={styles.eyebrowPill}>
            <span className={styles.eyebrowSlash} aria-hidden="true" />
            <span>{siteContent.brand.shortTag}</span>
          </span>

          <h1 className={styles.headline}>
            Build &amp; run your business{' '}
            <span className={styles.headlineAccent}>smarter and faster.</span>
          </h1>

          <p className={styles.coreMessage}>{siteContent.brand.coreMessage}</p>

          <p className={styles.supporting}>{siteContent.brand.supportingIntro}</p>

          <div className={styles.actions}>
            <Button to="/contact" variant="onDarkPrimary" size="lg">
              <span>Contact Levosys</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <Button to="/projects" variant="onDarkSecondary" size="lg">
              <span>View Projects</span>
            </Button>
            <Button to="/services" variant="onDarkGhost" size="lg">
              <span>Explore Services</span>
            </Button>
          </div>

          <ul className={styles.serviceStrip} role="list" aria-label="Core service areas">
            {SERVICE_TAGS.map((tag) => (
              <li key={tag} className={styles.serviceChip}>
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.visualCol}>
          {shouldRenderFallback ? (
            <div className={styles.fallbackLayer}>
              <HeroFallback />
            </div>
          ) : null}

          {shouldRender3D ? (
            <div
              className={`${styles.sceneLayer} ${sceneReady ? styles.sceneReady : ''}`}
            >
              <HeroErrorBoundary fallback={null} onError={handleFallback}>
                <Suspense fallback={null}>
                  <HeroScene3D
                    onFallback={handleFallback}
                    onReady={handleReady}
                  />
                </Suspense>
              </HeroErrorBoundary>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

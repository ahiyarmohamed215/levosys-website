import { lazy, Suspense, useCallback, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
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
  const [sceneFailed, setSceneFailed] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);

  const handleFallback = useCallback(() => {
    setSceneFailed(true);
    setSceneReady(false);
  }, []);

  const handleReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const shouldRender3D =
    webgl.checked && webgl.supported && !prefersReducedMotion && !sceneFailed;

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
          {/* Static crisp fallback always sits underneath until WebGL paints cleanly */}
          <div
            className={`${styles.fallbackLayer} ${
              shouldRender3D && sceneReady ? styles.fallbackHidden : ''
            }`}
          >
            <HeroFallback />
          </div>

          {shouldRender3D ? (
            <div className={styles.sceneLayer}>
              <HeroErrorBoundary fallback={null} onError={handleFallback}>
                <Suspense fallback={null}>
                  <HeroScene3D
                    paused={motionPaused}
                    onFallback={handleFallback}
                    onReady={handleReady}
                  />
                </Suspense>
              </HeroErrorBoundary>
            </div>
          ) : null}

          {/* WCAG 2.2.2 Pause/Play control (label swaps without aria-pressed) */}
          {shouldRender3D && sceneReady ? (
            <button
              type="button"
              className={styles.motionControl}
              onClick={() => setMotionPaused((prev) => !prev)}
            >
              {motionPaused ? (
                <>
                  <Play size={13} aria-hidden="true" />
                  <span>Play motion</span>
                </>
              ) : (
                <>
                  <Pause size={13} aria-hidden="true" />
                  <span>Pause motion</span>
                </>
              )}
            </button>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

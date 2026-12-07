import { useCallback, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import logoImg from '../../assets/brand/levosys-logo.jpg';
import { siteContent } from '../../data/siteContent';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { preloadAllPages } from '../../routes/pageLoaders';
import styles from './BrandSplash.module.css';

const SPLASH_DURATION_MS = 8500;
// Calm, static (motion-free) hold when OS reduced-motion is enabled so the logo
// still shows cleanly instead of blinking away in < 0.5s. Users can tap Skip anytime.
const REDUCED_MOTION_HOLD_MS = 5000;
const MAX_WAIT_MS = 11000;
const EXIT_TRANSITION_MS = 850;

export function BrandSplash({ onComplete }) {
  const reducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);
  const [percent, setPercent] = useState(0);
  const [status, setStatus] = useState('Loading Levosys…');

  const durationMs = reducedMotion ? REDUCED_MOTION_HOLD_MS : SPLASH_DURATION_MS;

  const beginExit = useCallback(() => {
    setPercent(100);
    setStatus('Welcome to Levosys');
    setExiting((alreadyExiting) => (alreadyExiting ? alreadyExiting : true));
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let cancelled = false;
    let minElapsed = false;
    let assetsReady = false;
    let rafId = 0;
    const startTime = performance.now();

    const tryFinish = () => {
      if (!cancelled && minElapsed && assetsReady) {
        beginExit();
      }
    };

    // Smooth real-time progress synced steadily across the entire hold duration
    const tick = (now) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / durationMs, 1);
      // Gentle ease-in-out so the logo lingers evenly rather than racing to 95%
      const eased =
        ratio < 0.5
          ? 2 * ratio * ratio
          : 1 - Math.pow(-2 * ratio + 2, 2) / 2;
      const nextPct = Math.round(eased * 100);
      setPercent(nextPct);

      if (ratio >= 0.92 && assetsReady) {
        setStatus('Welcome to Levosys');
      } else if (ratio >= 0.62 && assetsReady) {
        setStatus('All pages ready');
      } else if (ratio >= 0.28) {
        setStatus('Preparing pages…');
      }

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        minElapsed = true;
        tryFinish();
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) {
        beginExit();
      }
    }, Math.max(durationMs + 2200, MAX_WAIT_MS));

    preloadAllPages((progress) => {
      if (cancelled) return;
      if (progress >= 0.4 && performance.now() - startTime < durationMs * 0.6) {
        setStatus('Preloading all pages…');
      }
    }).finally(() => {
      assetsReady = true;
      tryFinish();
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [beginExit, durationMs]);

  useEffect(() => {
    if (!exiting) return undefined;
    const unmountTimer = window.setTimeout(() => {
      if (typeof onComplete === 'function') {
        onComplete();
      }
    }, reducedMotion ? 260 : EXIT_TRANSITION_MS);
    return () => window.clearTimeout(unmountTimer);
  }, [exiting, onComplete, reducedMotion]);

  return (
    <div
      className={`${styles.overlay} ${exiting ? styles.exiting : ''}`}
      style={{ '--splash-pct': percent }}
      role="status"
      aria-label="Loading Levosys website"
      data-theme="dark"
    >
      <div className={styles.gridBg} aria-hidden="true" />

      <div className={styles.slashBackdrop} aria-hidden="true">
        <span className={styles.bgBeam} />
        <span className={styles.bgBeamSecondary} />
      </div>

      <div className={styles.center}>
        <div className={styles.emblemWrap} aria-hidden="true">
          <span className={styles.halo} />

          <svg className={styles.ringSvg} viewBox="0 0 260 260">
            <defs>
              <linearGradient id="splash-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2676B5" />
                <stop offset="48%" stopColor="#38BDF8" />
                <stop offset="78%" stopColor="#2DD4BF" />
                <stop offset="100%" stopColor="#FEFEFE" />
              </linearGradient>
            </defs>

            {/* Outer architectural telemetry ring */}
            <g className={styles.outerTelemetry}>
              <circle
                cx="130"
                cy="130"
                r="124"
                fill="none"
                stroke="rgba(189, 211, 234, 0.2)"
                strokeWidth="1"
                strokeDasharray="2 10"
              />
              <circle cx="130" cy="6" r="2.5" fill="#38BDF8" />
              <circle cx="254" cy="130" r="2.5" fill="#FEFEFE" />
              <circle cx="130" cy="254" r="2.5" fill="#2DD4BF" />
              <circle cx="6" cy="130" r="2.5" fill="#81B3D8" />
            </g>

            {/* Mid dashed scanning orbit */}
            <circle
              cx="130"
              cy="130"
              r="112"
              fill="none"
              stroke="rgba(129, 179, 216, 0.28)"
              strokeWidth="1.2"
              strokeDasharray="10 12 3 12"
              className={styles.midDashed}
            />

            {/* Main smooth gradient progress ring (exact pathLength=100) */}
            <circle cx="130" cy="130" r="100" className={styles.progressTrack} />
            <circle
              cx="130"
              cy="130"
              r="100"
              pathLength="100"
              className={styles.progressStroke}
            />

            {/* Fine inner ring framing the logo */}
            <circle cx="130" cy="130" r="89" className={styles.innerHairline} />
          </svg>

          <div className={styles.logoBadge}>
            <img
              src={logoImg}
              alt=""
              width="202"
              height="198"
              decoding="async"
              fetchPriority="high"
              className={styles.logoImg}
            />
            <span className={styles.logoSheen} />
          </div>
        </div>

        <div className={styles.wordmarkGroup}>
          <span className={styles.wordmark}>{siteContent.brand.name}</span>

          <div className={styles.taglineRow}>
            <span className={styles.tagWord1}>Intelligence</span>
            <span className={styles.taglineDot} aria-hidden="true" />
            <span className={styles.tagWord2}>Innovation</span>
            <span className={styles.taglineDot} aria-hidden="true" />
            <span className={styles.tagWord3}>Digital Growth</span>
          </div>

          <p className={styles.coreStatement}>{siteContent.brand.coreMessage}</p>
        </div>

        <div className={styles.barArea}>
          <div className={styles.barTrack} aria-hidden="true">
            <div className={styles.barFill} />
          </div>
          <div className={styles.statusRow}>
            <span>{status}</span>
            <span className={styles.percentText}>{percent}%</span>
          </div>
        </div>
      </div>

      <button type="button" className={styles.skipBtn} onClick={beginExit}>
        <span>Skip intro</span>
        <ArrowRight size={13} aria-hidden="true" />
      </button>
    </div>
  );
}

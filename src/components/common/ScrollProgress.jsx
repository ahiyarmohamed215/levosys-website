import { useEffect, useRef } from 'react';
import styles from './ScrollProgress.module.css';

/**
 * Slim top-edge reading progress bar across every route.
 * Uses native CSS Scroll-Driven Animations where supported, with a passive rAF
 * scroll listener fallback for older browsers.
 */
export function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof CSS === 'undefined' ||
      CSS.supports('animation-timeline: scroll()')
    ) {
      return undefined;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      if (barRef.current) {
        barRef.current.style.setProperty('--scroll-progress', String(progress));
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className={styles.track} aria-hidden="true">
      <div ref={barRef} className={styles.bar} />
    </div>
  );
}

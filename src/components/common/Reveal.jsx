import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import styles from './Reveal.module.css';

export function Reveal({
  children,
  delay = 0,
  variant = 'up',
  className = '',
  as = 'div',
}) {
  const Tag = as;
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(
    () =>
      reducedMotion ||
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    if (reducedMotion || visible) {
      setVisible(true);
      return undefined;
    }

    const node = ref.current;
    if (!node) return undefined;

    let rafId = 0;

    // Elements already in view animate in gracefully on the next frame instead of popping static.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
      rafId = window.requestAnimationFrame(() => {
        rafId = window.requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { rootMargin: '0px 0px -32px 0px', threshold: 0.06 }
    );

    observer.observe(node);

    // Safety timer guarantees content is never left hidden on fast jumps.
    const fallbackTimer = window.setTimeout(() => {
      const check = node.getBoundingClientRect();
      if (check.top < window.innerHeight) {
        setVisible(true);
      }
    }, 900);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, visible]);

  return (
    <Tag
      ref={ref}
      className={`${styles.reveal} ${className}`.trim()}
      data-state={visible ? 'visible' : 'hidden'}
      data-variant={variant}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import styles from './Reveal.module.css';

export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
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

    // Immediately show elements already inside or near the viewport.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { rootMargin: '0px 0px -36px 0px', threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion, visible]);

  return (
    <Tag
      ref={ref}
      className={`${styles.reveal} ${className}`.trim()}
      data-state={visible ? 'visible' : 'hidden'}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

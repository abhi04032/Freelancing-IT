import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion.js';

export function useInView({ threshold = 0.12, once = true } = {}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [isInView, setIsInView] = useState(prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsInView(true);
      return undefined;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (once) observer.unobserve(node);
        } else if (!once) {
          setIsInView(false);
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, once, prefersReducedMotion]);

  return { ref, isInView };
}

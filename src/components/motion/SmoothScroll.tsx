import { useEffect, useCallback, createContext, useContext, ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextType {
  lenis: null;
  scrollTo: (target: string | HTMLElement, offset?: number) => void;
  scrollToTop: (immediate?: boolean) => void;
  stop: () => void;
  start: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextType>({
  lenis: null,
  scrollTo: () => {},
  scrollToTop: () => {},
  stop: () => {},
  start: () => {},
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Uses native browser compositor scrolling (no wheel hijacking or per-frame JS ticker)
 * so Chromium, Brave, and Firefox remain smooth while preserving modal scroll locking and anchor offsets.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;
      const href = target.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        const id = href.slice(1);
        const element = document.getElementById(id);
        if (element) {
          e.preventDefault();
          const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          const top = element.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({
            top: Math.max(0, top),
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
          });
          window.history.pushState(null, '', href);
        }
      }
    };

    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollTo = useCallback((target: string | HTMLElement, offset: number = -80) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  const scrollToTop = useCallback((immediate: boolean = false) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: immediate || prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  const stop = useCallback(() => {
    document.body.style.overflow = 'hidden';
  }, []);

  const start = useCallback(() => {
    document.body.style.overflow = '';
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ lenis: null, scrollTo, scrollToTop, stop, start }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

import { useRef, useEffect, useCallback, ReactNode, MouseEvent } from 'react';

export interface MagneticProps {
  children: ReactNode;
  /** Multiplier applied to pointer distance from element center. */
  strength?: number;
  /** Hard clamp (in px) on horizontal/vertical pull to prevent adjacent elements from overlapping. */
  maxOffset?: number;
  /** Use block-level wrapper for full-width cards and grid/flex items. */
  block?: boolean;
  className?: string;
}

const isCoarsePointer =
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

function clamp(value: number, limit: number): number {
  return Math.max(-limit, Math.min(limit, value));
}

/**
 * Lightweight GPU-composited magnetic pull wrapper without Framer Motion spring overhead.
 */
export function Magnetic({
  children,
  strength = 0.12,
  maxOffset = 4,
  block = false,
  className = '',
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const cachedRect = useRef<DOMRect | null>(null);
  const latestPointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const invalidate = () => {
      cachedRect.current = null;
    };
    window.addEventListener('resize', invalidate, { passive: true });
    window.addEventListener('scroll', invalidate, { passive: true });
    return () => {
      window.removeEventListener('resize', invalidate);
      window.removeEventListener('scroll', invalidate);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (isCoarsePointer || !ref.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    cachedRect.current = ref.current.getBoundingClientRect();
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (isCoarsePointer || !ref.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      latestPointer.current = { x: e.clientX, y: e.clientY };
      if (rafRef.current !== null) return;

      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        const el = ref.current;
        if (!el) return;
        const rect = cachedRect.current ?? el.getBoundingClientRect();
        cachedRect.current = rect;

        const dx = clamp((latestPointer.current.x - (rect.left + rect.width / 2)) * strength, maxOffset);
        const dy = clamp((latestPointer.current.y - (rect.top + rect.height / 2)) * strength, maxOffset);
        el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      });
    },
    [strength, maxOffset]
  );

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    cachedRect.current = null;
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  }, []);

  const layoutClass = block ? 'magnetic-wrap magnetic-wrap--block' : 'magnetic-wrap';

  return (
    <div
      ref={ref}
      className={`${layoutClass} ${className}`.trim()}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}

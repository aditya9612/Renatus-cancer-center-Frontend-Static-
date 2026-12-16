import type { PointerEvent } from 'react';
import { useCallback } from 'react';

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Lightweight pointer-tracking spotlight updater inspired by SpotlightCard.
 * Writes CSS custom properties directly on the hovered surface without triggering
 * React state updates or layout recalculations.
 */
export function useSpotlightPointer<T extends HTMLElement = HTMLElement>() {
  const onPointerMove = useCallback((event: PointerEvent<T>) => {
    if (event.pointerType === 'touch' || typeof window === 'undefined') return;
    if (
      typeof window.matchMedia === 'function' &&
      (!window.matchMedia(FINE_POINTER_QUERY).matches ||
        window.matchMedia(REDUCED_MOTION_QUERY).matches)
    ) {
      return;
    }

    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    target.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    target.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  }, []);

  return { onPointerMove };
}

import { useCallback, useRef, useState } from 'react';

/** Steuert eine waagerechte Bildleiste: Wischen, Pfeile und Direktsprung teilen sich einen Zustand. */
export function useRail(count: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const offsets = () => {
    const rail = ref.current;
    if (!rail) return [];
    const first = (rail.children[0] as HTMLElement | undefined)?.offsetLeft ?? 0;
    return Array.from(rail.children).map((c) => (c as HTMLElement).offsetLeft - first);
  };

  const goTo = useCallback(
    (target: number) => {
      const next = (target + count) % count;
      ref.current?.scrollTo({
        left: offsets()[next],
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
      setIndex(next);
    },
    [count],
  );

  const onScroll = useCallback(() => {
    const rail = ref.current;
    if (!rail) return;
    // Am rechten Rand lässt sich das letzte Bild nicht mehr links anlegen
    if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2) {
      setIndex(count - 1);
      return;
    }
    let nearest = 0;
    offsets().forEach((left, i, all) => {
      if (Math.abs(left - rail.scrollLeft) < Math.abs(all[nearest] - rail.scrollLeft)) nearest = i;
    });
    setIndex(nearest);
  }, [count]);

  return { ref, index, goTo, onScroll };
}

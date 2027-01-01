import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'wouter';

// Jeder Eintrag im Browserverlauf bekommt eine Kennung, zu der die letzte Scrollposition gehört
const STORE = 'scrollPositions';
const restore = (): [string, number][] => {
  try {
    return JSON.parse(sessionStorage.getItem(STORE) ?? '[]');
  } catch {
    return [];
  }
};
const positions = new Map<string, number>(restore());
let current = '';
let wentBack = false;

const jumpTo = (top: number) => window.scrollTo({ top, behavior: 'instant' });

const markEntry = () => {
  current = history.state?.scrollKey ?? '';
  if (current) return;
  current = Math.random().toString(36).slice(2);
  history.replaceState({ ...history.state, scrollKey: current }, '');
};

// Gilt vor wouter, damit beim Seitenwechsel schon feststeht, ob es ein Zurück oder Vor war
window.addEventListener('popstate', () => {
  wentBack = Boolean(history.state?.scrollKey);
});

/**
 * Jede Seite öffnet ganz oben, Zurück und Vor führen an die vorherige Stelle.
 * Ohne das bliebe die Scrollposition der alten Seite stehen, weil der Browser beim Wechsel nicht neu lädt.
 */
export function usePageScroll() {
  const [location] = useLocation();
  const path = useRef(location);

  useLayoutEffect(() => {
    if (path.current !== location) {
      path.current = location;
      markEntry();
      jumpTo(wentBack ? positions.get(current) ?? 0 : 0);
      wentBack = false;
    } else if (!current) {
      // Erster Aufruf: nach dem Neuladen oder der Rückkehr von einer fremden Seite an die alte Stelle
      markEntry();
      const top = positions.get(current);
      if (top) jumpTo(top);
    }
  }, [location]);

  useEffect(() => {
    history.scrollRestoration = 'manual';
    const remember = () => positions.set(current, window.scrollY);
    const save = () => {
      try {
        sessionStorage.setItem(STORE, JSON.stringify(Array.from(positions).slice(-50)));
      } catch {
        // Ohne Speicher beginnt die Seite nach dem Neuladen einfach oben
      }
    };
    // Zurück innerhalb derselben Seite, zum Beispiel nach einem Sprung zu einem Abschnitt
    const withinPage = () => {
      if (window.location.pathname !== path.current) return;
      const known = wentBack;
      wentBack = false;
      markEntry();
      if (known) jumpTo(positions.get(current) ?? 0);
    };
    // Ein Link auf die Seite, die schon offen ist, führt ebenfalls nach oben
    const samePage = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a[href]');
      if (link?.getAttribute('href') === path.current) window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('scroll', remember, { passive: true });
    window.addEventListener('pagehide', save);
    window.addEventListener('popstate', withinPage);
    document.addEventListener('click', samePage);
    return () => {
      window.removeEventListener('scroll', remember);
      window.removeEventListener('pagehide', save);
      window.removeEventListener('popstate', withinPage);
      document.removeEventListener('click', samePage);
    };
  }, []);
}

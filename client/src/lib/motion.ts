import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Nach dem Laden der Schriften verschieben sich Zeilen, deshalb die Auslöser neu vermessen
document.fonts?.ready.then(() => ScrollTrigger.refresh());

export { gsap };

type Build = (root: HTMLElement, desktop: boolean, mouse: boolean) => void;

/**
 * Bewegung für einen Abschnitt. Läuft nur ohne "Bewegung reduzieren" und räumt beim Seiten- oder
 * Sprachwechsel alles wieder auf. Ohne Bewegung zeigt der Abschnitt einfach seinen fertigen Zustand.
 */
export function useMotion<T extends HTMLElement>(build: Build, deps: unknown[] = []) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    mm.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 1024px)', mouse: '(min-width: 1024px) and (pointer: fine)' }, (context) => {
      const { motion, desktop, mouse } = context.conditions as Record<'motion' | 'desktop' | 'mouse', boolean>;
      if (motion) build(root, desktop, mouse);
    });
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}

/** Gemeinsame Bausteine: Überschriften, Bilder und Tiefenwirkung, gesteuert über data-Attribute */
export const reveal: Build = (root, _desktop, mouse) => {
  root.querySelectorAll<HTMLElement>('[data-title]').forEach((title) => {
    gsap.from(title.querySelectorAll('.word > span'), {
      yPercent: 115,
      duration: 0.9,
      ease: 'power4.out',
      stagger: 0.05,
      scrollTrigger: { trigger: title, start: 'top 88%', once: true },
    });
  });

  // Bilder öffnen sich wie ein Fenster, dasselbe Motiv wie beim Titelbild und der Terrasse
  root.querySelectorAll<HTMLElement>('[data-open]').forEach((frame) => {
    gsap.fromTo(
      frame,
      { clipPath: 'inset(16% 14% 16% 14% round 20px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 20px)',
        duration: 1.2,
        ease: 'power4.out',
        clearProps: 'clipPath',
        scrollTrigger: { trigger: frame, start: 'top 82%', once: true },
      },
    );
  });

  // Mit Maus: Das Bild ist höher als sein Rahmen und gleitet beim Scrollen darin
  if (!mouse) return;
  root.querySelectorAll<HTMLElement>('[data-drift]').forEach((img) => {
    gsap.fromTo(
      img,
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });
};

/** Kopfbereich der Unterseiten: Foto setzt sich, Titel und Text kommen nach */
export const heroMotion: Build = (root, _desktop, mouse) => {
  const photo = root.querySelector('[data-hero-photo]');
  if (photo) gsap.from(photo, { scale: 1.1, duration: 1.6, ease: 'power3.out' });
  gsap.from(root.querySelectorAll('h1 .word > span'), { yPercent: 115, duration: 0.9, ease: 'power4.out', stagger: 0.07 });
  gsap.from(root.querySelectorAll('[data-hero-rest]'), {
    autoAlpha: 0,
    y: 16,
    duration: 0.6,
    ease: 'power3.out',
    stagger: 0.08,
    delay: 0.35,
  });
  const depth = root.querySelector('[data-hero-depth]');
  if (depth && mouse) {
    gsap.to(depth, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true } });
  }
};

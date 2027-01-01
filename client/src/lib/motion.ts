import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap };

type Build = (root: HTMLElement, desktop: boolean) => void;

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
    mm.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 1024px)' }, (context) => {
      const { motion, desktop } = context.conditions as { motion: boolean; desktop: boolean };
      if (motion) build(root, desktop);
    });
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}

/** Gemeinsame Bausteine: Überschriften, Bilder und Tiefenwirkung, gesteuert über data-Attribute */
export const reveal: Build = (root) => {
  root.querySelectorAll<HTMLElement>('[data-title]').forEach((title) => {
    gsap.from(title.querySelectorAll('.word > span'), {
      yPercent: 115,
      duration: 0.9,
      ease: 'power4.out',
      stagger: 0.05,
      scrollTrigger: { trigger: title, start: 'top 88%', once: true },
    });
  });

  root.querySelectorAll<HTMLElement>('[data-open]').forEach((frame) => {
    gsap.fromTo(
      frame,
      { clipPath: 'inset(14% 9% 14% 9% round 12px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 12px)',
        duration: 1.1,
        ease: 'power3.out',
        clearProps: 'clipPath',
        scrollTrigger: { trigger: frame, start: 'top 85%', once: true },
      },
    );
  });

  // Das Bild ist höher als sein Rahmen und gleitet beim Scrollen darin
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

/** Startbild: setzt sich beim Laden und bleibt beim Wegscrollen leicht zurück */
export const heroMotion: Build = (root) => {
  const photo = root.querySelector('[data-hero-photo]');
  const words = root.querySelectorAll('h1 .word > span');
  const rest = root.querySelectorAll('[data-hero-rest]');

  gsap.from(photo, { scale: 1.1, duration: 2, ease: 'power3.out' });
  gsap.from(words, { yPercent: 115, duration: 1.1, ease: 'power4.out', stagger: 0.07, delay: 0.15 });
  gsap.from(rest, { autoAlpha: 0, y: 18, duration: 0.7, ease: 'power3.out', stagger: 0.08, delay: 0.55 });

  gsap.to(root.querySelector('[data-hero-depth]'), {
    yPercent: 14,
    ease: 'none',
    scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
  });
};

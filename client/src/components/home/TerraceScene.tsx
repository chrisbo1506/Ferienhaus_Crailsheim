import React from 'react';
import { Link } from 'wouter';
import Photo from '@/components/Photo';
import { useLanguage } from '@/contexts/LanguageContext';
import { gsap, useMotion } from '@/lib/motion';

/** Abend auf der Dachterrasse: Das Foto wächst beim Scrollen vom Fenster auf den ganzen Bildschirm */
const TerraceScene: React.FC = () => {
  const { language } = useLanguage();
  const de = language === 'de';

  const ref = useMotion<HTMLElement>((root, desktop) => {
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top 35%', end: 'bottom bottom', scrub: true },
    });
    tl.fromTo(
      root.querySelector('[data-window]'),
      { clipPath: desktop ? 'inset(16% 32% 30% 32% round 12px)' : 'inset(18% 16% 40% 16% round 12px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 0.68 },
      0,
    )
      .fromTo(root.querySelector('[data-zoom]'), { scale: 1.25 }, { scale: 1, duration: 0.8 }, 0)
      .fromTo(root.querySelector('[data-after]'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.2 }, 0.6)
      .to({}, { duration: 0.2 });
  });

  return (
    <section ref={ref} className="scene relative bg-leaf text-white">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-end overflow-hidden">
        <div data-window="" className="absolute inset-0">
          <div data-zoom="" className="h-full w-full">
            <Photo
              id="w2-dachterrasse-2"
              alt={de ? 'Gedeckter Tisch auf der Dachterrasse bei Sonnenuntergang' : 'Table on the roof terrace at sunset'}
              sizes="max(100vw, 150svh)"
              className="h-full w-full object-cover object-[28%_50%] lg:object-[50%_40%]"
            />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(14_20_16/0.88),rgb(14_20_16/0.35)_45%,transparent_70%)]" />
        </div>
        <div className="wrap relative pb-10 md:pb-14">
          <h2 className="max-w-[16ch] text-[clamp(2.3rem,1rem+5.4vw,6.25rem)] leading-[1.02] tracking-[-0.015em]">
            {de ? 'Große Dachterrasse mit Überdachung' : 'Large covered roof terrace'}
          </h2>
          <div data-after="" className="mt-6 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <p className="max-w-[38rem] text-lg">
              {de
                ? 'Das Highlight von Wohnung 2 ist die große Dachterrasse mit teilweiser Überdachung. Von hier aus haben Sie einen wunderschönen Ausblick und können sowohl sonnige als auch schattige Plätze genießen.'
                : 'The highlight of apartment 2 is the large roof terrace with partial covering. From here you have a beautiful view and can enjoy both sunny and shaded spots.'}
            </p>
            <Link href="/wohnung2" className="btn btn-sun shrink-0">
              {de ? 'Wohnung 2 entdecken' : 'Discover Apartment 2'}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TerraceScene;

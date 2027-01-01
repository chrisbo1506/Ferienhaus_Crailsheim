import React from 'react';
import { Link } from 'wouter';
import Photo from '@/components/Photo';
import { useLanguage } from '@/contexts/LanguageContext';
import { gsap, useMotion } from '@/lib/motion';

/** Abend auf der Dachterrasse: Das Foto wächst mit Maus beim Scrollen auf den ganzen Bildschirm, auf Touch-Geräten steht es ganz und ruhig da */
const TerraceScene: React.FC = () => {
  const { language } = useLanguage();
  const de = language === 'de';

  const ref = useMotion<HTMLElement>((root, _desktop, mouse) => {
    if (!mouse) return;
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top 35%', end: 'bottom bottom', scrub: true },
    });
    tl.fromTo(
      root.querySelector('[data-window]'),
      { clipPath: 'inset(16% 32% 30% 32% round 28px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 0.68 },
      0,
    )
      .fromTo(root.querySelector('[data-zoom]'), { scale: 1.25 }, { scale: 1, duration: 0.8 }, 0)
      .fromTo(root.querySelector('[data-after]'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.2 }, 0.6)
      .to({}, { duration: 0.2 });
  });

  return (
    <section ref={ref} className="scene relative bg-leaf text-white">
      <div className="flex flex-col gap-8 py-12 md:py-16 mouse:sticky mouse:top-0 mouse:h-[100svh] mouse:justify-end mouse:gap-0 mouse:overflow-hidden mouse:py-0">
        <div data-window="" className="wrap relative mouse:absolute mouse:inset-0 mouse:max-w-none mouse:p-0">
          <div data-zoom="" className="h-full w-full">
            <Photo
              id="w2-dachterrasse-2"
              alt={de ? 'Gedeckter Tisch auf der Dachterrasse bei Sonnenuntergang' : 'Table on the roof terrace at sunset'}
              sizes="max(100vw, 150svh)"
              className="mx-auto h-auto max-h-[80svh] w-auto max-w-full rounded-[20px] mouse:h-full mouse:max-h-none mouse:w-full mouse:rounded-none mouse:object-cover mouse:object-[50%_40%]"
            />
          </div>
          <div className="absolute inset-0 hidden mouse:block bg-[linear-gradient(to_top,rgb(14_20_16/0.88),rgb(14_20_16/0.35)_45%,transparent_70%)]" />
        </div>
        <div className="wrap relative mouse:pb-14">
          <h2 className="max-w-[16ch] display">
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

import React from 'react';
import { Link } from 'wouter';
import Photo from '@/components/Photo';
import Words from '@/components/Words';
import { useLanguage } from '@/contexts/LanguageContext';
import { gsap, useMotion } from '@/lib/motion';

/**
 * Titelbild: öffnet sich wie ein Fenster. Am Computer bleibt das Foto stehen, während Text und nächster Abschnitt
 * darüberfahren. Am Handy scrollt alles normal, das Foto nur etwas langsamer.
 */
const Hero: React.FC = () => {
  const { t, language } = useLanguage();
  const de = language === 'de';

  const ref = useMotion<HTMLElement>((root, desktop, mouse) => {
    gsap
      .timeline({ defaults: { ease: 'power4.out' } })
      .fromTo(
        root.querySelector('[data-window]'),
        { clipPath: desktop ? 'inset(20% 24% 26% 24% round 28px)' : 'inset(14% 9% 30% 9% round 24px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.5, ease: 'expo.inOut', clearProps: 'clipPath' },
        0,
      )
      .from(root.querySelector('[data-photo]'), { scale: 1.16, duration: 2.1, ease: 'power3.out' }, 0)
      .from(root.querySelectorAll('h1 .word > span'), { yPercent: 115, duration: 1, stagger: { each: 0.07, ease: 'power1.out' } }, 0.55)
      .from(root.querySelectorAll('[data-rest]'), { autoAlpha: 0, y: 16, duration: 0.6, stagger: 0.1 }, 0.95);

    const scroll = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { start: 0, end: () => window.innerHeight, scrub: true, invalidateOnRefresh: true },
    });
    if (mouse) scroll.to(root.querySelector('[data-depth]'), { scale: 1.1, yPercent: -4 }, 0);
    // Der Text zieht mit dem nächsten Abschnitt nach oben, sonst würde dieser die Knöpfe verdecken
    if (desktop) scroll.to(root.querySelector('[data-copy]'), { y: () => -window.innerHeight }, 0);
  });

  return (
    <section ref={ref} id="uebersicht" className="stage flex min-h-[calc(100svh-var(--head))] flex-col rounded-t-[24px] lg:min-h-[max(100svh,620px)] lg:justify-end lg:rounded-none lg:!sticky lg:top-0">
      {/* Am Handy steht das Foto zwischen Kopfzeile und Text und bekommt den Platz, den beide übrig lassen. So bleibt das Haus samt Dach frei. */}
      <div data-window="" className="relative min-h-[200px] flex-1 landscape:min-h-[300px] lg:!min-h-0 overflow-hidden lg:absolute lg:inset-0">
        <div data-depth="" className="absolute inset-0">
          <div data-photo="" className="h-full w-full">
            <Photo
              id="haus-titel"
              alt={
                de
                  ? 'Ferienhaus in Crailsheim-Roßfeld mit Garten, Eingang und Sitzplatz'
                  : 'Holiday home in Crailsheim-Rossfeld with garden, entrance and seating'
              }
              sizes="max(100vw, 142svh)"
              className="h-full w-full object-cover object-[94%_0%] landscape:object-[50%_24%] lg:object-[50%_24%]"
              eager
            />
          </div>
        </div>
        <div className="stage-shade hidden lg:block" />
      </div>

      <div data-copy="" className="wrap relative isolate [--lap:calc(min(7.1vw,3.5rem)*3.4)] landscape:[--lap:2.3rem] mt-[calc(var(--lap)*-1)] pb-[clamp(1.25rem,4svh,2.5rem)] md:pb-12 lg:mt-0">
        {/* Am Handy steht die Überschrift (drei Zeilen) auf dem Hof. Das Foto blendet über ihre Höhe aus, volles Grün beginnt erst darunter. */}
        <div
          aria-hidden="true"
          className="absolute -top-6 left-1/2 -z-10 h-[calc(var(--lap)+1.5rem)] w-screen -translate-x-1/2 bg-[linear-gradient(to_bottom,transparent,rgb(29_59_44/0.36)_1.5rem,rgb(29_59_44/0.48)_48%,rgb(29_59_44/0.64)_74%,rgb(29_59_44/0.9)_92%,var(--leaf))] lg:hidden"
        />
        {/* Abdunklung wächst mit dem Text, damit er auf jeder Bildschirmhöhe lesbar bleibt */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 -z-10 hidden w-screen -translate-x-1/2 bg-[linear-gradient(to_top,rgb(29_59_44/0.8)_50%,rgb(29_59_44/0.62)_75%,transparent)] lg:-top-28 lg:block"
        />
        <h1 className="[text-shadow:0_1px_8px_rgb(20_40_30/0.5)] lg:[text-shadow:none] text-[min(7.1vw,3.5rem)] leading-[1.12] lg:text-[min(4.9vw,4.7rem)] lg:leading-[1.04] tracking-[-0.015em]">
          <Words text={t('welcome')} />
        </h1>
        <div className="mt-[clamp(0.9rem,3.4svh,1.75rem)] flex flex-col justify-between gap-[clamp(1.1rem,4svh,2.25rem)] lg:mt-6 lg:gap-6 xl:flex-row xl:items-end">
          <div>
            <p data-rest="" className="inline-flex items-baseline gap-2.5 rounded-full bg-leaf-soft px-3.5 py-1 text-[0.95rem] font-semibold md:px-5 md:py-2 md:text-lg">
              <span className="whitespace-nowrap font-['Young_Serif',serif] text-lg font-normal text-sun md:text-2xl">{de ? '10 % Rabatt' : '10% off'}</span>
              {de ? 'ab 4 Wochen' : 'from 4 weeks'}
            </p>
            <p data-rest="" className="mt-[clamp(0.7rem,2.7svh,1.4rem)] whitespace-nowrap text-[min(1.125rem,4.7vw)] font-semibold text-sun md:text-2xl lg:mt-4">
              {de ? 'Ankommen. Wohlfühlen. Zuhause sein.' : 'Arrive. Unwind. Feel at home.'}
            </p>
          </div>
          <div data-rest="" className="flex gap-2 md:gap-3">
            <Link href="/kontakt" className="btn btn-sun whitespace-nowrap flex-auto !px-1 sm:flex-none sm:!px-8 text-[clamp(0.8rem,3.9vw,1.125rem)] md:min-h-[56px]">
              {t('sendInquiry')}
            </Link>
            <Link href="/wohnung1" className="btn btn-line whitespace-nowrap flex-auto !px-1 sm:flex-none sm:!px-5 text-[clamp(0.8rem,3.9vw,1rem)]">
              <span className="sm:hidden">{de ? 'Wohnung 1' : 'Apartment 1'}</span>
              <span className="hidden sm:inline">{t('discoverApartment1')}</span>
            </Link>
            <Link href="/wohnung2" className="btn btn-line whitespace-nowrap flex-auto !px-1 sm:flex-none sm:!px-5 text-[clamp(0.8rem,3.9vw,1rem)]">
              <span className="sm:hidden">{de ? 'Wohnung 2' : 'Apartment 2'}</span>
              <span className="hidden sm:inline">{de ? 'Wohnung 2 entdecken' : 'Discover Apartment 2'}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

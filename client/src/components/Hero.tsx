import React from 'react';
import { Link } from 'wouter';
import Photo from '@/components/Photo';
import Words from '@/components/Words';
import { useLanguage } from '@/contexts/LanguageContext';
import { gsap, useMotion } from '@/lib/motion';

/** Titelbild: öffnet sich wie ein Fenster und bleibt stehen, während der nächste Abschnitt darüberfährt */
const Hero: React.FC = () => {
  const { t, language } = useLanguage();
  const de = language === 'de';

  const ref = useMotion<HTMLElement>((root, desktop) => {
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

    gsap
      .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.parentElement, start: 'top top', end: () => `+=${window.innerHeight}`, scrub: true } })
      .to(root.querySelector('[data-depth]'), { scale: 1.1, yPercent: -4 }, 0)
      .to(root.querySelector('[data-copy]'), { yPercent: -28, autoAlpha: 0.2 }, 0);
  });

  return (
    <section ref={ref} id="uebersicht" className="stage flex min-h-[100svh] flex-col lg:min-h-[max(100svh,620px)] lg:justify-end [@media(min-height:590px)]:!sticky [@media(min-height:590px)]:top-0">
      {/* Am Handy steht das Foto über dem Text und bekommt den Platz, den er übrig lässt. So bleibt das Haus immer frei. */}
      <div data-window="" className="relative min-h-[250px] flex-1 overflow-hidden lg:absolute lg:inset-0">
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
              className="h-full w-full object-cover object-[88%_24%] lg:object-[50%_24%]"
              eager
            />
          </div>
        </div>
        <div className="stage-shade" />
      </div>

      <div data-copy="" className="wrap relative isolate -mt-5 pb-5 md:pb-12 lg:mt-0">
        {/* Abdunklung wächst mit dem Text, damit er auf jeder Bildschirmhöhe lesbar bleibt */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 -z-10 hidden w-screen -translate-x-1/2 bg-[linear-gradient(to_top,rgb(29_59_44/0.8)_50%,rgb(29_59_44/0.62)_75%,transparent)] lg:-top-28 lg:block"
        />
        <h1 className="text-[min(7.7vw,3.75rem)] lg:text-[min(4.9vw,4.7rem)] leading-[1.04] tracking-[-0.015em]">
          <Words text={t('welcome')} />
        </h1>
        <div className="mt-3.5 flex flex-col justify-between gap-4 md:mt-6 md:gap-6 xl:flex-row xl:items-end">
          <div>
            <p data-rest="" className="inline-flex items-baseline gap-2.5 rounded-full bg-leaf-soft px-4 py-1.5 font-semibold md:px-5 md:py-2 md:text-lg">
              <span className="whitespace-nowrap font-['Young_Serif',serif] text-xl font-normal text-sun md:text-2xl">{de ? '10 % Rabatt' : '10% off'}</span>
              {de ? 'ab 4 Wochen' : 'from 4 weeks'}
            </p>
            <p data-rest="" className="mt-2.5 text-lg font-semibold md:mt-4 text-sun md:text-2xl">
              {de ? 'Ankommen. Wohlfühlen. Zuhause sein.' : 'Arrive. Unwind. Feel at home.'}
            </p>
          </div>
          <div data-rest="" className="grid grid-cols-2 gap-2.5 lg:flex lg:gap-3">
            <Link href="/kontakt" className="btn btn-sun col-span-2 min-h-[52px] lg:min-h-[56px] px-8 text-lg">
              {t('sendInquiry')}
            </Link>
            <Link href="/wohnung1" className="btn btn-line whitespace-nowrap !px-1 text-[clamp(0.8rem,3.75vw,1rem)] lg:!px-5">
              {t('discoverApartment1')}
            </Link>
            <Link href="/wohnung2" className="btn btn-line whitespace-nowrap !px-1 text-[clamp(0.8rem,3.75vw,1rem)] lg:!px-5">
              {de ? 'Wohnung 2 entdecken' : 'Discover Apartment 2'}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

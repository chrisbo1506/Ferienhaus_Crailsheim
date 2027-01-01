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
    <section ref={ref} id="uebersicht" className="stage !sticky top-0 flex h-[100svh] min-h-[620px] flex-col justify-end">
      <div data-window="" className="absolute inset-0 overflow-hidden">
        <div data-depth="" className="h-[62%] w-full lg:h-full">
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

      <div data-copy="" className="wrap relative isolate pb-8 md:pb-12">
        {/* Abdunklung wächst mit dem Text, damit er auf jeder Bildschirmhöhe lesbar bleibt */}
        <div
          aria-hidden="true"
          className="absolute -top-20 bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-[linear-gradient(to_top,rgb(29_59_44/0.8)_50%,rgb(29_59_44/0.62)_75%,transparent)] lg:-top-28"
        />
        <h1 className="text-[min(8.5vw,3.75rem)] lg:text-[min(4.9vw,4.7rem)] leading-[1.04] tracking-[-0.015em]">
          <Words text={t('welcome')} />
        </h1>
        <div className="mt-4 flex flex-col justify-between gap-5 md:mt-6 md:gap-6 xl:flex-row xl:items-end">
          <div>
            <p data-rest="" className="inline-flex items-baseline gap-2.5 rounded-full bg-leaf-soft px-4 py-1.5 font-semibold md:px-5 md:py-2 md:text-lg">
              <span className="whitespace-nowrap font-['Young_Serif',serif] text-xl font-normal text-sun md:text-2xl">{de ? '10 % Rabatt' : '10% off'}</span>
              {de ? 'ab 4 Wochen' : 'from 4 weeks'}
            </p>
            <p data-rest="" className="mt-4 text-lg font-semibold text-sun md:text-2xl">
              {de ? 'Ankommen. Wohlfühlen. Zuhause sein.' : 'Arrive. Unwind. Feel at home.'}
            </p>
          </div>
          <div data-rest="" className="grid grid-cols-2 gap-3 lg:flex">
            <Link href="/kontakt" className="btn btn-sun col-span-2 min-h-[56px] px-8 text-lg">
              {t('sendInquiry')}
            </Link>
            <Link href="/wohnung1" className="btn btn-line !px-2 lg:!px-5">
              {t('discoverApartment1')}
            </Link>
            <Link href="/wohnung2" className="btn btn-line !px-2 lg:!px-5">
              {de ? 'Wohnung 2 entdecken' : 'Discover Apartment 2'}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

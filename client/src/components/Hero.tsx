import React from 'react';
import { Link } from 'wouter';
import { BedDouble, CarFront, LucideIcon, PlugZap, Wifi } from 'lucide-react';
import Photo from '@/components/Photo';
import Words from '@/components/Words';
import { useLanguage } from '@/contexts/LanguageContext';
import { gsap, useMotion } from '@/lib/motion';

const Hero: React.FC = () => {
  const { t, language } = useLanguage();
  const de = language === 'de';

  const ref = useMotion<HTMLElement>((root, desktop) => {
    gsap.from(root.querySelector('[data-house]'), { scale: 1.08, duration: 1.8, ease: 'power3.out' });
    gsap.from(root.querySelector('[data-panel]'), { yPercent: desktop ? 30 : 8, duration: 1.1, ease: 'power4.out' });
    gsap.from(root.querySelectorAll('h1 .word > span'), {
      yPercent: 115,
      duration: 0.9,
      ease: 'power4.out',
      stagger: 0.06,
      delay: 0.1,
    });
    gsap.from(root.querySelectorAll('[data-hero-rest]'), {
      autoAlpha: 0,
      y: 16,
      duration: 0.6,
      ease: 'power3.out',
      stagger: 0.07,
      delay: 0.45,
    });
    if (desktop) {
      gsap.to(root.querySelector('[data-depth]'), {
        yPercent: 9,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      });
    }
  });

  const facts: [LucideIcon, string, string][] = [
    [BedDouble, de ? '2 Ferienwohnungen' : '2 apartments', de ? 'mit 3 und 4 Zimmern' : 'with 3 and 4 rooms'],
    [Wifi, de ? 'WLAN für Gäste' : 'Guest WiFi', de ? 'drinnen und auf der Terrasse' : 'inside and on the terrace'],
    [CarFront, de ? 'Private Parkplätze' : 'Private parking', de ? 'auf dem Grundstück' : 'on the property'],
    [PlugZap, de ? 'E-Ladestation' : 'EV charging', de ? 'am Haus, auf Anfrage' : 'at the house, on request'],
  ];

  return (
    <section ref={ref} id="uebersicht" className="overflow-hidden bg-leaf text-white">
      <div className="relative lg:h-[calc(100svh-var(--head)-3rem)] lg:max-h-[940px] lg:min-h-[600px]">
        <div className="h-[88vw] max-h-[52svh] overflow-hidden lg:absolute lg:inset-0 lg:h-auto lg:max-h-none">
          <div data-depth="" className="h-full w-full">
            <div data-house="" className="h-full w-full">
              <Photo
                id="haus-titel"
                alt={
                  de
                    ? 'Ferienhaus in Crailsheim-Roßfeld mit Garten, Eingang und Sitzplatz'
                    : 'Holiday home in Crailsheim-Rossfeld with garden, entrance and seating'
                }
                sizes="(min-width: 1024px) 100vw, 150vw"
                className="h-full w-full object-cover object-[88%_0%] lg:object-[50%_12%]"
                eager
              />
            </div>
          </div>
        </div>

        {/* Grüne Fläche wächst aus dem nächsten Abschnitt ins Foto */}
        <div
          data-panel=""
          className="relative -mt-10 rounded-tr-[48px] bg-leaf px-5 pb-10 pt-9 md:px-8 lg:absolute lg:-bottom-px lg:left-0 lg:mt-0 lg:rounded-tr-[72px] lg:pb-8 lg:pl-[max(2rem,calc((100vw-1320px)/2+2rem))] lg:pr-14 lg:pt-10"
        >
          <div className="lg:w-[30rem]">
            <p data-hero-rest="" className="mb-3 text-lg font-medium text-sun">
              {de ? 'Ankommen. Wohlfühlen. Zuhause sein.' : 'Arrive. Unwind. Feel at home.'}
            </p>
            <h1 className="text-[clamp(2.15rem,1.5rem+1.45vw,2.85rem)] leading-[1.06]">
              <Words text={t('welcome')} />
            </h1>
            <div data-hero-rest="" className="mt-7 grid grid-cols-2 gap-3">
              <Link href="/kontakt" className="btn btn-sun col-span-2 min-h-[56px] text-lg">
                {t('sendInquiry')}
              </Link>
              <Link href="/wohnung1" className="btn btn-line !px-2">
                {t('discoverApartment1')}
              </Link>
              <Link href="/wohnung2" className="btn btn-line !px-2">
                {de ? 'Wohnung 2 entdecken' : 'Discover Apartment 2'}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap relative">
        <ul className="grid grid-cols-1 gap-x-6 gap-y-5 border-t border-white/20 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:py-10">
          {facts.map(([Icon, title, text]) => (
            <li key={title} className="flex items-center gap-4">
              <Icon size={30} strokeWidth={1.6} className="shrink-0 text-sun" aria-hidden="true" />
              <span className="leading-snug">
                <span className="block font-semibold">{title}</span>
                <span className="text-base text-white/80">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Hero;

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
    gsap.from(root.querySelector('[data-house]'), {
      xPercent: desktop ? 7 : 0,
      autoAlpha: 0,
      duration: 1.3,
      ease: 'power3.out',
    });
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
        yPercent: 7,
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
    <section ref={ref} id="uebersicht">
      <div className="relative overflow-hidden bg-[linear-gradient(100deg,#f4f8fa,var(--mist)_55%,#d3e1ea)] lg:flex lg:h-[calc(100svh-var(--head)-2rem)] lg:max-h-[840px] lg:min-h-[620px] lg:items-center">
        <div data-depth="" className="relative h-[76vw] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_82%,transparent)] lg:overflow-visible lg:[mask-image:none] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto">
          <div data-house="" className="absolute right-0 top-0 h-full w-[112vw] lg:static lg:h-[112%] lg:w-auto">
            <Photo
              id="haus-freigestellt"
              alt={
                de
                  ? 'Ferienhaus in Crailsheim-Roßfeld mit Eingang, Sitzplatz und Hof'
                  : 'Holiday home in Crailsheim-Rossfeld with entrance, seating and courtyard'
              }
              sizes="(min-width: 1024px) 960px, 112vw"
              className="h-auto w-full lg:h-full lg:w-auto lg:max-w-none"
              eager
            />
          </div>
        </div>

        <div className="wrap relative pb-20 pt-3 lg:pb-24 lg:pt-6">
          <div className="lg:w-[48%] lg:max-w-[38rem]">
            <p data-hero-rest="" className="mb-3 text-lg font-semibold text-brick">
              {de ? 'Ankommen. Wohlfühlen. Zuhause sein.' : 'Arrive. Unwind. Feel at home.'}
            </p>
            <h1 className="text-[clamp(2.15rem,1rem+3vw,4rem)] leading-[1.06] text-navy">
              <Words text={t('welcome')} />
            </h1>
            <p data-hero-rest="" className="mt-5 max-w-[33rem] text-lg text-ink">
              {t('welcomeText')}
            </p>
            <div data-hero-rest="" className="mt-7 grid max-w-[30rem] grid-cols-2 gap-3">
              <Link href="/kontakt" className="btn btn-brick col-span-2">
                {t('sendInquiry')}
              </Link>
              <Link href="/wohnung1" className="btn btn-line !px-2 text-navy">
                {t('discoverApartment1')}
              </Link>
              <Link href="/wohnung2" className="btn btn-line !px-2 text-navy">
                {de ? 'Wohnung 2 entdecken' : 'Discover Apartment 2'}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap relative -mt-10 lg:-mt-14">
        <ul className="card grid grid-cols-1 gap-x-4 gap-y-5 p-6 sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
          {facts.map(([Icon, title, text]) => (
            <li key={title} className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mist text-navy">
                <Icon size={24} aria-hidden="true" />
              </span>
              <span className="leading-snug">
                <span className="block font-bold text-navy">{title}</span>
                <span className="text-base text-ink-soft">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Hero;

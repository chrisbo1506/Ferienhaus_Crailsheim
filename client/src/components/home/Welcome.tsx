import React from 'react';
import { BedDouble, CarFront, LucideIcon, PlugZap, Wifi } from 'lucide-react';
import Photo from '@/components/Photo';
import { useLanguage } from '@/contexts/LanguageContext';
import { gsap, reveal, useMotion } from '@/lib/motion';

/** Begrüßung: Der Text wird beim Scrollen Wort für Wort hell */
const Welcome: React.FC = () => {
  const { t, language } = useLanguage();
  const de = language === 'de';
  const text = t('welcomeText');

  const facts: [LucideIcon, string, string][] = [
    [BedDouble, de ? '2 Ferienwohnungen' : '2 apartments', de ? 'mit 2 und 3 Schlafzimmern' : 'with 2 and 3 bedrooms'],
    [Wifi, de ? 'WLAN für Gäste' : 'Guest WiFi', de ? 'drinnen und auf der Terrasse' : 'inside and on the terrace'],
    [CarFront, de ? 'Private Parkplätze' : 'Private parking', de ? 'auf dem Grundstück' : 'on the property'],
    [PlugZap, de ? 'E-Ladestation' : 'EV charging', de ? 'am Haus, auf Anfrage' : 'at the house, on request'],
  ];

  const ref = useMotion<HTMLElement>(
    (root, desktop) => {
      reveal(root, desktop);
      const copy = root.querySelector('[data-copy]');
      gsap.fromTo(
        root.querySelectorAll('[data-copy] span'),
        { opacity: 0.22 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.5,
          scrollTrigger: { trigger: copy, start: 'top 78%', end: 'bottom 52%', scrub: true },
        },
      );
      gsap.fromTo(
        root.querySelector('[data-float]'),
        { y: desktop ? 70 : 40 },
        {
          y: desktop ? -70 : -40,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    },
    [language],
  );

  return (
    <section ref={ref} className="relative z-10 overflow-hidden rounded-t-[32px] bg-leaf text-white lg:rounded-t-[56px]">
      <div className="wrap grid grid-cols-12 gap-x-4 gap-y-12 pb-16 pt-20 md:gap-x-8 lg:pb-24 lg:pt-36">
        <div className="col-span-12 lg:col-span-8">
          <p className="sr-only">{text}</p>
          <p
            key={text}
            data-copy=""
            aria-hidden="true"
            className="font-['Young_Serif',serif] text-[clamp(1.7rem,1.1rem+2.3vw,3.4rem)] leading-[1.22] tracking-[-0.01em]"
          >
            {text.split(' ').map((word, i) => (
              <React.Fragment key={i}>
                <span>{word}</span>{' '}
              </React.Fragment>
            ))}
          </p>
        </div>
        <div className="col-span-7 lg:col-span-4 lg:row-span-2 lg:self-start">
          <div data-open="" className="aspect-[2/3] overflow-hidden rounded-[20px]">
            <Photo
              id="w2-eingang"
              alt={de ? 'Sonnenblumen im Eingang von Wohnung 2' : 'Sunflowers in the entrance of apartment 2'}
              sizes="(min-width: 1024px) 660px, 60vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div data-float="" className="col-span-5 self-end lg:col-span-4 lg:col-start-5">
          <Photo
            id="w1-wohnzimmer-4"
            alt={de ? 'Wohnzimmer in Wohnung 1' : 'Living room in apartment 1'}
            sizes="(min-width: 1024px) 420px, 42vw"
            className="h-auto w-full rounded-[20px]"
          />
        </div>
      </div>
      <ul className="wrap grid grid-cols-1 gap-x-8 pb-20 sm:grid-cols-2 lg:grid-cols-4 lg:pb-28">
        {facts.map(([Icon, title, text]) => (
          <li key={title} className="flex items-start gap-4 border-t border-white/25 py-5">
            <Icon size={28} strokeWidth={1.6} className="mt-0.5 shrink-0 text-sun" aria-hidden="true" />
            <span className="leading-snug">
              <span className="block text-lg font-semibold">{title}</span>
              <span className="text-base text-white/80">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Welcome;

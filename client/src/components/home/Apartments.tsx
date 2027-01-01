import React from 'react';
import { Link } from 'wouter';
import { Check } from 'lucide-react';
import Gallery, { RoomImage } from '@/components/Gallery';
import { Title } from '@/components/Words';
import { useLanguage } from '@/contexts/LanguageContext';
import { gsap, reveal, useMotion } from '@/lib/motion';

interface Apartment {
  number: number;
  href: string;
  title: string;
  text: string;
  features: string[];
  images: RoomImage[];
}

/** Die beiden Wohnungen als große Kapitel. Am Desktop schiebt sich Wohnung 2 über Wohnung 1. */
const Apartments: React.FC = () => {
  const { language } = useLanguage();
  const de = language === 'de';

  const ref = useMotion<HTMLElement>(
    (root, desktop) => {
      reveal(root, desktop);
      if (!desktop) return;
      const [first, second] = Array.from(root.querySelectorAll('article'));
      gsap.to(first.querySelector('[data-inner]'), {
        scale: 0.94,
        opacity: 0.4,
        ease: 'none',
        scrollTrigger: { trigger: second, start: 'top bottom', end: 'top 15%', scrub: true },
      });
    },
    [language],
  );

  const apartments: Apartment[] = [
    {
      number: 1,
      href: '/wohnung1',
      title: de ? 'Wohnung 1' : 'Apartment 1',
      text: de
        ? 'Voll ausgestattete 4-Zimmer-Wohnung im Erdgeschoss – ideal für Geschäftsreisende und Feriengäste.'
        : 'Fully equipped 4-room apartment on the ground floor – ideal for business travelers and vacationers.',
      features: de
        ? ['Drei separate Schlafzimmer', 'Voll ausgestattete Küche', 'Gemütlicher Wohnbereich']
        : ['Three separate bedrooms', 'Fully equipped kitchen', 'Cozy living area'],
      images: [
        { src: 'w1-wohnzimmer-4', alt: de ? 'Wohnzimmer' : 'Living room' },
        { src: 'w1-kueche-1', alt: de ? 'Küche' : 'Kitchen' },
        { src: 'w1-eingangsbereich-wohnung', alt: de ? 'Eingangsbereich Wohnung 1' : 'Entrance, apartment 1' },
      ],
    },
    {
      number: 2,
      href: '/wohnung2',
      title: de ? 'Wohnung 2' : 'Apartment 2',
      text: de
        ? 'Gemütliche 3-Zimmer-Wohnung im Obergeschoss mit Dachterrasse – ideal für Paare und kleine Gruppen.'
        : 'Cozy 3-room apartment on the upper floor with rooftop terrace – ideal for couples and small groups.',
      features: de
        ? ['Zwei separate Schlafzimmer', 'Voll ausgestattete Küche', 'Private Dachterrasse']
        : ['Two separate bedrooms', 'Fully equipped kitchen', 'Private rooftop terrace'],
      images: [
        { src: 'w2-wohnzimmer-1', alt: de ? 'Wohnzimmer Wohnung 2' : 'Living room, apartment 2' },
        { src: 'w2-dachterrasse-1', alt: de ? 'Dachterrasse' : 'Roof terrace' },
        { src: 'w2-eingang', alt: de ? 'Eingangsbereich Wohnung 2' : 'Entrance, apartment 2' },
      ],
    },
  ];

  return (
    <section ref={ref} id="apartments" className="bg-white">
      <div className="wrap grid gap-6 pb-14 pt-20 md:pb-20 md:pt-28 lg:grid-cols-12 lg:items-end">
        <Title
          text={de ? 'Unsere Ferienwohnungen' : 'Our Apartments'}
          className="text-[clamp(2.15rem,1rem+4.4vw,5rem)] leading-[1.03] text-leaf lg:col-span-8"
        />
        <p className="text-lg text-ink-soft lg:col-span-4 lg:pb-2">
          {de
            ? 'Komfortable, vollständig eingerichtete Wohnungen für Ihren Aufenthalt in Crailsheim'
            : 'Comfortable, fully furnished apartments for your stay in Crailsheim'}
        </p>
      </div>

      <div>
        {apartments.map((apartment) => {
          const second = apartment.number === 2;
          return (
            <article
              key={apartment.href}
              className={`stack grid items-center overflow-hidden rounded-t-[32px] lg:rounded-t-[48px] ${
                second ? 'bg-wheat' : 'bg-sage'
              }`}
            >
              <div data-inner="" className="wrap grid grid-cols-1 gap-7 py-5 pb-12 md:py-10 lg:grid-cols-12 lg:items-center lg:gap-14">
                <div className={`-mx-1 md:mx-0 lg:col-span-7 ${second ? '' : 'lg:order-2'}`}>
                  <Gallery images={apartment.images} ratio={4 / 3} sizes="(min-width: 1024px) 760px, 94vw" />
                </div>
                <div className="relative lg:col-span-5">
                  <span
                    aria-hidden="true"
                    className="plate absolute right-0 top-0 h-12 w-10 text-[1.9rem] lg:static lg:mb-7 lg:h-[clamp(5.5rem,100svh-36rem,11rem)] lg:w-auto lg:aspect-[4/5] lg:rounded-xl lg:text-[clamp(3.6rem,(100svh-36rem)*.66,7.25rem)]"
                  >
                    {apartment.number}
                  </span>
                  <Title as="h3" text={apartment.title} className="text-[clamp(2.4rem,1.4rem+2.8vw,4rem)] leading-[1.15] text-leaf" />
                  <p className="mt-4 max-w-[30rem] text-lg">{apartment.text}</p>
                  <ul className={`mt-5 border-b ${second ? 'border-ink/20 [&>li]:border-ink/20' : 'border-sage-deep [&>li]:border-sage-deep'}`}>
                    {apartment.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 border-t py-2.5 font-medium">
                        <Check size={19} strokeWidth={2.5} className="shrink-0 text-moss" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex items-center justify-between gap-3">
                    <span className="whitespace-nowrap">
                      <span className="font-['Young_Serif',serif] text-4xl text-leaf">€98</span> / {de ? 'Nacht' : 'night'}
                    </span>
                    <Link href={apartment.href} className="btn btn-leaf !px-4 sm:!px-6">
                      {de ? 'Details ansehen' : 'View Details'}
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Apartments;

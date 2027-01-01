import React from 'react';
import { Link } from 'wouter';
import { Check } from 'lucide-react';
import Gallery, { RoomImage } from '@/components/Gallery';
import { Title } from '@/components/Words';
import { useLanguage } from '@/contexts/LanguageContext';
import { gsap, reveal, useMotion } from '@/lib/motion';

interface Apartment {
  href: string;
  title: string;
  text: string;
  features: string[];
  images: RoomImage[];
}

const Apartments: React.FC = () => {
  const { language } = useLanguage();
  const de = language === 'de';

  const ref = useMotion<HTMLElement>(
    (root, desktop) => {
      reveal(root, desktop);
      root.querySelectorAll('article').forEach((card, i) => {
        gsap.from(card, {
          y: 56,
          opacity: 0,
          duration: 0.9,
          delay: desktop ? i * 0.12 : 0,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 90%', once: true },
        });
      });
    },
    [language],
  );

  const apartments: Apartment[] = [
    {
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
    <section ref={ref} id="apartments" className="band bg-white">
      <div className="wrap">
        <div className="max-w-[44rem]">
          <Title text={de ? 'Unsere Ferienwohnungen' : 'Our Apartments'} className="text-navy" />
          <p className="mt-4 text-lg text-ink-soft md:text-xl">
            {de
              ? 'Komfortable, vollständig eingerichtete Wohnungen für Ihren Aufenthalt in Crailsheim'
              : 'Comfortable, fully furnished apartments for your stay in Crailsheim'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:mt-14 lg:grid-cols-2">
          {apartments.map((apartment) => (
            <article key={apartment.href} className="card flex flex-col p-3 md:p-4">
              <Gallery images={apartment.images} ratio={4 / 3} sizes="(min-width: 1024px) 600px, 92vw" />
              <div className="flex flex-1 flex-col p-4 pt-6 md:p-5 md:pt-7">
                <h3 className="text-[clamp(1.75rem,1.5rem+1vw,2.5rem)] text-navy">{apartment.title}</h3>
                <p className="mt-3 text-lg">{apartment.text}</p>
                <ul className="mb-7 mt-5 space-y-2.5">
                  {apartment.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check size={20} strokeWidth={2.5} className="shrink-0 text-brick" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-mist-deep pt-5">
                  <span className="whitespace-nowrap text-ink-soft">
                    <span className="font-['Source_Serif_4_Variable',serif] text-4xl font-semibold text-navy">€98</span> /{' '}
                    {de ? 'Nacht' : 'night'}
                  </span>
                  <Link href={apartment.href} className="btn btn-navy !px-4 sm:!px-6">
                    {de ? 'Details ansehen' : 'View Details'}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Apartments;

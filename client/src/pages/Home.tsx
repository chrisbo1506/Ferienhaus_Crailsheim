import React, { useEffect } from 'react';
import { Link } from 'wouter';
import Hero from '@/components/Hero';
import ImageSlider from '@/components/ImageSlider';
import Location from '@/components/Location';
import Photo from '@/components/Photo';
import Reviews from '@/components/Reviews';
import { useLanguage } from '@/contexts/LanguageContext';
import type { PhotoId } from '@/lib/photos';

interface Teaser {
  href: string;
  title: string;
  text: string;
  features: string[];
  images: { src: PhotoId; alt: string }[];
}

const Home: React.FC = () => {
  const { language } = useLanguage();
  const de = language === 'de';

  useEffect(() => {
    const toLocation = sessionStorage.getItem('scrollToLocation') === 'true';
    sessionStorage.removeItem('scrollToLocation');
    const id = toLocation ? 'location' : window.location.hash.slice(1);

    if (!id) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    // Etwas Zeit geben, damit die Seite vollständig aufgebaut ist
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const teasers: Teaser[] = [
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
    <>
      <Hero />

      <section className="band bg-white" id="apartments">
        <div className="wrap">
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-16">
            <h2>{de ? 'Unsere Ferienwohnungen' : 'Our Apartments'}</h2>
            <p className="text-lg text-ink-soft">
              {de
                ? 'Komfortable, vollständig eingerichtete Wohnungen für Ihren Aufenthalt in Crailsheim'
                : 'Comfortable, fully furnished apartments for your stay in Crailsheim'}
            </p>
          </div>

          <div className="mt-10 space-y-16 md:mt-14 md:space-y-24">
            {teasers.map((teaser, i) => (
              <article key={teaser.href} className="grid items-center gap-7 md:grid-cols-2 lg:grid-cols-12 lg:gap-16">
                <div className={`lg:col-span-7 ${i % 2 ? 'md:order-2' : ''}`}>
                  <ImageSlider images={teaser.images} />
                </div>
                <div className="lg:col-span-5">
                  <h3 className="text-[1.75rem] md:text-[2rem]">{teaser.title}</h3>
                  <p className="mt-3 text-lg">{teaser.text}</p>
                  <ul className="ticks mt-5 space-y-2">
                    {teaser.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-sage-deep pt-5">
                    <span>
                      <span className="font-['Young_Serif',serif] text-3xl">€98</span> / {de ? 'Nacht' : 'night'}
                    </span>
                    <Link href={teaser.href} className="btn btn-leaf">
                      {de ? 'Details ansehen' : 'View Details'}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Location />
      <Reviews />

      <section className="bg-sun md:grid md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="flex items-center px-5 py-14 md:px-8 md:py-20 md:pl-[max(2rem,calc((100vw-1240px)/2+2rem))]">
          <div className="max-w-[36rem]">
            <h2>{de ? 'Bereit für einen angenehmen Aufenthalt?' : 'Ready for a comfortable stay?'}</h2>
            <p className="mt-4 text-lg">
              {de
                ? 'Kontaktieren Sie uns jetzt für eine Anfrage oder Buchung. Wir freuen uns auf Ihren Besuch!'
                : 'Contact us now for an inquiry or booking. We look forward to your visit!'}
            </p>
            <Link href="/kontakt" className="btn btn-leaf mt-7">
              {de ? 'Jetzt anfragen' : 'Inquire Now'}
            </Link>
          </div>
        </div>
        <div className="relative h-[280px] md:h-auto">
          <Photo
            id="w1-wohnzimmer-3"
            alt={de ? 'Sonnenblumen im Wohnzimmer von Wohnung 1' : 'Sunflowers in the living room of apartment 1'}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover object-[50%_22%]"
          />
        </div>
      </section>
    </>
  );
};

export default Home;

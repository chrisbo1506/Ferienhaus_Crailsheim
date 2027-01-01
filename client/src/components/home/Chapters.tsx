import React from 'react';
import { Link } from 'wouter';
import ImageSlider from '@/components/ImageSlider';
import { Title } from '@/components/Words';
import { useLanguage } from '@/contexts/LanguageContext';
import { gsap, reveal, useMotion } from '@/lib/motion';
import type { PhotoId } from '@/lib/photos';

interface Chapter {
  number: number;
  href: string;
  title: string;
  text: string;
  features: string[];
  images: { src: PhotoId; alt: string }[];
}

/** Die beiden Wohnungen als große Kapitel. Am Desktop schiebt sich Wohnung 2 über Wohnung 1. */
const Chapters: React.FC = () => {
  const { language } = useLanguage();
  const de = language === 'de';

  const ref = useMotion<HTMLElement>(
    (root, desktop) => {
      reveal(root, desktop);
      if (!desktop) return;
      const [first, second] = Array.from(root.querySelectorAll('article'));
      gsap.to(first.querySelector('[data-inner]'), {
        scale: 0.93,
        opacity: 0.45,
        ease: 'none',
        scrollTrigger: { trigger: second, start: 'top bottom', end: 'top top', scrub: true },
      });
    },
    [language],
  );

  const chapters: Chapter[] = [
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
      <div className="wrap grid gap-6 py-20 md:py-28 lg:grid-cols-12 lg:items-end">
        <Title
          text={de ? 'Unsere Ferienwohnungen' : 'Our Apartments'}
          className="text-[clamp(2.3rem,1rem+5.4vw,6rem)] leading-[1.02] tracking-[-0.015em] lg:col-span-8"
        />
        <p className="text-lg text-ink-soft lg:col-span-4 lg:pb-3">
          {de
            ? 'Komfortable, vollständig eingerichtete Wohnungen für Ihren Aufenthalt in Crailsheim'
            : 'Comfortable, fully furnished apartments for your stay in Crailsheim'}
        </p>
      </div>

      <div>
        {chapters.map((chapter) => {
          const second = chapter.number === 2;
          return (
            <article
              key={chapter.href}
              className={`stack overflow-hidden ${second ? 'bg-sun text-ink' : 'bg-sage'}`}
            >
              <div data-inner="" className="h-full lg:grid lg:min-h-[600px] lg:grid-cols-12">
                <div className={`relative h-[72vw] max-h-[560px] lg:col-span-7 lg:h-auto lg:max-h-none ${second ? '' : 'lg:order-2'}`}>
                  <div className="absolute inset-0">
                    <ImageSlider images={chapter.images} fill />
                  </div>
                </div>
                <div
                  className={`relative flex flex-col px-5 pb-14 pt-8 md:px-8 lg:col-span-5 lg:justify-between lg:pb-12 lg:pt-24 ${
                    second ? 'lg:pl-14 lg:pr-[max(2rem,calc((100vw-1360px)/2+2rem))]' : 'lg:pl-[max(2rem,calc((100vw-1360px)/2+2rem))] lg:pr-14'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="plate absolute right-5 top-7 h-[3.25rem] w-11 lg:!rounded-lg font-['Young_Serif',serif] !text-3xl !font-normal md:right-8 lg:static lg:h-[var(--plate)] lg:w-[calc(var(--plate)*0.82)] lg:!text-[calc(var(--plate)*0.66)] lg:[--plate:clamp(4.5rem,100svh-38rem,17rem)]"
                  >
                    {chapter.number}
                  </span>
                  <div>
                    <Title as="h3" text={chapter.title} className="text-[clamp(2.5rem,0.9rem+3.2vw,4.25rem)] leading-none lg:mt-6" />
                    <p className="mt-4 max-w-[30rem] text-lg">{chapter.text}</p>
                    <ul className={`mt-5 max-w-[30rem] ${second ? '[&>li]:border-ink/25' : '[&>li]:border-sage-deep'}`}>
                      {chapter.features.map((feature) => (
                        <li key={feature} className="border-t py-2.5 font-medium">
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex max-w-[30rem] flex-wrap items-center justify-between gap-4">
                      <span>
                        <span className="font-['Young_Serif',serif] text-4xl">€98</span> / {de ? 'Nacht' : 'night'}
                      </span>
                      <Link href={chapter.href} className="btn btn-leaf">
                        {de ? 'Details ansehen' : 'View Details'}
                      </Link>
                    </div>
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

export default Chapters;

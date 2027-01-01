import React from 'react';
import { Link } from 'wouter';
import Photo from '@/components/Photo';
import Words from '@/components/Words';
import { useLanguage } from '@/contexts/LanguageContext';
import { heroMotion, useMotion } from '@/lib/motion';

const Hero: React.FC = () => {
  const { t, language } = useLanguage();
  const de = language === 'de';
  const ref = useMotion<HTMLElement>(heroMotion);

  return (
    <section ref={ref} id="uebersicht" className="stage flex h-[100svh] min-h-[640px] flex-col justify-end">
      <div data-hero-depth="" className="absolute inset-0">
        <div data-hero-photo="" className="h-full w-full">
          <Photo
            id="haus-garten"
            alt={
              de
                ? 'Ferienhaus in Crailsheim-Roßfeld mit Hof, Garten, Eingang und Sitzplatz'
                : 'Holiday home in Crailsheim-Rossfeld with courtyard, garden, entrance and seating'
            }
            sizes="max(100vw, 142svh)"
            className="h-full w-full object-cover object-[76%_50%] lg:object-[50%_32%]"
            eager
          />
        </div>
      </div>
      <div className="stage-shade" />

      <div className="wrap relative pb-8 md:pb-12">
        <h1 className="text-[clamp(2.3rem,1rem+4.3vw,4.9rem)] leading-[1.04] tracking-[-0.015em]">
          <Words text={t('welcome')} />
        </h1>
        <div className="mt-5 flex flex-col justify-between gap-6 md:mt-8 lg:flex-row lg:items-end">
          <p data-hero-rest="" className="text-lg font-medium text-sun md:text-2xl">
            {de ? 'Ankommen. Wohlfühlen. Zuhause sein.' : 'Arrive. Unwind. Feel at home.'}
          </p>
          <div data-hero-rest="" className="grid grid-cols-2 gap-3 lg:flex">
          <Link href="/kontakt" className="btn btn-sun col-span-2 min-h-[56px] px-7 text-lg lg:order-3">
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

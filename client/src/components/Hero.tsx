import React from 'react';
import { Link } from 'wouter';
import Photo from '@/components/Photo';
import { useLanguage } from '@/contexts/LanguageContext';

const Hero: React.FC = () => {
  const { t, language } = useLanguage();
  const de = language === 'de';

  return (
    <section id="uebersicht" className="bg-leaf text-white lg:grid lg:min-h-[min(calc(100svh-4rem),760px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className="relative h-[46svh] min-h-[300px] lg:order-2 lg:h-auto">
        <Photo
          id="haus-aussen"
          alt={
            de
              ? 'Außenansicht des Ferienhauses in Crailsheim-Roßfeld mit Eingang und Sitzplatz'
              : 'Exterior view of the holiday home in Crailsheim-Rossfeld with entrance and seating'
          }
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="absolute inset-0 h-full w-full object-cover object-[50%_70%]"
          eager
        />
      </div>

      <div className="flex items-center px-5 py-10 md:px-8 lg:py-14 lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))] lg:pr-10">
        <div className="max-w-[34rem]">
          <p className="mb-4 font-medium text-sun">
            {de ? 'Ankommen. Wohlfühlen. Zuhause sein.' : 'Arrive. Unwind. Feel at home.'}
          </p>
          <h1 className="lg:text-[clamp(2.1rem,3.1vw,2.9rem)]">{t('welcome')}</h1>
          <p className="mt-5 text-lg text-white/90">{t('welcomeText')}</p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <Link href="/kontakt" className="btn btn-sun col-span-2">
              {t('sendInquiry')}
            </Link>
            <Link href="/wohnung1" className="btn btn-line !px-3">
              {t('discoverApartment1')}
            </Link>
            <Link href="/wohnung2" className="btn btn-line !px-3">
              {de ? 'Wohnung 2 entdecken' : 'Discover Apartment 2'}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

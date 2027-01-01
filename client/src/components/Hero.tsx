import React from 'react';
import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';

const Hero: React.FC = () => {
  const { t, language } = useLanguage();
  const isGerman = language === 'de';

  return (
    <section id="uebersicht" className="relative overflow-hidden bg-[var(--cream)]">
      <div className="absolute inset-y-0 right-0 hidden w-[42%] bg-[var(--cream-deep)] lg:block" />
      <div className="container relative mx-auto grid min-h-[620px] items-center gap-10 px-5 py-12 md:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:py-20">
        <div className="relative z-10 order-2 max-w-xl lg:order-1">
          <p className="eyebrow mb-5">{isGerman ? 'Ankommen. Wohlfühlen. Zuhause sein.' : 'Arrive. Unwind. Feel at home.'}</p>
          <h1 className="mb-6 text-4xl font-semibold leading-[1.12] text-[var(--navy)] md:text-5xl lg:text-6xl">
            {t('welcome')}
          </h1>
          <p className="mb-8 max-w-lg text-lg leading-8 text-[#625F59]">
            {t('welcomeText')}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/wohnung1" className="inline-flex items-center justify-center rounded-sm bg-[var(--navy)] px-6 py-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[var(--navy-deep)]">
              {t('discoverApartment1')}
            </Link>
            <Link to="/wohnung2" className="inline-flex items-center justify-center rounded-sm border border-[color:rgba(32,58,86,0.3)] bg-transparent px-6 py-3.5 font-semibold text-[var(--navy)] transition hover:border-[var(--ochre)] hover:bg-white">
              {isGerman ? 'Wohnung 2 entdecken' : 'Discover Apartment 2'}
            </Link>
          </div>
          <Link to="/kontakt#top" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--ochre-dark)] transition hover:gap-3">
            {t('sendInquiry')} <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="relative order-1 lg:order-2">
          <div className="absolute -bottom-5 -left-5 h-2/3 w-2/3 border-b-2 border-l-2 border-[color:rgba(184,138,67,0.7)]" />
          <div className="relative overflow-hidden rounded-sm shadow-[0_28px_70px_rgba(23,43,64,0.20)]">
            <img
              src="/img/Eingangsbereich_Haus.JPG"
              alt={isGerman ? 'Außenansicht des Ferienhauses in Crailsheim-Roßfeld' : 'Exterior view of the holiday home in Crailsheim-Rossfeld'}
              className="h-[340px] w-full object-cover sm:h-[440px] lg:h-[540px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(23,43,64,0.28)] to-transparent" />
          </div>
          <div className="absolute -bottom-7 right-5 hidden max-w-[230px] border-l-4 border-[var(--ochre)] bg-white px-5 py-4 shadow-xl sm:block">
            <p className="mb-1 font-heading text-xl text-[var(--navy)]">{isGerman ? 'Willkommen' : 'Welcome'}</p>
            <p className="mb-0 text-sm text-[#716D66]">{isGerman ? 'Ihre Auszeit in Crailsheim' : 'Your getaway in Crailsheim'}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

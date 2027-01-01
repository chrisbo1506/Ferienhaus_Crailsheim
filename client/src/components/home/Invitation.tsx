import React from 'react';
import { Link } from 'wouter';
import Photo from '@/components/Photo';
import { Title } from '@/components/Words';
import { useLanguage } from '@/contexts/LanguageContext';
import { reveal, useMotion } from '@/lib/motion';

const Invitation: React.FC = () => {
  const { language } = useLanguage();
  const de = language === 'de';
  const ref = useMotion<HTMLElement>(reveal, [language]);

  return (
    <section ref={ref} className="bg-sun lg:grid lg:min-h-[88svh] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="flex flex-col justify-between gap-12 px-5 py-16 md:px-8 md:py-24 lg:pl-[max(2rem,calc((100vw-1360px)/2+2rem))] lg:pr-14">
        <Title
          text={de ? 'Bereit für einen angenehmen Aufenthalt?' : 'Ready for a comfortable stay?'}
          className="text-[clamp(2.3rem,1rem+5.2vw,5.75rem)] leading-[1.02] tracking-[-0.015em]"
        />
        <div className="max-w-[34rem]">
          <p className="text-lg md:text-xl">
            {de
              ? 'Kontaktieren Sie uns jetzt für eine Anfrage oder Buchung. Wir freuen uns auf Ihren Besuch!'
              : 'Contact us now for an inquiry or booking. We look forward to your visit!'}
          </p>
          <Link href="/kontakt" className="btn btn-leaf mt-7 min-h-[56px] px-7 text-lg">
            {de ? 'Jetzt anfragen' : 'Inquire Now'}
          </Link>
        </div>
      </div>
      <div className="relative h-[110vw] max-h-[620px] overflow-hidden lg:h-auto lg:max-h-none">
        <Photo
          id="w1-wohnzimmer-3"
          alt={de ? 'Sonnenblumen im Wohnzimmer von Wohnung 1' : 'Sunflowers in the living room of apartment 1'}
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="absolute inset-0 h-full w-full origin-right scale-[1.18] object-cover object-[100%_20%]"
          drift
        />
      </div>
    </section>
  );
};

export default Invitation;

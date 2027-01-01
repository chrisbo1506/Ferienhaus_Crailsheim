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
    <section ref={ref} className="overflow-hidden bg-leaf text-white md:grid mouse:min-h-[92svh] md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="flex flex-col justify-between gap-12 px-5 py-16 md:px-8 md:py-24 lg:pl-[max(2rem,calc((100vw-1360px)/2+2rem))] lg:pr-14">
        <Title
          text={de ? 'Bereit für einen angenehmen Aufenthalt?' : 'Ready for a comfortable stay?'}
          className="display"
        />
        <div className="max-w-[34rem]">
          <p className="text-lg md:text-xl">
            {de
              ? 'Kontaktieren Sie uns jetzt für eine Anfrage oder Buchung. Wir freuen uns auf Ihren Besuch!'
              : 'Contact us now for an inquiry or booking. We look forward to your visit!'}
          </p>
          <Link href="/kontakt" className="btn btn-sun mt-7 min-h-[56px] px-7 text-lg">
            {de ? 'Jetzt anfragen' : 'Inquire Now'}
          </Link>
        </div>
      </div>
      <div className="relative overflow-hidden md:my-12 md:mr-8 md:self-center md:rounded-[20px] mouse:m-0 mouse:self-auto mouse:rounded-none">
        <Photo
          id="w1-wohnzimmer-3"
          alt={de ? 'Sonnenblumen im Wohnzimmer von Wohnung 1' : 'Sunflowers in the living room of apartment 1'}
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="h-auto w-full mouse:absolute mouse:inset-0 mouse:h-full mouse:origin-right mouse:scale-[1.18] mouse:object-cover mouse:object-[100%_20%]"
          drift
        />
      </div>
    </section>
  );
};

export default Invitation;

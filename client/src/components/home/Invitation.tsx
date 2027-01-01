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
    <section ref={ref} className="bg-white pb-16 md:pb-28">
      <div className="wrap">
        <div className="overflow-hidden rounded-[28px] bg-brick text-white lg:grid lg:min-h-[560px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="flex flex-col justify-center p-7 py-12 md:p-14">
            <Title
              text={de ? 'Bereit für einen angenehmen Aufenthalt?' : 'Ready for a comfortable stay?'}
              className="text-[clamp(2.1rem,1.2rem+3.4vw,4.25rem)] leading-[1.06]"
            />
            <p className="mt-6 max-w-[32rem] text-lg md:text-xl">
              {de
                ? 'Kontaktieren Sie uns jetzt für eine Anfrage oder Buchung. Wir freuen uns auf Ihren Besuch!'
                : 'Contact us now for an inquiry or booking. We look forward to your visit!'}
            </p>
            <Link href="/kontakt" className="btn mt-8 self-start bg-white px-8 text-brick-deep hover:bg-mist">
              {de ? 'Jetzt anfragen' : 'Inquire Now'}
            </Link>
          </div>
          <div className="relative h-[90vw] max-h-[520px] overflow-hidden lg:h-auto lg:max-h-none">
            <Photo
              id="w1-wohnzimmer-3"
              alt={de ? 'Sonnenblumen im Wohnzimmer von Wohnung 1' : 'Sunflowers in the living room of apartment 1'}
              sizes="(min-width: 1024px) 540px, 100vw"
              className="absolute inset-0 h-full w-full origin-right scale-[1.18] object-cover object-[100%_20%]"
              drift
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Invitation;

import React, { useEffect } from 'react';
import { useLocation } from 'wouter';
import Contact from '@/components/Contact';
import Photo from '@/components/Photo';
import Words from '@/components/Words';
import { useLanguage } from '@/contexts/LanguageContext';
import { heroMotion, useMotion } from '@/lib/motion';

const ContactPage: React.FC = () => {
  const { language } = useLanguage();
  const [location] = useLocation();
  const de = language === 'de';
  const ref = useMotion<HTMLDivElement>(heroMotion);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location]);

  return (
    <div id="top">
      <div ref={ref} className="stage flex h-[64svh] min-h-[440px] flex-col justify-end">
        <div data-hero-depth="" className="absolute inset-0 lg:left-[42%]">
          <div data-hero-photo="" className="h-full w-full">
            <Photo
              id="w2-eingang"
              alt={de ? 'Sonnenblumen im Eingang von Wohnung 2' : 'Sunflowers in the entrance of apartment 2'}
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="h-full w-full object-cover object-[60%_24%]"
              eager
            />
          </div>
        </div>
        <div className="stage-shade lg:bg-[linear-gradient(to_bottom,rgb(20_36_28/0.6),transparent_9rem),linear-gradient(to_right,var(--leaf)_42%,transparent_72%)]" />
        <div className="wrap relative pb-10 md:pb-14">
          <h1 className="max-w-[9em] text-[clamp(2.6rem,1.2rem+6vw,7rem)] leading-none tracking-[-0.015em]">
            <Words text={de ? 'Kontakt & Buchung' : 'Contact & Booking'} />
          </h1>
          <p data-hero-rest="" className="mt-5 text-lg md:text-xl">
            {de ? 'Senden Sie uns eine Anfrage oder buchen Sie direkt' : 'Send us an inquiry or book directly'}
          </p>
        </div>
      </div>
      <Contact />
    </div>
  );
};

export default ContactPage;

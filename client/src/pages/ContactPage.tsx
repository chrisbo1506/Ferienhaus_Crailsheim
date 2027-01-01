import React, { useEffect } from 'react';
import { useLocation } from 'wouter';
import Contact from '@/components/Contact';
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
      <div ref={ref} className="bg-[linear-gradient(100deg,#f4f8fa,var(--mist)_60%,#d3e1ea)]">
        <div className="wrap pb-36 pt-12 md:pb-44 md:pt-20">
          <h1 className="text-[clamp(2.5rem,1.6rem+3.4vw,5rem)] leading-none text-navy">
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

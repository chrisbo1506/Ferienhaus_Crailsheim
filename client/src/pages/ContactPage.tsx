import React, { useEffect } from 'react';
import { useLocation } from 'wouter';
import Contact from '@/components/Contact';
import DirectContact from '@/components/DirectContact';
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
      <div ref={ref} className="-mt-[var(--head)] bg-leaf text-white">
        <div className="wrap pb-36 pt-[calc(var(--head)+3rem)] md:pb-44 md:pt-[calc(var(--head)+5rem)]">
          <h1 className="text-[clamp(2.5rem,1.6rem+3.4vw,5rem)] leading-none text-white">
            <Words text={de ? 'Kontakt & Buchung' : 'Contact & Booking'} />
          </h1>
          <p data-hero-rest="" className="mt-5 text-lg md:text-xl">
            {de ? 'Senden Sie uns eine Anfrage oder buchen Sie direkt' : 'Send us an inquiry or book directly'}
          </p>
          <div data-hero-rest="">
            <DirectContact onDark className="mt-6" />
          </div>
        </div>
      </div>
      <Contact />
    </div>
  );
};

export default ContactPage;

import React, { useEffect } from 'react';
import { useLocation } from 'wouter';
import Contact from '@/components/Contact';
import { useLanguage } from '@/contexts/LanguageContext';

const ContactPage: React.FC = () => {
  const { language } = useLanguage();
  const [location] = useLocation();
  const de = language === 'de';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location]);

  return (
    <div id="top">
      <div className="bg-leaf text-white">
        <div className="wrap py-12 md:py-16">
          <h1>{de ? 'Kontakt & Buchung' : 'Contact & Booking'}</h1>
          <p className="mt-3 text-lg text-white/90">
            {de ? 'Senden Sie uns eine Anfrage oder buchen Sie direkt' : 'Send us an inquiry or book directly'}
          </p>
        </div>
      </div>
      <Contact />
    </div>
  );
};

export default ContactPage;

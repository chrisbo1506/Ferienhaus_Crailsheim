import React, { useEffect } from 'react';
import { useLocation } from 'wouter';
import Contact from '@/components/Contact';
import { useLanguage } from '@/contexts/LanguageContext';

const ContactPage: React.FC = () => {
  const { language } = useLanguage();
  const [location] = useLocation();
  
  useEffect(() => {
    // Scroll to top when component mounts or location changes
    window.scrollTo(0, 0);
  }, [location]);
  
  return (
    <div className="pb-16" id="top">
      <div className="py-16 bg-gradient-to-b from-[var(--cream-deep)] to-[var(--cream)]">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="gradient-heading text-4xl md:text-5xl font-bold mb-4">
              {language === 'de' ? 'Kontakt & Buchung' : 'Contact & Booking'}
            </h1>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: 'var(--navy)' }}>
              {language === 'de' 
                ? 'Senden Sie uns eine Anfrage oder buchen Sie direkt' 
                : 'Send us an inquiry or book directly'}
            </p>
          </div>
        </div>
      </div>
      <Contact />
    </div>
  );
};

export default ContactPage;
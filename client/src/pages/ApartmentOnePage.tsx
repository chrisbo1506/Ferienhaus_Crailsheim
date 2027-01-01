import React, { useEffect } from 'react';
import { useLocation } from 'wouter';
import ApartmentOne from '@/components/ApartmentOne';
import { ApartmentHead } from '@/components/apartment/parts';
import { useLanguage } from '@/contexts/LanguageContext';

const ApartmentOnePage: React.FC = () => {
  const { language } = useLanguage();
  const [location] = useLocation();
  const de = language === 'de';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location]);

  return (
    <>
      <ApartmentHead
        title={de ? 'Wohnung 1' : 'Apartment 1'}
        text={
          de
            ? 'Voll ausgestattete 4-Zimmer-Wohnung im EG – ideal für Geschäftsreisende und Feriengäste'
            : 'Fully equipped 4-room apartment on the ground floor - ideal for business travelers and vacationers'
        }
        facts={[
          de ? '3 Schlafzimmer' : '3 Bedrooms',
          de ? '1 Bad' : '1 Bath',
          de ? '1 Separates WC' : '1 Separate Toilet',
          de ? 'Küche mit Essbereich' : 'Kitchen with dining area',
          de ? '1 Wohnzimmer' : '1 Living room',
        ]}
        photo="w1-wohnzimmer-4"
        photoAlt={de ? 'Wohnzimmer von Wohnung 1' : 'Living room of apartment 1'}
        photoPosition="50% 60%"
        rooms={[
          ['checkin', 'Check-In'],
          ['bedrooms', de ? 'Schlafzimmer' : 'Bedrooms'],
          ['kitchen', de ? 'Küche' : 'Kitchen'],
          ['livingroom', de ? 'Wohnzimmer' : 'Living Room'],
          ['bathroom', de ? 'Bad & WC' : 'Bath & WC'],
        ]}
      />
      <ApartmentOne />
    </>
  );
};

export default ApartmentOnePage;

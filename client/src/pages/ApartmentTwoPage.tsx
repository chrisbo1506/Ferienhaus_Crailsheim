import React, { useEffect } from 'react';
import { useLocation } from 'wouter';
import ApartmentTwo from '@/components/ApartmentTwo';
import { ApartmentHead } from '@/components/apartment/parts';
import { useLanguage } from '@/contexts/LanguageContext';

const ApartmentTwoPage: React.FC = () => {
  const { language } = useLanguage();
  const [location] = useLocation();
  const de = language === 'de';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location]);

  return (
    <>
      <ApartmentHead
        title={de ? 'Wohnung 2' : 'Apartment 2'}
        text={
          de
            ? 'Kompakte 3-Zimmer-Wohnung im OG mit großer Dachterrasse – ideal für Paare und kleine Gruppen'
            : 'Compact 3-room apartment on the upper floor with large roof terrace - ideal for couples and small groups'
        }
        facts={[
          de ? '2 Schlafzimmer' : '2 Bedrooms',
          de ? 'Wohn- und Essbereich mit Schlafsofa' : 'Living and dining area with sofa bed',
          de ? '1 Bad' : '1 Bath',
          de ? '1 Separates WC' : '1 Separate Toilet',
          de ? 'Küche' : 'Kitchen',
          de ? 'Große Dachterrasse' : 'Large roof terrace',
        ]}
        photo="w2-dachterrasse-2"
        photoAlt={de ? 'Gedeckter Tisch auf der Dachterrasse bei Sonnenuntergang' : 'Table on the roof terrace at sunset'}
        photoPosition="35% 50%"
        rooms={[
          ['bedrooms', de ? 'Schlafzimmer' : 'Bedrooms'],
          ['kitchen', de ? 'Küche' : 'Kitchen'],
          ['livingroom', de ? 'Wohnzimmer' : 'Living Room'],
          ['bathroom', de ? 'Bad & WC' : 'Bath & WC'],
          ['roofterrace', de ? 'Dachterrasse' : 'Roof Terrace'],
        ]}
      />
      <ApartmentTwo />
    </>
  );
};

export default ApartmentTwoPage;

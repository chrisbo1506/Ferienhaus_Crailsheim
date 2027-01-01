import React from 'react';
import { FaGoogle } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';

// Vorläufig: Google-Maps-Suche nach der Adresse. Sobald die Links aus dem Google-Unternehmensprofil da sind,
// hier eintragen (Profil ansehen: https://g.page/r/…, Bewertung schreiben: https://g.page/r/…/review).
const googleProfileUrl =
  'https://www.google.com/maps/search/?api=1&query=Ferienhaus%20Im%20Schanzbuck%2048%2C%2074564%20Crailsheim';
const googleReviewUrl = googleProfileUrl;

const Reviews: React.FC = () => {
  const { language } = useLanguage();
  const de = language === 'de';

  return (
    <section id="reviews" className="bg-white pb-20 md:pb-32">
      <div className="wrap">
        <div className="grid gap-8 rounded-[28px] bg-sage p-7 md:p-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <h2 className="text-leaf">{de ? 'Bewertungen' : 'Reviews'}</h2>
            <p className="mt-4 text-lg text-ink-soft">
              {de
                ? 'Was unsere Gäste über ihren Aufenthalt bei uns sagen, lesen Sie auf Google.'
                : 'Read on Google what our guests say about their stay with us.'}
            </p>
            <a href={googleProfileUrl} target="_blank" rel="noopener noreferrer" className="btn btn-leaf mt-6 !px-5">
              <FaGoogle aria-hidden="true" className="shrink-0" />
              {de ? 'Bewertungen ansehen' : 'Read reviews'}
            </a>
          </div>
          <div className="border-t border-sage-deep pt-8 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
            <h3>{de ? 'Waren Sie schon bei uns?' : 'Have you stayed with us?'}</h3>
            <p className="mt-4 text-lg">
              {de
                ? 'Dann freuen wir uns über Ihre Bewertung. Teilen Sie Ihre Erfahrungen mit anderen Gästen und helfen Sie uns, unseren Service zu verbessern.'
                : 'We would be delighted to receive your review. Share your experiences with other guests and help us improve our service.'}
            </p>
            <a href={googleReviewUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line mt-6 !px-5 text-leaf">
              <FaGoogle aria-hidden="true" className="shrink-0" />
              {de ? 'Bewertung schreiben' : 'Write a review'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;

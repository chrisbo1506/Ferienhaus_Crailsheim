import React from 'react';
import { FaGoogle } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';

// Google Bewertungslink - hier muss die URL des Google Unternehmensprofils eingesetzt werden
const googleReviewUrl = 'https://g.page/r/[IHRE-GOOGLE-ID]/review';

const Reviews: React.FC = () => {
  const { language } = useLanguage();
  const de = language === 'de';

  return (
    <section id="reviews" className="bg-white pb-20 md:pb-32">
      <div className="wrap">
        <div className="grid gap-8 rounded-[28px] bg-mist p-7 md:p-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <h2 className="text-navy">{de ? 'Bewertungen' : 'Reviews'}</h2>
            <p className="mt-4 text-lg text-ink-soft">
              {de
                ? 'Was unsere Gäste über ihren Aufenthalt bei uns sagen'
                : 'What our guests say about their stay with us'}
            </p>
          </div>
          <div>
            <p className="text-lg">
              {de
                ? 'Bewertungen werden zukünftig hier erscheinen. Momentan ist unsere Ferienunterkunft neu und sammelt erste Gästeerfahrungen.'
                : 'Reviews will appear here in the future. Currently, our vacation accommodation is new and collecting initial guest experiences.'}
            </p>
            <a href={googleReviewUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line mt-6 text-navy">
              <FaGoogle aria-hidden="true" />
              {de ? 'Bewertung auf Google schreiben' : 'Write a review on Google'}
            </a>
            <p className="mt-4 text-base text-ink-soft">
              {de
                ? 'Teilen Sie Ihre Erfahrungen mit anderen Gästen und helfen Sie uns, unseren Service zu verbessern.'
                : 'Share your experiences with other guests and help us improve our service.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;

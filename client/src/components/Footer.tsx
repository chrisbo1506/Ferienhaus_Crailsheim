import React from 'react';
import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t, language } = useLanguage();
  const link = 'inline-block py-1.5 underline-offset-4 hover:underline';

  return (
    <footer className="bg-leaf text-white">
      <div className="wrap grid gap-10 pb-10 pt-16 md:pt-24 md:grid-cols-[2fr_1.5fr_1fr]">
        <div className="flex gap-4">
          <span className="plate h-12 w-14 text-2xl" aria-hidden="true">
            48
          </span>
          <div>
            <h2 className="mb-2 text-xl">
              {language === 'de' ? 'Ferienhaus Crailsheim-Roßfeld' : 'Vacation Home Crailsheim-Roßfeld'}
            </h2>
            <p>Im Schanzbuck 48</p>
            <p>74564 Crailsheim-Roßfeld</p>
          </div>
        </div>
        <div>
          <h2 className="mb-2 text-xl">{t('contact_footer')}</h2>
          <p>
            {t('email_footer')}{' '}
            <a href="mailto:fewo.rossfeld@gmail.com" className={link}>
              fewo.rossfeld@gmail.com
            </a>
          </p>
        </div>
        <div>
          <h2 className="mb-2 text-xl">{t('legal')}</h2>
          <ul>
            <li><Link href="/impressum" className={link}>{t('imprint')}</Link></li>
            <li><Link href="/datenschutz" className={link}>{t('privacy_policy')}</Link></li>
            <li><Link href="/agb" className={link}>{t('terms')}</Link></li>
          </ul>
        </div>
      </div>
      <p
        aria-hidden="true"
        className="select-none overflow-hidden whitespace-nowrap text-center font-['Young_Serif',serif] text-[10.7vw] leading-[1.35] tracking-[-0.02em] text-sun"
      >
        Im Schanzbuck 48
      </p>
      <div className="wrap">
        <p className="border-t border-white/20 py-5 text-sm text-white/80">{t('copyright')}</p>
      </div>
    </footer>
  );
};

export default Footer;

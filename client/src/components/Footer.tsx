import React from 'react';
import { Link } from 'wouter';
import DirectContact from '@/components/DirectContact';
import Logo from '@/components/Logo';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t, language } = useLanguage();
  const link = 'inline-block py-1.5 underline-offset-4 hover:underline';

  return (
    <footer className="bg-sage text-leaf">
      <div className="wrap grid gap-10 py-14 md:py-20 md:grid-cols-[2fr_1.5fr_1fr]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
          <Logo className="h-28 w-auto self-start" />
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
          <DirectContact compact className="mt-2" />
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
      <div className="wrap">
        <p className="border-t border-sage-deep py-5 text-sm text-ink-soft">{t('copyright')}</p>
      </div>
    </footer>
  );
};

export default Footer;

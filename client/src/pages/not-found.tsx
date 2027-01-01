import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';

export default function NotFound() {
  const { language } = useLanguage();
  const de = language === 'de';

  return (
    <div className="wrap band">
      <h1>{de ? 'Diese Seite gibt es nicht' : 'This page does not exist'}</h1>
      <p className="mt-4 text-lg text-ink-soft">
        {de ? 'Vielleicht hat sich die Adresse geändert.' : 'The address may have changed.'}
      </p>
      <Link href="/" className="btn btn-navy mt-7">
        {de ? 'Zur Startseite' : 'Go to the home page'}
      </Link>
    </div>
  );
}

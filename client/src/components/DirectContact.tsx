import React from 'react';
import { Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';

interface DirectContactProps {
  /** Auf grünem Grund ist der WhatsApp-Knopf gelb, auf hellem grün */
  onDark?: boolean;
  className?: string;
}

/** Anrufen und WhatsApp. WhatsApp ist ein einfacher Link, erst beim Antippen entsteht eine Verbindung. */
const DirectContact: React.FC<DirectContactProps> = ({ onDark, className = '' }) => {
  const { language } = useLanguage();

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a
        href="https://wa.me/4917670161454"
        target="_blank"
        rel="noopener noreferrer"
        className={`btn whitespace-nowrap !px-5 ${onDark ? 'btn-sun' : 'btn-leaf'}`}
      >
        <FaWhatsapp size={20} aria-hidden="true" className="shrink-0" />
        {language === 'de' ? 'WhatsApp öffnen' : 'Open WhatsApp'}
      </a>
      <a href="tel:+4917670161454" className="btn btn-line whitespace-nowrap !px-5">
        <Phone size={18} aria-hidden="true" className="shrink-0" />
        +49 176 70161454
      </a>
    </div>
  );
};

export default DirectContact;

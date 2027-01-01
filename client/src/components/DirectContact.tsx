import React from 'react';
import { Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';

interface DirectContactProps {
  /** In der Fußzeile: kleiner und zurückhaltender */
  compact?: boolean;
  className?: string;
}

/** Anrufen und WhatsApp. WhatsApp ist ein einfacher Link, erst beim Antippen entsteht eine Verbindung. */
const DirectContact: React.FC<DirectContactProps> = ({ compact, className = '' }) => {
  const { language } = useLanguage();
  const size = compact ? '!min-h-[40px] gap-1.5 !rounded-lg !px-3 !py-1.5 text-[0.9375rem]' : '!px-5';

  return (
    <div className={`flex flex-wrap ${compact ? 'gap-2' : 'gap-3'} ${className}`}>
      <a
        href="https://wa.me/4917670161454"
        target="_blank"
        rel="noopener noreferrer"
        className={`btn whitespace-nowrap ${size} ${compact ? 'btn-leaf' : 'btn-sun'}`}
      >
        <FaWhatsapp size={compact ? 16 : 20} aria-hidden="true" className="shrink-0" />
        {language === 'de' ? 'WhatsApp öffnen' : 'Open WhatsApp'}
      </a>
      <a href="tel:+4917670161454" className={`btn btn-line whitespace-nowrap ${size}`}>
        <Phone size={compact ? 15 : 18} aria-hidden="true" className="shrink-0" />
        +49 176 70161454
      </a>
    </div>
  );
};

export default DirectContact;

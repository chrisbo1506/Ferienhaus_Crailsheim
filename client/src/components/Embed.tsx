import React from 'react';

interface EmbedProps {
  src: string;
  title: string;
  className?: string;
}

/** Eingebettete Google-Inhalte (Karte und Belegungskalender) */
const Embed: React.FC<EmbedProps> = ({ src, title, className = '' }) => (
  <iframe src={src} title={title} loading="lazy" className={`block w-full border-0 bg-mist ${className}`} />
);

export default Embed;

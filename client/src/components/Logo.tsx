import React from 'react';

const base = import.meta.env.BASE_URL;

/** Logo in Originalform oder quer für die Kopfzeile (gleiche Zeichnung, Schriftzug daneben) */
const Logo: React.FC<{ wide?: boolean; className?: string }> = ({ wide, className }) => (
  <img
    src={`${base}img/${wide ? 'logo-quer' : 'logo'}.webp`}
    width={wide ? 916 : 722}
    height={wide ? 240 : 751}
    alt="Schanzbuck, Vermieter Boger"
    className={className}
  />
);

export default Logo;

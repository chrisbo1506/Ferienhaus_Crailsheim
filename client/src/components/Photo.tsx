import React from 'react';
import { largeWidths, photos, photoUrl, PhotoId } from '@/lib/photos';

interface PhotoProps {
  id: PhotoId;
  alt: string;
  /** Angezeigte Breite als CSS-Angabe, damit der Browser die passende Größe lädt */
  sizes: string;
  className?: string;
  style?: React.CSSProperties;
  eager?: boolean;
  /** Bild gleitet beim Scrollen leicht in seinem Rahmen */
  drift?: boolean;
}

const Photo: React.FC<PhotoProps> = ({ id, alt, sizes, className, style, eager, drift }) => {
  const [width, height] = photos[id];
  const smallWidth = Math.round((width * 800) / Math.max(width, height));

  const largeWidth = largeWidths[id];
  const srcSet = [`${photoUrl(id, 800)} ${smallWidth}w`, `${photoUrl(id, 1600)} ${width}w`];
  if (largeWidth) srcSet.push(`${photoUrl(id, 2400)} ${largeWidth}w`);

  return (
    <img
      src={photoUrl(id, 1600)}
      srcSet={srcSet.join(', ')}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      className={className}
      style={style}
      data-drift={drift ? '' : undefined}
    />
  );
};

export default Photo;

import React from 'react';
import { photos, photoUrl, PhotoId } from '@/lib/photos';

interface PhotoProps {
  id: PhotoId;
  alt: string;
  /** Angezeigte Breite als CSS-Angabe, damit der Browser die passende Größe lädt */
  sizes: string;
  className?: string;
  style?: React.CSSProperties;
  eager?: boolean;
}

const Photo: React.FC<PhotoProps> = ({ id, alt, sizes, className, style, eager }) => {
  const [width, height] = photos[id];
  const smallWidth = Math.round((width * 800) / Math.max(width, height));

  return (
    <img
      src={photoUrl(id, 1600)}
      srcSet={`${photoUrl(id, 800)} ${smallWidth}w, ${photoUrl(id, 1600)} ${width}w`}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      className={className}
      style={style}
    />
  );
};

export default Photo;

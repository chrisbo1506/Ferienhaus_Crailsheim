import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Photo from '@/components/Photo';
import { useLanguage } from '@/contexts/LanguageContext';
import { useRail } from '@/hooks/use-rail';
import { photos, PhotoId } from '@/lib/photos';
import { previews } from '@/lib/previews';

export interface RoomImage {
  src: PhotoId;
  alt: string;
}

interface GalleryProps {
  images: RoomImage[];
  /** Mit Klickziel: Bild lässt sich vergrößern, darunter stehen Vorschaubilder */
  onImageClick?: (src: PhotoId, alt: string) => void;
  /** Festes Seitenverhältnis. Ohne Angabe richtet es sich nach den Fotos. */
  ratio?: number;
  sizes: string;
  /** Ecken des Rahmens, falls er bis an den Bildschirmrand läuft */
  corners?: string;
}

/**
 * Zeigt immer genau ein Foto, und zwar ganz. Passt sein Format nicht zum Rahmen, füllt eine
 * weichgezeichnete Vorschau den Rand, damit nichts abgeschnitten wird.
 */
const Gallery: React.FC<GalleryProps> = ({ images, onImageClick, ratio, sizes, corners = 'rounded-[20px]' }) => {
  const { language } = useLanguage();
  const de = language === 'de';
  const { ref, index, goTo, onScroll } = useRail(images.length);

  if (images.length === 0) return null;

  const mean = Math.exp(
    images.reduce((sum, { src }) => sum + Math.log(photos[src][0] / photos[src][1]), 0) / images.length,
  );
  const arrow = 'round-btn bg-white text-leaf shadow-[0_2px_10px_rgb(35_66_47/0.18)] hover:bg-sage';
  const previous = (
    <button type="button" onClick={() => goTo(index - 1)} className={arrow} aria-label={de ? 'Vorheriges Bild' : 'Previous image'}>
      <ChevronLeft size={22} aria-hidden="true" />
    </button>
  );
  const next = (
    <button type="button" onClick={() => goTo(index + 1)} className={arrow} aria-label={de ? 'Nächstes Bild' : 'Next image'}>
      <ChevronRight size={22} aria-hidden="true" />
    </button>
  );

  return (
    <div className="min-w-0">
      <div className={`relative overflow-hidden bg-sage ${corners}`}>
        <div
          ref={ref}
          onScroll={onScroll}
          className={`rail w-full ${onImageClick ? 'max-h-[74svh]' : ''}`}
          style={{ aspectRatio: ratio ?? mean }}
        >
          {images.map((image) => {
            const picture = (
              <>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-cover bg-center opacity-60"
                  style={{ backgroundImage: `url(${previews[image.src]})` }}
                />
                <Photo
                  id={image.src}
                  alt={onImageClick ? '' : image.alt}
                  sizes={sizes}
                  className="absolute inset-0 h-full w-full object-contain"
                />
              </>
            );
            // Foto und Vorschau liegen absolut im Rahmen. Mit Prozenthöhen im Fluss wurde das Foto in Safari höher als der
            // Rahmen und ließ sich darin verschieben.
            const slide = 'relative block w-full shrink-0 snap-always overflow-hidden';
            return onImageClick ? (
              <button
                type="button"
                key={image.src}
                onClick={() => onImageClick(image.src, image.alt)}
                className={`${slide} cursor-zoom-in`}
                aria-label={`${image.alt}, ${de ? 'vergrößern' : 'enlarge'}`}
              >
                {picture}
              </button>
            ) : (
              <div key={image.src} className={slide}>
                {picture}
              </div>
            );
          })}
        </div>

        {images.length > 1 && (
          <>
            <span className="absolute right-3 top-3 rounded-full bg-leaf px-3 py-1 text-sm font-semibold tabular-nums text-white">
              {index + 1} / {images.length}
            </span>
            <div className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-between [&>*]:pointer-events-auto">
              {previous}
              {!onImageClick && (
                <div className="flex items-center self-center rounded-full bg-leaf px-1.5">
                  {images.map((image, i) => (
                    <button
                      type="button"
                      key={image.src}
                      onClick={() => goTo(i)}
                      className="grid h-8 w-7 place-items-center"
                      aria-label={de ? `Gehe zu Bild ${i + 1}` : `Go to image ${i + 1}`}
                      aria-current={i === index}
                    >
                      <span className={`h-2.5 w-2.5 rounded-full transition-colors ${i === index ? 'bg-sun' : 'bg-white/45'}`} />
                    </button>
                  ))}
                </div>
              )}
              {next}
            </div>
          </>
        )}
      </div>

      {onImageClick && images.length > 1 && (
        <div className="mt-3 flex gap-2.5 overflow-x-auto p-1">
          {images.map((image, i) => (
            <button
              type="button"
              key={image.src}
              onClick={() => goTo(i)}
              aria-label={de ? `Gehe zu Bild ${i + 1}` : `Go to image ${i + 1}`}
              aria-current={i === index}
              className={`h-14 w-14 shrink-0 overflow-hidden rounded-xl transition-[box-shadow,opacity] md:h-16 md:w-16 ${
                i === index ? 'shadow-[0_0_0_3px_var(--sun-deep)]' : 'opacity-65 hover:opacity-100'
              }`}
            >
              <Photo id={image.src} alt="" sizes="64px" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;

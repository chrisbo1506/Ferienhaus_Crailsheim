import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Photo from '@/components/Photo';
import { useLanguage } from '@/contexts/LanguageContext';
import { useRail } from '@/hooks/use-rail';
import { photos, PhotoId } from '@/lib/photos';

export interface RoomImage {
  src: PhotoId;
  alt: string;
}

interface ImageCarouselProps {
  images: RoomImage[];
  onImageClick: (src: PhotoId, alt: string) => void;
  className?: string;
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ images, onImageClick, className = '' }) => {
  const { language } = useLanguage();
  const de = language === 'de';
  const { ref, index, goTo, onScroll } = useRail(images.length);

  if (images.length === 0) return null;

  return (
    <div className={className}>
      <div ref={ref} onScroll={onScroll} className="rail -mx-5 scroll-px-5 gap-3 px-5 bleed-right md:ml-0 md:scroll-px-0 md:pl-0 lg:gap-5">
        {images.map((image) => {
          const [width, height] = photos[image.src];
          return (
            <button
              type="button"
              key={image.src}
              onClick={() => onImageClick(image.src, image.alt)}
              className="group h-[min(112vw,430px)] max-w-[84vw] shrink-0 cursor-zoom-in overflow-hidden rounded-xl bg-sage md:h-[min(68svh,620px)] md:max-w-full"
              style={{ aspectRatio: `${width} / ${height}` }}
              aria-label={`${image.alt}, ${de ? 'vergrößern' : 'enlarge'}`}
            >
              <Photo id={image.src} alt="" sizes="(min-width: 768px) 900px, 84vw" className="zoom h-full w-full object-cover" />
            </button>
          );
        })}
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex items-center gap-3">
          <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto p-1">
            {images.map((image, i) => (
              <button
                type="button"
                key={image.src}
                onClick={() => goTo(i)}
                aria-label={de ? `Gehe zu Bild ${i + 1}` : `Go to image ${i + 1}`}
                aria-current={i === index}
                className={`h-12 w-12 shrink-0 overflow-hidden rounded-md transition-shadow ${
                  i === index ? 'shadow-[0_0_0_3px_var(--sun)]' : ''
                }`}
              >
                <Photo id={image.src} alt="" sizes="48px" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
          <span className="shrink-0 text-sm tabular-nums text-ink-soft">
            {index + 1} / {images.length}
          </span>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              className="round-btn bg-sage text-leaf hover:bg-sage-deep"
              aria-label={de ? 'Vorheriges Bild' : 'Previous image'}
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              className="round-btn bg-sage text-leaf hover:bg-sage-deep"
              aria-label={de ? 'Nächstes Bild' : 'Next image'}
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageCarousel;

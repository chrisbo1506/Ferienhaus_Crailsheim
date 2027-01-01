import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Photo from '@/components/Photo';
import { useLanguage } from '@/contexts/LanguageContext';
import { useRail } from '@/hooks/use-rail';
import type { PhotoId } from '@/lib/photos';

interface ImageSliderProps {
  images: { src: PhotoId; alt: string }[];
  /** Füllt die Höhe des umgebenden Rahmens statt im Format 4:3 zu stehen */
  fill?: boolean;
}

const ImageSlider: React.FC<ImageSliderProps> = ({ images, fill }) => {
  const { language } = useLanguage();
  const de = language === 'de';
  const { ref, index, goTo, onScroll } = useRail(images.length);

  return (
    <div className={`relative overflow-hidden bg-sage ${fill ? 'h-full' : 'rounded-xl'}`}>
      <div ref={ref} onScroll={onScroll} className={`rail ${fill ? 'h-full' : ''}`}>
        {images.map((image) => (
          <div key={image.src} className={`w-full shrink-0 ${fill ? 'h-full' : 'aspect-[4/3]'}`}>
            <Photo
              id={image.src}
              alt={image.alt}
              sizes="(min-width: 1024px) max(60vw, 150svh), 110vw"
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      <div className="absolute right-3 top-3 rounded-full bg-leaf px-3 py-1 text-sm font-semibold tabular-nums text-white">
        {index + 1} / {images.length}
      </div>

      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
        <button
          type="button"
          className="round-btn bg-white text-leaf hover:bg-sage"
          onClick={() => goTo(index - 1)}
          aria-label={de ? 'Vorheriges Bild' : 'Previous image'}
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <div className="flex rounded-full bg-leaf px-1.5">
          {images.map((image, i) => (
            <button
              type="button"
              key={image.src}
              onClick={() => goTo(i)}
              className="grid h-8 w-7 place-items-center"
              aria-label={de ? `Gehe zu Bild ${i + 1}` : `Go to image ${i + 1}`}
              aria-current={i === index}
            >
              <span className={`h-2.5 w-2.5 rounded-full transition-colors ${i === index ? 'bg-sun' : 'bg-white/50'}`} />
            </button>
          ))}
        </div>
        <button
          type="button"
          className="round-btn bg-white text-leaf hover:bg-sage"
          onClick={() => goTo(index + 1)}
          aria-label={de ? 'Nächstes Bild' : 'Next image'}
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default ImageSlider;

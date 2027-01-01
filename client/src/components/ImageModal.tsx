import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { photoUrl, PhotoId } from '@/lib/photos';

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: PhotoId;
  imageAlt: string;
}

const ImageModal: React.FC<ImageModalProps> = ({ isOpen, onClose, imageSrc, imageAlt }) => {
  const { language } = useLanguage();
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      // Der Schließen-Knopf ist das einzige Bedienelement im Dialog
      if (event.key === 'Tab') event.preventDefault();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus({ preventScroll: true });

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
      opener?.focus({ preventScroll: true });
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={imageAlt}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-3 bg-[#0f2118]/95 p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <button
        ref={closeButton}
        type="button"
        className="round-btn absolute right-4 top-4 bg-white text-leaf hover:bg-sage"
        onClick={onClose}
        aria-label={language === 'de' ? 'Schließen' : 'Close'}
      >
        <X size={22} aria-hidden="true" />
      </button>
      <img
        src={photoUrl(imageSrc, 1600)}
        alt={imageAlt}
        className="max-h-[82svh] max-w-full rounded-lg object-contain"
        onClick={(e) => e.stopPropagation()}
      />
      <p className="text-white">{imageAlt}</p>
    </div>
  );
};

export default ImageModal;

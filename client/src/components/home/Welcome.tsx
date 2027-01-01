import React from 'react';
import Photo from '@/components/Photo';
import { useLanguage } from '@/contexts/LanguageContext';
import { gsap, reveal, useMotion } from '@/lib/motion';

/** Begrüßung: Der Text wird beim Scrollen Wort für Wort hell */
const Welcome: React.FC = () => {
  const { t, language } = useLanguage();
  const de = language === 'de';
  const text = t('welcomeText');

  const ref = useMotion<HTMLElement>(
    (root, desktop) => {
      reveal(root, desktop);
      const copy = root.querySelector('[data-copy]');
      gsap.fromTo(
        root.querySelectorAll('[data-copy] span'),
        { opacity: 0.22 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.5,
          scrollTrigger: { trigger: copy, start: 'top 78%', end: 'bottom 52%', scrub: true },
        },
      );
      gsap.fromTo(
        root.querySelector('[data-float]'),
        { y: desktop ? 70 : 40 },
        {
          y: desktop ? -70 : -40,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    },
    [language],
  );

  return (
    <section ref={ref} className="overflow-hidden bg-leaf text-white">
      <div className="wrap grid grid-cols-12 gap-x-4 gap-y-12 pb-20 pt-12 md:gap-x-8 lg:pb-24 lg:pt-20">
        <div className="col-span-12 lg:col-span-8">
          <p className="sr-only">{text}</p>
          <p
            key={text}
            data-copy=""
            aria-hidden="true"
            className="font-['Young_Serif',serif] text-[clamp(1.6rem,1.1rem+1.8vw,2.75rem)] leading-[1.22] tracking-[-0.01em]"
          >
            {text.split(' ').map((word, i) => (
              <React.Fragment key={i}>
                <span>{word}</span>{' '}
              </React.Fragment>
            ))}
          </p>
        </div>
        <div className="col-span-7 lg:col-span-4 lg:row-span-2">
          <div data-open="" className="aspect-[2/3] overflow-hidden rounded-[20px]">
            <Photo
              id="w2-eingang"
              alt={de ? 'Sonnenblumen im Eingang von Wohnung 2' : 'Sunflowers in the entrance of apartment 2'}
              sizes="(min-width: 1024px) 660px, 60vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div data-float="" className="col-span-5 self-end lg:col-span-4 lg:col-start-5">
          <Photo
            id="w1-wohnzimmer-4"
            alt={de ? 'Wohnzimmer in Wohnung 1' : 'Living room in apartment 1'}
            sizes="(min-width: 1024px) 420px, 42vw"
            className="h-auto w-full rounded-[20px]"
          />
        </div>
      </div>
    </section>
  );
};

export default Welcome;

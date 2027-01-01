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
      <div className="wrap grid grid-cols-12 gap-x-4 gap-y-14 pb-24 pt-20 md:gap-x-8 lg:pb-32 lg:pt-36">
        <div className="col-span-12 lg:col-span-8">
          <p className="sr-only">{text}</p>
          <p
            key={text}
            data-copy=""
            aria-hidden="true"
            className="font-['Young_Serif',serif] text-[clamp(1.6rem,1.1rem+2.5vw,3.5rem)] leading-[1.22] tracking-[-0.01em]"
          >
            {text.split(' ').map((word, i) => (
              <React.Fragment key={i}>
                <span>{word}</span>{' '}
              </React.Fragment>
            ))}
          </p>
        </div>
        <div className="col-span-7 lg:col-span-4 lg:row-span-2">
          <div data-open="" className="aspect-[3/4] overflow-hidden rounded-xl lg:aspect-auto lg:h-full">
            <Photo
              id="w2-eingang"
              alt={de ? 'Sonnenblumen im Eingang von Wohnung 2' : 'Sunflowers in the entrance of apartment 2'}
              sizes="(min-width: 1024px) 660px, 60vw"
              className="h-full w-full object-cover object-[80%_50%]"
            />
          </div>
        </div>
        <div data-float="" className="col-span-5 self-end lg:col-span-4 lg:col-start-5">
          <Photo
            id="w2-flur"
            alt={de ? 'Heller Flur in Wohnung 2' : 'Bright hallway in apartment 2'}
            sizes="(min-width: 1024px) 320px, 42vw"
            className="aspect-[4/5] w-full rounded-xl object-cover object-[50%_60%] lg:aspect-square"
          />
        </div>
      </div>
    </section>
  );
};

export default Welcome;

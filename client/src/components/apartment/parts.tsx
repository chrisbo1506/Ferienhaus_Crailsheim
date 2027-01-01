import React from 'react';
import { Link } from 'wouter';
import AvailabilityCalendar from '@/components/AvailabilityCalendar';
import ImageCarousel, { RoomImage } from '@/components/ImageCarousel';
import Photo from '@/components/Photo';
import Words, { Title } from '@/components/Words';
import { useLanguage } from '@/contexts/LanguageContext';
import { heroMotion, useMotion } from '@/lib/motion';
import type { PhotoId } from '@/lib/photos';

export type OpenImage = (src: PhotoId, alt: string) => void;

interface ApartmentHeadProps {
  title: string;
  text: string;
  facts: string[];
  photo: PhotoId;
  photoAlt: string;
  photoPosition?: string;
  /** Sprungmarken: Räume links, Preise und Verfügbarkeit hervorgehoben */
  rooms: [id: string, label: string][];
}

/** Kopfbereich einer Wohnungsseite mit der mitlaufenden Abschnittsnavigation */
export const ApartmentHead: React.FC<ApartmentHeadProps> = ({ title, text, facts, photo, photoAlt, photoPosition, rooms }) => {
  const { language } = useLanguage();
  const de = language === 'de';
  const ref = useMotion<HTMLDivElement>(heroMotion);
  const chip = 'flex min-h-[40px] shrink-0 items-center whitespace-nowrap rounded-lg px-3.5 font-medium transition-colors';

  return (
    <>
      <div ref={ref} className="stage flex h-[92svh] min-h-[600px] flex-col justify-end">
        <div data-hero-depth="" className="absolute inset-0">
          <div data-hero-photo="" className="h-full w-full">
            <Photo
              id={photo}
              alt={photoAlt}
              sizes="max(100vw, 138svh)"
              className="h-full w-full object-cover"
              style={{ objectPosition: photoPosition }}
              eager
            />
          </div>
        </div>
        <div className="stage-shade" />
        <div className="wrap relative pb-8 md:pb-10">
          <h1 className="text-[clamp(3.6rem,1rem+12.5vw,13rem)] leading-[0.95] tracking-[-0.025em]">
            <Words text={title} />
          </h1>
          <p data-hero-rest="" className="mt-4 max-w-[42rem] lg:mt-9 text-lg md:text-xl">
            {text}
          </p>
          <ul data-hero-rest="" className="mt-6 flex flex-wrap gap-x-6 gap-y-1 border-t border-white/40 pt-4 font-medium md:gap-x-10 md:text-lg">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      </div>

      <nav className="subnav sticky top-16 z-40 border-b border-sage-deep bg-white" aria-label={de ? 'Abschnitte' : 'Sections'}>
        <div className="wrap flex gap-1.5 overflow-x-auto py-1.5 [scrollbar-width:none]">
          <a href="#prices" className={`${chip} bg-leaf text-white hover:bg-leaf-soft lg:order-2 lg:ml-auto`}>
            {de ? 'Preise' : 'Prices'}
          </a>
          <a href="#availability" className={`${chip} bg-leaf text-white hover:bg-leaf-soft lg:order-2`}>
            {de ? 'Verfügbarkeit' : 'Availability'}
          </a>
          {rooms.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={`${chip} text-ink hover:bg-sage`}>
              {label}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
};

/** Text links, Bilder rechts. Auf dem Handy untereinander. */
export const Room: React.FC<{
  id?: string;
  title?: string;
  images?: RoomImage[];
  onImageClick: OpenImage;
  children: React.ReactNode;
}> = ({ id, title, images = [], onImageClick, children }) => (
  <div id={id} className="grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
    <div className="space-y-5 lg:sticky lg:top-40 lg:self-start">
      {title && <Title as="h3" text={title} className="text-[clamp(1.6rem,0.6rem+1.6vw,2.25rem)]" />}
      {children}
    </div>
    <ImageCarousel images={images} onImageClick={onImageClick} className="min-w-0" />
  </div>
);

export const TickList: React.FC<{ title?: string; items: string[] }> = ({ title, items }) => (
  <div>
    {title && <h4 className="mb-2.5 font-bold">{title}</h4>}
    <ul className="ticks space-y-1.5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);

export const BedroomStandard: React.FC = () => {
  const { language } = useLanguage();
  const de = language === 'de';
  return (
    <div className="grid gap-3 rounded-xl bg-sage p-6 md:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-14">
      <h3>{de ? 'Standardausstattung aller Schlafzimmer' : 'Standard features of all bedrooms'}</h3>
      <p>
        {de
          ? 'Alle Schlafzimmer sind mit Nachttischen, Leselampen mit USB-Anschlüssen, geräumigen Kleiderschränken, Schreibtischen und bequemen Stühlen ausgestattet. Sie finden überall hochwertige Matratzen, zusätzliches Nackenstützkissen, frische Bettwäsche sowie Hand- und Badetücher – alles inklusive.'
          : 'All bedrooms are equipped with bedside tables, reading lamps with USB connections, spacious wardrobes, desks, and comfortable chairs. You will find high-quality mattresses, additional neck support pillows, fresh bed linen as well as hand and bath towels throughout - all inclusive.'}
      </p>
    </div>
  );
};

interface ExtrasProps {
  internet: string;
  outdoor: string;
  smoking: string;
  /** Zusätzlicher Punkt in der Liste Wohnen & Schlafen */
  wardrobe?: string;
}

/** Internet, Außenbereich, Raucherhinweis und die komplette Ausstattungsliste */
export const Extras: React.FC<ExtrasProps> = ({ internet, outdoor, smoking, wardrobe }) => {
  const { language } = useLanguage();
  const de = language === 'de';

  return (
    <section className="band bg-sage">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-14">
          <div className="space-y-4">
            <h3>{de ? 'Internet & Unterhaltung' : 'Internet & Entertainment'}</h3>
            <p>{internet}</p>
          </div>
          <div className="space-y-4">
            <h3>{de ? 'Außenbereich & Parkmöglichkeiten' : 'Outdoor area & parking'}</h3>
            <TickList
              items={[
                outdoor,
                de
                  ? 'Eine E-Ladestation für Elektroautos und E-Bikes befindet sich direkt vor dem Haus und kann auf Anfrage dazu gebucht werden.'
                  : 'An e-charging station for electric cars and e-bikes is located directly in front of the house and can be booked on request.',
                de
                  ? 'Zusätzlich stehen auf dem Grundstück private Parkplätze zur Verfügung.'
                  : 'Additionally, private parking spaces are available on the property.',
              ]}
            />
          </div>
          <div className="space-y-4">
            <h3>{de ? 'Hinweis für Raucher' : 'Information for smokers'}</h3>
            <p>{smoking}</p>
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-t border-sage-deep pt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-14">
          <div className="space-y-4">
            <h2>{de ? 'Komplette Ausstattung – Alles, was Sie brauchen' : 'Complete equipment - Everything you need'}</h2>
            <p>
              {de
                ? 'Unsere Wohnung ist vollständig eingerichtet, sodass Sie nur Ihre persönlichen Dinge mitbringen müssen. Zur Standardausstattung in allen Räumen gehören:'
                : 'Our apartment is fully furnished so that you only need to bring your personal belongings. The standard equipment in all rooms includes:'}
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <TickList
              title={de ? 'Wohnen & Schlafen' : 'Living & Sleeping'}
              items={[
                de ? 'Bequeme Betten mit hochwertigen Matratzen' : 'Comfortable beds with high-quality mattresses',
                de ? 'Frische Bettwäsche und Handtücher' : 'Fresh bed linen and towels',
                de ? 'Kleiderschränke mit ausreichend Platz' : 'Wardrobes with sufficient space',
                ...(wardrobe ? [wardrobe] : []),
                de ? 'Schreibtische und Arbeitsstühle in jedem Schlafzimmer' : 'Desks and office chairs in each bedroom',
                de ? 'Smart-TV mit Streamingdiensten' : 'Smart TV with streaming services',
              ]}
            />
            <TickList
              title={de ? 'Küche & Haushalt' : 'Kitchen & Household'}
              items={[
                de ? 'Vollfunktionsfähige Küche mit allen Geräten' : 'Fully functional kitchen with all appliances',
                de ? 'Geschirr und Besteck' : 'Dishes and cutlery',
                de ? 'Waschmaschine & Wäschetrockner' : 'Washing machine & dryer',
                de ? 'Bügeleisen & Bügelbrett' : 'Iron & ironing board',
                de ? 'Staubsauger und Reinigungsmittel' : 'Vacuum cleaner and cleaning supplies',
              ]}
            />
            <p className="sm:col-span-2">
              {de
                ? 'Egal ob Sie beruflich unterwegs sind, ein paar ruhige Tage benötigen oder mit Freunden anreisen – hier finden Sie Ihre Wohlfühlbasis.'
                : 'Whether you are traveling for business, need a few quiet days, or arriving with friends - here you will find your comfort base.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

/** Preise, Verfügbarkeit und Anfrage */
export const Booking: React.FC<{ rows: [label: string, value: string][] }> = ({ rows }) => {
  const { t, language } = useLanguage();
  const de = language === 'de';
  const surcharge = `(+€25${de ? '/Nacht' : '/night'})`;

  return (
    <>
      <section id="prices" className="band bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-14">
          <div>
            <Title text={t('pricing')} />
            <p className="mt-6 font-medium">{t('basePrice')}</p>
            <p>
              <span className="font-['Young_Serif',serif] text-[clamp(5rem,3rem+7vw,9rem)] leading-none">€98</span>
              <span className="text-lg">{t('perNight')}</span>
            </p>
            <p>{t('twoPeople')}</p>
          </div>

          <div>
            <ul className="rows border-t">
              {rows.map(([label, value]) => (
                <li key={label}>
                  <span>{label}</span>
                  <span className="shrink-0 font-semibold">{value}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid gap-10 md:grid-cols-2">
              <div>
                <h3>{t('discounts')}</h3>
                <p className="mt-3 flex justify-between gap-4 rounded-lg bg-sun px-4 py-3">
                  <span>{t('fourWeeks')}</span>
                  <span className="font-bold">10% {t('discount')}</span>
                </p>
                <p className="mt-4 text-base text-ink-soft">{t('note')}</p>
              </div>
              <div>
                <h3>{de ? 'Saisonale Aufpreise' : 'Seasonal Surcharges'}</h3>
                <p className="mt-3 text-base">
                  {de
                    ? 'Zu bestimmten Saisonzeiten berechnen wir einen Aufpreis von 25€ pro Nacht (nur auf den Grundpreis):'
                    : 'During certain seasonal periods, we charge a surcharge of €25 per night (only on the base price):'}
                </p>
                <dl className="mt-3 space-y-2.5">
                  <div>
                    <dt className="font-semibold">{de ? 'Volksfest:' : 'Folk Festival:'}</dt>
                    <dd>17.09. bis 24.09. {surcharge}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">{de ? 'Weihnachten & Silvester:' : 'Christmas & New Year:'}</dt>
                    <dd>23.12. bis 02.01. {surcharge}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="availability" className="wrap pb-16 md:pb-24">
        <Title text={t('availability')} className="mb-8" />
        <AvailabilityCalendar />
      </section>

      <section className="bg-sun">
        <div className="wrap flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
          <p className="text-lg">
            {de ? 'Adresse: Im Schanzbuck 48, 74564 Crailsheim-Roßfeld' : 'Address: Im Schanzbuck 48, 74564 Crailsheim-Roßfeld'}
          </p>
          <Link href="/kontakt" className="btn btn-leaf">
            {de
              ? 'Jetzt anfragen & buchen – wir freuen uns auf Ihren Besuch!'
              : 'Inquire & book now - we look forward to your visit!'}
          </Link>
        </div>
      </section>
    </>
  );
};

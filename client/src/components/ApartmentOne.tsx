import React, { useCallback, useState } from 'react';
import { BedroomStandard, Booking, Extras, Room, TickList } from '@/components/apartment/parts';
import type { RoomImage } from '@/components/ImageCarousel';
import { Title } from '@/components/Words';
import ImageModal from '@/components/ImageModal';
import { useLanguage } from '@/contexts/LanguageContext';
import { reveal, useMotion } from '@/lib/motion';
import type { PhotoId } from '@/lib/photos';

const ApartmentOne: React.FC = () => {
  const { t, language } = useLanguage();
  const de = language === 'de';
  const [selected, setSelected] = useState<RoomImage | null>(null);

  const ref = useMotion<HTMLDivElement>(reveal, [language]);

  const openImage = (src: PhotoId, alt: string) => setSelected({ src, alt });
  const closeImage = useCallback(() => setSelected(null), []);

  const views = (ids: PhotoId[], nameDe: string, nameEn: string): RoomImage[] =>
    ids.map((src, i) => ({ src, alt: de ? `${nameDe} Ansicht ${i + 1}` : `${nameEn} View ${i + 1}` }));

  return (
    <div ref={ref} id="wohnung1">
      <section className="band bg-white">
        <div className="wrap space-y-24 md:space-y-40">
          <p className="max-w-[62rem] font-['Young_Serif',serif] text-[clamp(1.35rem,1.05rem+1.5vw,2.25rem)] leading-[1.35]">
            {de
              ? 'Wir bieten Ihnen eine großzügige, vollständig möblierte 4-Zimmer-Wohnung im Erdgeschoss in unserem Ferienhaus in Crailsheim-Roßfeld. Die Wohnung wurde mit Blick auf Funktionalität, Komfort und zeitgemäßes Wohnen eingerichtet und eignet sich ideal für Geschäftsreisende, Pendler und Urlauber.'
              : 'We offer you a spacious, fully furnished 4-room apartment on the ground floor in our vacation home in Crailsheim-Roßfeld. The apartment was furnished with functionality, comfort, and contemporary living in mind and is ideal for business travelers, commuters, and vacationers.'}
          </p>

          <div>
            <Title text={de ? 'Wohnungsausstattung im Detail' : 'Apartment details'} className="mb-12" />
            <Room
              id="checkin"
              title={de ? 'Eigenständiger Zugang & flexibler Check-In' : 'Independent access & flexible check-in'}
              images={[
                {
                  src: 'w1-eingangsbereich-wohnung',
                  alt: de ? 'Eingangsbereich mit Codeschloss' : 'Entrance area with code lock',
                },
              ]}
              onImageClick={openImage}
            >
              <p>
                {de
                  ? 'Sowohl die Haustür als auch die Wohnungstür sind mit elektronischen Codeschlössern ausgestattet. Das ermöglicht Ihnen einen einfachen und kontaktlosen Zugang.'
                  : 'Both the front door and the apartment door are equipped with electronic code locks. This allows you easy and contactless access.'}
              </p>
              <dl className="grid grid-cols-2 gap-6 rounded-xl bg-sage p-5">
                <div>
                  <dt>Check-In</dt>
                  <dd className="text-lg font-bold">{de ? 'ab 15:00 Uhr' : 'from 3:00 PM'}</dd>
                </div>
                <div>
                  <dt>Check-Out</dt>
                  <dd className="text-lg font-bold">{de ? 'bis 11:00 Uhr' : 'until 11:00 AM'}</dd>
                </div>
              </dl>
              <p>{de ? 'Early/Late Check-In auf Anfrage möglich' : 'Early/late check-in available on request'}</p>
            </Room>
          </div>

          <div id="bedrooms" className="space-y-16 md:space-y-28">
            <Title text={de ? 'Drei individuell gestaltete Schlafzimmer' : 'Three individually designed bedrooms'} />
            <Room
              title={de ? 'Braunes Schlafzimmer' : 'Brown Bedroom'}
              images={views(['w1-braunes-zimmer-1', 'w1-braunes-zimmer-2', 'w1-braunes-zimmer-3'], 'Braunes Schlafzimmer', 'Brown Bedroom')}
              onImageClick={openImage}
            >
              <p>
                {de
                  ? 'Ausgestattet mit einem 160 cm breiten Doppelbett. Warme Farbgestaltung sorgt für eine ruhige und behagliche Atmosphäre – ideal zum Abschalten nach einem langen Arbeitstag.'
                  : 'Equipped with a 160 cm wide double bed. Warm color design creates a quiet and cozy atmosphere - ideal for unwinding after a long working day.'}
              </p>
            </Room>
            <Room
              title={de ? 'Schwarzes Schlafzimmer' : 'Black Bedroom'}
              images={views(['w1-schwarzes-zimmer-1', 'w1-schwarzes-zimmer-2'], 'Schwarzes Schlafzimmer', 'Black Bedroom')}
              onImageClick={openImage}
            >
              <p>
                {de
                  ? 'Dieses Zimmer verfügt über ein 140 cm breites Bett mit stilvollen dunklen Möbeln. Der reduzierte Look und funktionale Schnitt machen es besonders beliebt bei Alleinreisenden oder Geschäftsreisenden.'
                  : 'This room has a 140 cm wide bed with stylish dark furniture. The reduced look and functional design make it particularly popular with solo travelers or business travelers.'}
              </p>
            </Room>
            <Room
              title={de ? 'Weißes Schlafzimmer' : 'White Bedroom'}
              images={views(
                ['w1-weisses-zimmer-1', 'w1-weisses-zimmer-2', 'w1-weisses-zimmer-3', 'w1-weisses-zimmer-4'],
                'Weißes Schlafzimmer',
                'White Bedroom',
              )}
              onImageClick={openImage}
            >
              <p>
                {de
                  ? 'Ebenfalls mit einem 140 cm breiten Bett ausgestattet, wirkt dieses Zimmer besonders hell und freundlich. Es eignet sich ideal als Rückzugsort für Paare oder Einzelpersonen.'
                  : 'Also equipped with a 140 cm wide bed, this room appears particularly bright and friendly. It is ideal as a retreat for couples or individuals.'}
              </p>
            </Room>
            <BedroomStandard />
          </div>

          <Room
            id="kitchen"
            title={de ? 'Küche mit Essbereich' : 'Kitchen with dining area'}
            images={views(['w1-kueche-1', 'w1-kueche-2', 'w1-kueche-3'], 'Küche', 'Kitchen')}
            onImageClick={openImage}
          >
            <p>
              {de
                ? 'Die separate Küche mit Essbereich ist funktional eingerichtet und bietet Ihnen genügend Platz für mehrere Personen. Die Ausstattung umfasst:'
                : 'The separate kitchen with dining area is functionally furnished and offers enough space for several people. The equipment includes:'}
            </p>
            <TickList
              items={[
                de ? 'Kühl-Gefrierkombination' : 'Refrigerator-freezer combination',
                de ? 'Backofen mit Cerankochfeld' : 'Oven with ceramic cooktop',
                de ? 'Spülmaschine' : 'Dishwasher',
                de ? 'Mikrowelle' : 'Microwave',
                de ? 'Wasserkocher, Handrührgerät, Toaster' : 'Water kettle, hand mixer, toaster',
                de ? 'Kaffeevollautomat' : 'Fully automatic coffee machine',
                de ? 'Geschirr und Besteck' : 'Dishes and cutlery',
                de ? 'Staubsauger, Bügelbrett, Dampfbügeleisen' : 'Vacuum cleaner, ironing board, steam iron',
              ]}
            />
          </Room>

          <Room
            id="livingroom"
            title={de ? 'Wohnzimmer' : 'Living room'}
            images={views(['w1-wohnzimmer', 'w1-wohnzimmer-2', 'w1-wohnzimmer-3', 'w1-wohnzimmer-4'], 'Wohnzimmer', 'Living Room')}
            onImageClick={openImage}
          >
            <p>
              {de
                ? 'Im separaten Wohnzimmer befindet sich eine gemütliche Sitzecke mit Relaxfunktion sowie ein Smart-TV. Von hier aus gelangen Sie direkt auf die Terrasse.'
                : 'The separate living room has a cozy seating area with relaxation function and a smart TV. From here you have direct access to the terrace.'}
            </p>
          </Room>

          <Room
            id="bathroom"
            title={de ? 'Badezimmer & separates WC' : 'Bathroom & separate toilet'}
            images={[
              { src: 'w1-bad-1', alt: de ? 'Badezimmer' : 'Bathroom' },
              { src: 'w1-toilette', alt: de ? 'Separates WC' : 'Separate Toilet' },
            ]}
            onImageClick={openImage}
          >
            <p>
              {de
                ? 'Das Badezimmer ist mit einer praktischen Eckbadewanne inkl. Duschwand ausgestattet. Zusätzlich stehen eine Waschmaschine und ein Trockner zur Verfügung – besonders praktisch für Langzeitgäste. Das WC befindet sich in einem separaten Raum.'
                : 'The bathroom is equipped with a practical corner bathtub including shower wall. Additionally, a washing machine and dryer are available - especially practical for long-term guests. The toilet is located in a separate room.'}
            </p>
          </Room>
        </div>
      </section>

      <Extras
        internet={
          de
            ? 'In der Wohnung und auf der Terrasse steht Ihnen ein Gäste-WLAN für alltägliche Online-Aktivitäten, Streaming oder Homeoffice zur Verfügung. Der Smart-TV bietet Zugang zu gängigen Streamingdiensten.'
            : 'In the apartment and on the terrace, guest WiFi is available for everyday online activities, streaming, or home office. The smart TV provides access to common streaming services.'
        }
        outdoor={
          de
            ? 'Ab dem Frühjahr lädt eine möblierte Terrasse zum Verweilen ein.'
            : 'From spring, a furnished terrace invites you to linger.'
        }
        smoking={
          de
            ? 'Rauchen ist ausschließlich im Außenbereich erlaubt. Ein Aschenbecher steht auf dem Bistrotisch vor dem Eingang bereit.'
            : 'Smoking is only allowed in the outdoor area. An ashtray is provided on the bistro table in front of the entrance.'
        }
      />

      <Booking
        rows={[
          [t('additionalPerson'), `+€30${t('perNight')}`],
          [t('maxOccupancy'), `6 ${t('people')}`],
          [t('minStay'), `2 ${t('nights')}`],
        ]}
      />

      {selected && <ImageModal isOpen onClose={closeImage} imageSrc={selected.src} imageAlt={selected.alt} />}
    </div>
  );
};

export default ApartmentOne;

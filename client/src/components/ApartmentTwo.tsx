import React, { useCallback, useState } from 'react';
import { BedroomStandard, Booking, Extras, Room, TickList } from '@/components/apartment/parts';
import type { RoomImage } from '@/components/Gallery';
import { Title } from '@/components/Words';
import ImageModal from '@/components/ImageModal';
import { useLanguage } from '@/contexts/LanguageContext';
import { reveal, useMotion } from '@/lib/motion';
import type { PhotoId } from '@/lib/photos';

const ApartmentTwo: React.FC = () => {
  const { t, language } = useLanguage();
  const de = language === 'de';
  const [selected, setSelected] = useState<RoomImage | null>(null);

  const ref = useMotion<HTMLDivElement>(reveal, [language]);

  const openImage = (src: PhotoId, alt: string) => setSelected({ src, alt });
  const closeImage = useCallback(() => setSelected(null), []);

  const views = (ids: PhotoId[], nameDe: string, nameEn: string, first = 1): RoomImage[] =>
    ids.map((src, i) => ({ src, alt: de ? `${nameDe} Ansicht ${i + first}` : `${nameEn} View ${i + first}` }));

  return (
    <div ref={ref} id="wohnung2">
      <section className="band bg-white">
        <div className="wrap space-y-20 md:space-y-28">
          <p className="max-w-[56rem] text-xl leading-relaxed md:text-2xl md:leading-relaxed">
            {de
              ? 'Wir bieten Ihnen eine gemütliche, vollständig möblierte 3-Zimmer-Wohnung im Obergeschoss in unserem Ferienhaus in Crailsheim-Roßfeld. Die Wohnung wurde mit Blick auf Komfort und zeitgemäßes Wohnen eingerichtet und eignet sich ideal für Paare, kleine Gruppen und Feriengäste.'
              : 'We offer you a cozy, fully furnished 3-room apartment on the upper floor in our vacation home in Crailsheim-Roßfeld. The apartment was furnished with comfort and contemporary living in mind and is ideal for couples, small groups, and vacationers.'}
          </p>

          <div>
            <Title text={de ? 'Wohnungsausstattung im Detail' : 'Apartment details'} className="mb-10 text-leaf" />
            <Room
              id="checkin"
              title={de ? 'Sicherer Eingangsbereich' : 'Secure entrance area'}
              images={[{ src: 'w2-eingang', alt: de ? 'Eingangsbereich' : 'Entrance Area' }]}
              onImageClick={openImage}
            >
              <p>
                {de
                  ? 'Der Zugang zur Wohnung erfolgt über ein digitales Codeschloss – Sie erhalten den Code vor Ihrer Ankunft und können flexibel ein- und auschecken.'
                  : 'Access to the apartment is via a digital code lock - you will receive the code before your arrival and can check in and out flexibly.'}
              </p>
            </Room>
          </div>

          <div id="bedrooms" className="space-y-16 md:space-y-24">
            <Title text={de ? 'Zwei komfortable Schlafzimmer' : 'Two comfortable bedrooms'} className="text-leaf" />
            <Room
              title={de ? 'Großes Schlafzimmer (Hauptschlafzimmer)' : 'Large Bedroom (Master Bedroom)'}
              images={[
                { src: 'w2-schlafzimmer-1', alt: de ? 'Hauptschlafzimmer Ansicht 1' : 'Master Bedroom View 1' },
                { src: 'w2-schlafzimmer-2', alt: de ? 'Hauptschlafzimmer Ansicht 2' : 'Master Bedroom View 2' },
                { src: 'w2-flur', alt: de ? 'Flur zum Schlafzimmer' : 'Hallway to Bedroom' },
                { src: 'w2-schlafzimmer-3', alt: de ? 'Hauptschlafzimmer Ansicht 3' : 'Master Bedroom View 3' },
              ]}
              onImageClick={openImage}
            >
              <p>
                {de
                  ? 'Das Hauptschlafzimmer verfügt über ein Queensize Bett für zwei Personen. Der helle und freundliche Raum bietet viel Platz und Stauraum für einen entspannten Aufenthalt.'
                  : 'The master bedroom features a queen-size bed for two people. The bright and friendly room offers plenty of space and storage for a relaxing stay.'}
              </p>
            </Room>
            <Room
              title={de ? 'Kleines Schlafzimmer (Einzelzimmer)' : 'Small Bedroom (Single Room)'}
              images={[
                { src: 'w2-kleines-zimmer-2', alt: de ? 'Einzelbett im kleinen Schlafzimmer' : 'Single bed in the small bedroom' },
                {
                  src: 'w2-kleines-zimmer',
                  alt: de ? 'Schreibtisch und Schrank im kleinen Schlafzimmer' : 'Desk and wardrobe in the small bedroom',
                },
              ]}
              onImageClick={openImage}
            >
              <p>
                {de
                  ? 'Das kleinere Schlafzimmer ist mit einem bequemen Einzelbett und Smart TV ausgestattet.'
                  : 'The smaller bedroom is equipped with a comfortable single bed and smart TV.'}
              </p>
            </Room>
            <BedroomStandard />
          </div>

          <Room
            id="kitchen"
            title={de ? 'Vollausgestattete Küche' : 'Fully equipped kitchen'}
            images={views(['w2-kueche-1', 'w2-kueche-2', 'w2-kueche-3'], 'Küche', 'Kitchen')}
            onImageClick={openImage}
          >
            <p>
              {de
                ? 'Die moderne Küche bietet alles, was Sie für die Zubereitung von Speisen benötigen. Ob schnelles Frühstück oder mehrgängiges Dinner – hier sind Sie bestens ausgestattet.'
                : 'The modern kitchen offers everything you need to prepare meals. Whether a quick breakfast or a multi-course dinner - you are well equipped here.'}
            </p>
            <TickList
              title={de ? 'Küchenausstattung' : 'Kitchen equipment'}
              items={[
                de ? 'Induktionskochfeld' : 'Induction hob',
                de ? 'Backofen mit Grill- und Mikrowellenfunktion' : 'Oven with grill and microwave function',
                de ? 'Kühl-/Gefrierkombination' : 'Fridge/freezer combination',
                de ? 'Spülmaschine' : 'Dishwasher',
                de ? 'Nespresso Kapselmaschine' : 'Nespresso capsule machine',
                de ? 'Wasserkocher & Toaster' : 'Kettle & toaster',
              ]}
            />
            <TickList
              title={de ? 'Geschirr & Zubehör' : 'Dishes & accessories'}
              items={[
                de ? 'Ausreichend Geschirr' : 'Plenty of tableware',
                de ? 'Töpfe, Pfannen und Kochutensilien' : 'Pots, pans and cooking utensils',
                de ? 'Gläser, Tassen und Besteck' : 'Glasses, cups and cutlery',
                de ? 'Messbecher' : 'Measuring cups',
                de ? 'Gewürze und Grundausstattung' : 'Spices and basic supplies',
              ]}
            />
          </Room>

          <Room
            id="livingroom"
            title={de ? 'Wohn- und Essbereich mit Schlafsofa' : 'Living and dining area with sofa bed'}
            images={[
              ...views(['w2-wohnzimmer-1'], 'Wohnzimmer', 'Living Room'),
              { src: 'w2-schlafsofa', alt: de ? 'Ausgeklapptes Schlafsofa mit Bettwäsche' : 'Sofa bed folded out with bed linen' },
              ...views(['w2-wohnzimmer-2', 'w2-wohnzimmer-3', 'w2-wohnzimmer-4'], 'Wohnzimmer', 'Living Room', 2),
            ]}
            onImageClick={openImage}
          >
            <p>
              {de
                ? 'Das geräumige Wohnzimmer vereint gemütliche Sitzgelegenheiten mit einem praktischen Essbereich. Das Ecksofa mit Schlaffunktion bietet eine zusätzliche Schlafmöglichkeit. Der Smart-TV und der direkte Zugang zur Dachterrasse machen diesen Raum zum Herzstück der Wohnung.'
                : 'The spacious living room combines comfortable seating with a practical dining area. The corner sofa with sleep function provides an additional sleeping option. The smart TV and direct access to the roof terrace make this room the heart of the apartment.'}
            </p>
            <TickList
              title={de ? 'Sitzbereich' : 'Seating area'}
              items={[
                de ? 'Ecksofa mit Schlaffunktion' : 'Corner sofa with sleep function',
                de ? 'Smart-TV mit Streamingdiensten' : 'Smart TV with streaming services',
                de ? 'Couchtisch für Getränke und Snacks' : 'Coffee table for drinks and snacks',
              ]}
            />
            <TickList
              title={de ? 'Essbereich' : 'Dining area'}
              items={[
                de ? 'Esstisch für 4 Personen' : 'Dining table for 4 people',
                de ? 'Bequeme Esszimmerstühle' : 'Comfortable dining chairs',
              ]}
            />
          </Room>

          <Room
            id="bathroom"
            title={de ? 'Badezimmer & separates WC' : 'Bathroom & separate toilet'}
            images={[
              { src: 'w2-bad-1', alt: de ? 'Badezimmer Ansicht 1' : 'Bathroom View 1' },
              { src: 'w2-bad-2', alt: de ? 'Badezimmer Ansicht 2' : 'Bathroom View 2' },
              { src: 'w2-toilet', alt: de ? 'Separates WC' : 'Separate Toilet' },
            ]}
            onImageClick={openImage}
          >
            <p>
              {de
                ? 'Das Badezimmer ist mit Dusche, Waschbecken und Spiegelschrank ausgestattet. Zusätzlich stehen eine Waschmaschine und ein Trockner zur Verfügung – besonders praktisch für Langzeitgäste. Das WC befindet sich in einem separaten Raum.'
                : 'The bathroom is equipped with a shower, a washbasin and a mirror cabinet. Additionally, a washing machine and dryer are available - especially practical for long-term guests. The toilet is located in a separate room.'}
            </p>
          </Room>
        </div>
      </section>

      <section id="roofterrace" className="band bg-leaf text-white [&_.text-ink-soft]:text-white">
        <div className="wrap">
          <Room
            images={views(['w2-dachterrasse-2', 'w2-dachterrasse-1'], 'Dachterrasse', 'Roof Terrace')}
            onImageClick={openImage}
          >
            <Title text={de ? 'Große Dachterrasse mit Überdachung' : 'Large covered roof terrace'} className="text-sun" />
            <p>
              {de
                ? 'Das Highlight der Wohnung ist die große Dachterrasse mit teilweiser Überdachung. Von hier aus genießen Sie einen wunderschönen Ausblick und können sowohl sonnige als auch schattige Plätze nutzen – ideal zum Entspannen und Verweilen.'
                : 'The highlight of the apartment is the large roof terrace with partial covering. From here you can enjoy a beautiful view and use both sunny and shaded spots – ideal for relaxing and lingering.'}
            </p>
            <TickList
              title={de ? 'Ausstattung' : 'Features'}
              items={[
                de ? 'Große überdachte Fläche' : 'Large covered area',
                de ? 'Gemütliche Sitzgruppe' : 'Comfortable seating group',
                de ? 'Sonnenschirm für zusätzlichen Schatten' : 'Parasol for additional shade',
                de ? 'Outdoorteppich' : 'Outdoor rug',
                de ? 'Bequemer Liegestuhl' : 'Comfortable deck chair',
              ]}
            />
            <TickList
              title={de ? 'Nutzungsmöglichkeiten' : 'Usage options'}
              items={[
                de ? 'Entspannung bei jedem Wetter' : 'Relaxation in any weather',
                de ? 'Mahlzeiten im Freien' : 'Outdoor dining',
                de ? 'Arbeitsplatz mit Aussicht' : 'Workspace with a view',
                de ? 'Sonnenbaden und Relaxen' : 'Sunbathing and relaxing',
                de ? 'Perfekt, um die Abendsonne zu genießen' : 'Perfect for enjoying the evening sun',
              ]}
            />
          </Room>
        </div>
      </section>

      <Extras
        internet={
          de
            ? 'In der Wohnung und auf der Dachterrasse steht Ihnen ein Gäste-WLAN für alltägliche Online-Aktivitäten, Streaming oder Homeoffice zur Verfügung. Der Smart-TV bietet Zugang zu gängigen Streamingdiensten.'
            : 'In the apartment and on the roof terrace, guest WiFi is available for everyday online activities, streaming, or home office. The smart TV provides access to common streaming services.'
        }
        outdoor={
          de
            ? 'Große überdachte Dachterrasse mit gemütlicher Sitzgruppe.'
            : 'Large covered roof terrace with comfortable seating group.'
        }
        smoking={
          de
            ? 'Rauchen ist ausschließlich im Außenbereich (Dachterrasse) erlaubt. Ein Aschenbecher steht auf der Terrasse bereit.'
            : 'Smoking is only allowed in the outdoor area (roof terrace). An ashtray is provided on the terrace.'
        }
        wardrobe={de ? 'Garderobe im Eingangsbereich' : 'Coat rack in the entrance area'}
      />

      <Booking
        rows={[
          [de ? '3. Person' : '3rd person', `+€30${t('perNight')}`],
          [de ? '4. Person' : '4th person', `+€30${t('perNight')}`],
          [t('maxOccupancy'), `4 ${t('people')}`],
          [t('minStay'), `2 ${t('nights')}`],
        ]}
      />

      {selected && <ImageModal isOpen onClose={closeImage} imageSrc={selected.src} imageAlt={selected.alt} />}
    </div>
  );
};

export default ApartmentTwo;

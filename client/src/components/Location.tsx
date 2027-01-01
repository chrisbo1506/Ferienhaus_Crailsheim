import React from 'react';
import { Link } from 'wouter';
import { Bus, Dumbbell, Ticket, ShoppingBasket, UtensilsCrossed, LucideIcon } from 'lucide-react';
import AvailabilityCalendar from '@/components/AvailabilityCalendar';
import Embed from '@/components/Embed';
import { useLanguage } from '@/contexts/LanguageContext';

const Location: React.FC = () => {
  const { t, language } = useLanguage();
  const de = language === 'de';

  const groups: { icon: LucideIcon; title: string; places: [name: string, distance?: string][] }[] = [
    {
      icon: ShoppingBasket,
      title: t('shopping'),
      places: [['Aldi Süd', '0,8 km'], ['Kaufland', '0,6 km'], ['Bäckerei Hessenauer', '0,25 km'], [t('moreShops')]],
    },
    {
      icon: Ticket,
      title: t('leisure'),
      places: [
        ['Saunalandschaft Parc Vital', '2,1 km'],
        ['Freibad Crailsheim', '2,1 km'],
        [t('cinemaCity'), '3,3 km'],
        [t('beatBowl'), '6,6 km'],
      ],
    },
    {
      icon: UtensilsCrossed,
      title: t('gastronomy'),
      places: [[t('localRestaurants')], [t('pizzeria')], [t('sushiRestaurant')], [t('kebabHouse')], ["McDonald's"], ['Subway']],
    },
    { icon: Dumbbell, title: t('sports'), places: [[t('fitnessStudio1'), '0,8 km'], ['Bel Vital', '0,4 km']] },
    {
      icon: Bus,
      title: t('publicTransport'),
      places: [
        [t('busStop'), '100 m'],
        [
          de ? 'Bahnhof Crailsheim' : 'Crailsheim train station',
          de ? 'unter 10 Min. mit dem Bus' : 'less than 10 min by bus',
        ],
      ],
    },
  ];

  return (
    <>
      <section className="bg-sage" id="location">
        <div className="wrap band">
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-16">
            <h2>{t('locationEnvironment')}</h2>
            <p className="text-lg">{t('perfectLocation')}</p>
          </div>

          <div className="mt-10 overflow-hidden rounded-xl bg-white lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div className="p-6 md:p-8">
              <h3>{t('address')}</h3>
              <p className="mt-3 text-lg">
                Im Schanzbuck 48
                <br />
                74564 Crailsheim-Roßfeld
              </p>
              <p className="mt-4 text-base text-ink-soft">{t('clickMap')}</p>
            </div>
            <Embed
              src={`https://maps.google.com/maps?width=100%25&height=250&hl=${language}&q=Im+Schanzbuck+48,+74564+Crailsheim&t=&z=13&ie=UTF8&iwloc=B&output=embed`}
              title="Location Map"
              className="h-[300px] lg:h-[380px]"
            />
          </div>

          <h3 className="mt-14">{t('nearby')}</h3>
          <div className="mt-6 gap-x-12 md:columns-2 lg:columns-3">
            {groups.map(({ icon: Icon, title, places }) => (
              <div key={title} className="mb-9 break-inside-avoid">
                <h4 className="flex items-center gap-2.5 border-b-2 border-leaf pb-2.5 font-bold">
                  <Icon size={20} aria-hidden="true" />
                  {title}
                </h4>
                <ul>
                  {places.map(([name, distance]) => (
                    <li key={name} className="flex justify-between gap-4 border-b border-sage-deep py-2">
                      <span>{name}</span>
                      {distance && <span className="text-right text-ink-soft">{distance}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-4 max-w-[46rem] text-lg">{t('locationDescription')}</p>
        </div>
      </section>

      <section id="availability" className="band bg-white">
        <div className="wrap">
          <div className="mb-8 grid gap-4 lg:grid-cols-2 lg:gap-16">
            <h2>{de ? 'Verfügbarkeit prüfen' : 'Check Availability'}</h2>
            <p className="text-lg text-ink-soft">
              {de
                ? 'Überprüfen Sie hier die Verfügbarkeit unserer Ferienwohnung'
                : 'Check the availability of our vacation apartment here'}
            </p>
          </div>
          <AvailabilityCalendar />
          <Link href="/kontakt" className="btn btn-leaf mt-6">
            {de ? 'Jetzt anfragen & buchen' : 'Inquire & Book Now'}
          </Link>
        </div>
      </section>
    </>
  );
};

export default Location;

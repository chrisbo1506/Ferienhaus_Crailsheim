import React from 'react';
import { Link } from 'wouter';
import { Bus, Dumbbell, LucideIcon, ShoppingBasket, Ticket, UtensilsCrossed } from 'lucide-react';
import AvailabilityCalendar from '@/components/AvailabilityCalendar';
import Embed from '@/components/Embed';
import Route, { Stop } from '@/components/home/Route';
import { Title } from '@/components/Words';
import { useLanguage } from '@/contexts/LanguageContext';
import { reveal, useMotion } from '@/lib/motion';

const Location: React.FC = () => {
  const { t, language } = useLanguage();
  const de = language === 'de';
  const ref = useMotion<HTMLDivElement>(reveal, [language]);

  // Nach Entfernung sortiert. Die Symbole stehen für die Gruppen Einkaufen, Freizeit, Sport und Nahverkehr.
  const stops: Stop[] = [
    { distance: '100 m', places: [{ name: t('busStop'), icon: Bus }] },
    { distance: '0,25 km', places: [{ name: 'Bäckerei Hessenauer', icon: ShoppingBasket }] },
    { distance: '0,4 km', places: [{ name: 'Bel Vital', icon: Dumbbell }] },
    { distance: '0,6 km', places: [{ name: 'Kaufland', icon: ShoppingBasket }] },
    {
      distance: '0,8 km',
      places: [
        { name: 'Aldi Süd', icon: ShoppingBasket },
        { name: t('fitnessStudio1'), icon: Dumbbell },
      ],
    },
    {
      distance: '2,1 km',
      places: [
        { name: 'Saunalandschaft Parc Vital', icon: Ticket },
        { name: 'Freibad Crailsheim', icon: Ticket },
      ],
    },
    { distance: '3,3 km', places: [{ name: t('cinemaCity'), icon: Ticket }] },
    { distance: '6,6 km', places: [{ name: t('beatBowl'), icon: Ticket }] },
  ];

  const legend: [LucideIcon, string][] = [
    [ShoppingBasket, t('shopping')],
    [Ticket, t('leisure')],
    [Dumbbell, t('sports')],
    [Bus, t('publicTransport')],
  ];

  const more: { icon: LucideIcon; title: string; places: string[] }[] = [
    {
      icon: UtensilsCrossed,
      title: t('gastronomy'),
      places: [t('localRestaurants'), t('pizzeria'), t('sushiRestaurant'), t('kebabHouse'), "McDonald's", 'Subway'],
    },
    { icon: ShoppingBasket, title: t('shopping'), places: [t('moreShops')] },
    {
      icon: Bus,
      title: t('publicTransport'),
      places: [
        de ? 'Bahnhof Crailsheim: unter 10 Min. mit dem Bus' : 'Crailsheim train station: less than 10 min by bus',
      ],
    },
  ];

  return (
    <div ref={ref} className="overflow-x-clip">
      <section className="bg-sage" id="location">
        <div className="wrap pb-12 pt-16 md:pb-16 md:pt-28">
          <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Title
                text={t('locationEnvironment')}
                className="display text-leaf"
              />
              <p className="mt-6 max-w-[34rem] text-lg md:text-xl">{t('perfectLocation')}</p>
              <p className="mt-5 max-w-[34rem]">{t('locationDescription')}</p>
            </div>
            <div>
              <h3 className="mb-4">{t('nearby')}</h3>
              <ul className="mb-9 flex flex-wrap gap-x-6 gap-y-2 text-base text-ink-soft">
                {legend.map(([Icon, label]) => (
                  <li key={label} className="flex items-center gap-2">
                    <Icon size={18} aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
              <Route stops={stops} />
            </div>
          </div>

          <div className="mt-16 grid gap-10 card p-6 md:p-9 md:grid-cols-[2fr_1fr_1fr] md:gap-12 lg:mt-24">
            {more.map(({ icon: Icon, title, places }) => (
              <div key={title}>
                <h4 className="mb-3 flex items-center gap-2.5 font-bold">
                  <Icon size={20} aria-hidden="true" />
                  {title}
                </h4>
                <ul className={places.length > 1 ? 'gap-x-8 sm:columns-2' : ''}>
                  {places.map((place) => (
                    <li key={place} className="py-1">
                      {place}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="wrap relative pb-16 md:pb-28">
          <Embed
            src={`https://maps.google.com/maps?width=100%25&height=250&hl=${language}&q=Im+Schanzbuck+48,+74564+Crailsheim&t=&z=13&ie=UTF8&iwloc=B&output=embed`}
            title="Location Map"
            className="h-[360px] rounded-t-[24px] lg:h-[540px] lg:rounded-[24px]"
          />
          <div className="rounded-b-[24px] bg-leaf p-6 text-white md:p-8 lg:absolute lg:bottom-36 lg:right-16 lg:w-[25rem] lg:rounded-[20px]">
            <h3>{t('address')}</h3>
            <p className="mt-3 text-lg">
              Im Schanzbuck 48
              <br />
              74564 Crailsheim-Roßfeld
            </p>
            <p className="mt-4 text-base text-white/85">{t('clickMap')}</p>
          </div>
        </div>
      </section>

      <section id="availability" className="band bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <Title text={de ? 'Verfügbarkeit prüfen' : 'Check Availability'} className="text-leaf" />
            <p className="mt-5 text-lg text-ink-soft">
              {de
                ? 'Überprüfen Sie hier die Verfügbarkeit unserer Ferienwohnung'
                : 'Check the availability of our vacation apartment here'}
            </p>
            <Link href="/kontakt" className="btn btn-leaf mt-7">
              {de ? 'Jetzt anfragen & buchen' : 'Inquire & Book Now'}
            </Link>
          </div>
          <AvailabilityCalendar />
        </div>
      </section>
    </div>
  );
};

export default Location;

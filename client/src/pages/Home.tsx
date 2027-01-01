import React, { useEffect } from 'react';
import Hero from '@/components/Hero';
import Location from '@/components/Location';
import Reviews from '@/components/Reviews';
import Apartments from '@/components/home/Apartments';
import Invitation from '@/components/home/Invitation';
import Welcome from '@/components/home/Welcome';
import TerraceScene from '@/components/home/TerraceScene';

const Home: React.FC = () => {
  useEffect(() => {
    const toLocation = sessionStorage.getItem('scrollToLocation') === 'true';
    sessionStorage.removeItem('scrollToLocation');
    const id = toLocation ? 'location' : window.location.hash.slice(1);

    if (!id) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    // Etwas Zeit geben, damit die Seite vollständig aufgebaut ist
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="relative lg:-mt-[var(--head)]">
        <Hero />
        <Welcome />
      </div>
      <Apartments />
      <TerraceScene />
      <Location />
      <Reviews />
      <Invitation />
    </>
  );
};

export default Home;

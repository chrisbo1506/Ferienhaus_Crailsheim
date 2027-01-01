import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Header: React.FC = () => {
  const { switchLanguage, language } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location, navigate] = useLocation();
  const de = language === 'de';

  // Auf Seiten mit großem Startbild liegt die Kopfzeile zuerst durchsichtig auf dem Foto
  const clear = ['/', '/wohnung1', '/wohnung2', '/kontakt'].includes(location) && !scrolled && !menuOpen;

  const closeMenu = () => setMenuOpen(false);

  // Übersicht führt immer ganz nach oben auf die Startseite
  const handleOverviewClick = (e: React.MouseEvent) => {
    e.preventDefault();
    closeMenu();
    if (location === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  // Lage ist ein Abschnitt der Startseite: von anderen Seiten erst dorthin wechseln, dann scrollen
  const handleLocationClick = (e: React.MouseEvent) => {
    e.preventDefault();
    closeMenu();
    if (location === '/') {
      document.getElementById('location')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      sessionStorage.setItem('scrollToLocation', 'true');
      navigate('/');
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const items: { label: string; href: string; active: boolean; onClick: (e: React.MouseEvent) => void }[] = [
    { label: de ? 'Übersicht' : 'Overview', href: '/', active: location === '/', onClick: handleOverviewClick },
    { label: de ? 'Wohnung 1' : 'Apartment 1', href: '/wohnung1', active: location === '/wohnung1', onClick: closeMenu },
    { label: de ? 'Wohnung 2' : 'Apartment 2', href: '/wohnung2', active: location === '/wohnung2', onClick: closeMenu },
    { label: de ? 'Lage' : 'Location', href: '/#location', active: false, onClick: handleLocationClick },
    { label: de ? 'Kontakt' : 'Contact', href: '/kontakt', active: location === '/kontakt', onClick: closeMenu },
  ];

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        clear ? 'border-transparent bg-transparent text-white' : 'border-sage-deep bg-white text-ink'
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" onClick={handleOverviewClick} className="flex items-center gap-3">
          <span className="plate h-9 w-11 text-lg" aria-hidden="true">
            48
          </span>
          <span className="font-['Young_Serif',serif] text-lg leading-tight sm:text-xl">Ferienhaus Crailsheim</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={de ? 'Hauptnavigation' : 'Main navigation'}>
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={item.onClick}
              aria-current={item.active ? 'page' : undefined}
              className={`rounded-lg px-3.5 py-2.5 font-medium transition-colors ${clear ? 'hover:bg-white/15' : 'hover:bg-sage'} ${
                item.active ? (clear ? 'bg-white/20' : 'bg-sage') : ''
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={switchLanguage}
            className={`ml-2 flex min-h-[44px] items-center gap-2 rounded-lg border border-current px-3.5 font-semibold transition-colors ${
              clear ? 'hover:bg-white/15' : 'hover:bg-sage'
            }`}
            title={de ? 'Zur englischen Version wechseln' : 'Switch to German version'}
          >
            {de ? 'EN' : 'DE'}
            <Globe size={17} aria-hidden="true" />
          </button>
        </nav>

        <button
          type="button"
          className="round-btn -mr-2 lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={de ? (menuOpen ? 'Menü schließen' : 'Menü öffnen') : menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto bg-leaf text-white animate-in fade-in slide-in-from-top-2 duration-200 lg:hidden"
          aria-label={de ? 'Hauptnavigation' : 'Main navigation'}
        >
          <ul className="wrap py-3">
            {items.map((item) => (
              <li key={item.href} className="border-b border-white/20">
                <Link
                  href={item.href}
                  onClick={item.onClick}
                  aria-current={item.active ? 'page' : undefined}
                  className={`block py-4 text-xl font-semibold ${item.active ? 'text-sun' : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  switchLanguage();
                  closeMenu();
                }}
                className="flex w-full items-center gap-3 py-4 text-left text-lg font-medium"
              >
                <Globe size={20} aria-hidden="true" />
                {de ? 'Englische Version' : 'German Version'}
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;

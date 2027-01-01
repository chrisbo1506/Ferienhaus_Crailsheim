import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Globe, Menu, X } from 'lucide-react';
import Logo from '@/components/Logo';
import { useLanguage } from '@/contexts/LanguageContext';

const Header: React.FC = () => {
  const { switchLanguage, language, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location, navigate] = useLocation();
  const de = language === 'de';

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
    <header className="sticky top-0 z-50">
      <div className={`bar ${scrolled || menuOpen ? 'bar-docked' : ''}`} />
      <div className="wrap flex h-[var(--head)] items-center justify-between lg:pt-2 gap-4">
        <Link href="/" onClick={handleOverviewClick} className="shrink-0">
          <Logo wide className="h-10 w-auto lg:h-12" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={de ? 'Hauptnavigation' : 'Main navigation'}>
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={item.onClick}
              aria-current={item.active ? 'page' : undefined}
              className={`relative whitespace-nowrap px-3 py-2.5 font-medium text-leaf after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:rounded-full after:bg-sun-deep after:transition-transform after:duration-200 hover:after:scale-x-100 xl:px-4 ${
                item.active ? 'after:scale-x-100' : 'after:scale-x-0'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={switchLanguage}
            className="ml-1 flex min-h-[44px] items-center gap-2 rounded-xl px-3 font-semibold text-leaf transition-colors hover:bg-sage"
            title={de ? 'Zur englischen Version wechseln' : 'Switch to German version'}
          >
            {de ? 'EN' : 'DE'}
            <Globe size={17} aria-hidden="true" />
          </button>
          <Link href="/kontakt" className="btn btn-leaf ml-2 !hidden whitespace-nowrap xl:!inline-flex !px-5">
            {t('sendInquiry')}
          </Link>
        </nav>

        <button
          type="button"
          className="round-btn -mr-2 text-leaf lg:hidden"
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
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--head))] overflow-y-auto bg-leaf text-white animate-in fade-in slide-in-from-top-2 duration-200 lg:hidden"
          aria-label={de ? 'Hauptnavigation' : 'Main navigation'}
        >
          <ul className="wrap py-3">
            {items.map((item) => (
              <li key={item.href} className="border-b border-white/20">
                <Link
                  href={item.href}
                  onClick={item.onClick}
                  aria-current={item.active ? 'page' : undefined}
                  className={`block py-4 text-xl font-semibold ${item.active ? 'underline decoration-2 underline-offset-8' : ''}`}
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

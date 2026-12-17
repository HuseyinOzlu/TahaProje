'use client';

import { useEffect, useState } from 'react';

interface NavbarProps {
  brandName: string;
  phoneHref: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'Biz Kimiz' },
  { id: 'overview', label: 'Proje' },
  { id: 'features', label: 'Özellikler' },
  { id: 'floor-plans', label: 'Kat Planları' },
  { id: 'gallery', label: 'Galeri' },
  { id: 'faq', label: 'S.S.S.' },
] as const;

export function Navbar({ brandName, phoneHref, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`taha-navbar fixed-top py-3 ${scrolled ? 'scrolled' : 'bg-transparent'}`}
      role="banner"
    >
      <div className="container">
        <nav className="d-flex align-items-center justify-content-between" aria-label="Ana gezinme">
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className={`btn btn-link text-decoration-none p-0 d-flex align-items-center gap-2 ${
              scrolled ? 'text-dark' : 'text-white'
            }`}
          >
            <span
              className="d-inline-block border border-1 px-2 py-1 small fw-semibold"
              style={{
                letterSpacing: '0.16em',
                borderColor: scrolled ? 'var(--accent-500)' : 'rgba(255,255,255,0.65)',
                color: scrolled ? 'var(--accent-500)' : '#ffffff',
              }}
            >
              TP
            </span>
            <span className="font-serif fs-4 fw-semibold" style={{ letterSpacing: '0.08em' }}>
              {brandName}
            </span>
          </button>

          {/* Desktop navigation */}
          <div className="d-none d-lg-flex align-items-center gap-4">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`btn btn-link text-decoration-none px-1 py-1 small text-uppercase ${
                  scrolled ? 'text-dark' : 'text-white'
                }`}
                style={{ letterSpacing: '0.12em', fontSize: '0.78rem' }}
              >
                {item.label}
              </button>
            ))}
            <a
              href={phoneHref}
              className="btn btn-accent btn-sm px-4 py-2 text-uppercase fw-semibold"
              style={{ letterSpacing: '0.12em', fontSize: '0.75rem' }}
            >
              Hemen Ara
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className={`btn btn-sm d-lg-none border ${
              scrolled ? 'text-dark border-dark' : 'text-white border-light'
            }`}
            aria-expanded={menuOpen}
            aria-label="Menüyü aç veya kapat"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? 'Kapat' : 'Menü'}
          </button>
        </nav>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="d-lg-none mt-3 p-4 bg-dominant border border-hairline rounded shadow-sm">
            <div className="d-flex flex-column gap-3">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className="btn btn-link text-dark text-decoration-none text-start p-0 text-uppercase small"
                  style={{ letterSpacing: '0.12em' }}
                >
                  {item.label}
                </button>
              ))}
              <a
                href={phoneHref}
                className="btn btn-accent btn-sm text-uppercase mt-2 fw-semibold"
                style={{ letterSpacing: '0.12em' }}
              >
                Hemen Ara
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

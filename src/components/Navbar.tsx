import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Instagram, Menu, Phone, Sparkles, X } from 'lucide-react';
import { SALON } from '@/lib/salon';
import { useBooking } from '@/lib/BookingContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/lookbook', label: 'Lookbook' },
  { to: '/boutique', label: 'Boutique' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openDrawer } = useBooking();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50">
        {/* Announcement bar */}
        <div className="hidden bg-onyx py-2 text-center text-[11px] font-medium tracking-[0.2em] text-white/80 sm:block">
          MADINA TOWER, CLUSTER O, JLT <span className="text-champagne">•</span> OPEN DAILY
          11 AM TO 9 PM <span className="text-champagne">•</span>{' '}
          <a href={`tel:${SALON.phoneWhatsapp}`} className="text-champagne hover:text-white">
            {SALON.phoneDisplay}
          </a>
        </div>

        <header
          className={`border-b transition-all duration-300 ${
            scrolled
              ? 'border-stoneborder bg-alabaster/95 shadow-[0_10px_40px_-20px_rgba(24,24,27,0.3)] backdrop-blur-md'
              : 'border-transparent bg-alabaster/80 backdrop-blur-sm'
          }`}
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:py-4">
            <Link to="/" className="group min-w-0">
              <span className="block font-serif text-lg font-semibold tracking-[0.18em] text-onyx transition-colors group-hover:text-champagne sm:text-xl">
                GRAFTON HAIR DXB
              </span>
              <span className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium text-warmgrey">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-champagne opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-champagne" />
                </span>
                Cluster O, JLT <span className="text-champagne">•</span> Open Today
              </span>
            </Link>

            <nav className="hidden items-center gap-7 lg:flex">
              {NAV_LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    `relative py-1 text-[13px] font-semibold tracking-wide transition-colors duration-200 hover:text-champagne ${
                      isActive ? 'text-champagne' : 'text-onyx'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={SALON.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Grafton Hair DXB on Instagram"
                className="hidden h-10 w-10 items-center justify-center rounded-full border border-stoneborder text-warmgrey transition-colors hover:border-champagne hover:text-champagne sm:flex"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <button
                onClick={openDrawer}
                className="hidden items-center gap-2 rounded-full bg-onyx px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-all duration-200 hover:bg-champagne hover:text-onyx hover:shadow-md active:scale-[0.97] md:flex"
              >
                <Sparkles className="h-3.5 w-3.5 text-champagne" />
                Book Now
              </button>
              <button
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-stoneborder text-onyx transition-colors hover:border-champagne hover:text-champagne lg:hidden"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="animate-overlay-in fixed inset-0 z-40 flex flex-col bg-alabaster pt-28 lg:hidden">
          <nav className="flex flex-col gap-1 px-6">
            {NAV_LINKS.map((l, i) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `animate-fade-up border-b border-stoneborder/70 py-4 font-serif text-3xl font-medium transition-colors hover:text-champagne ${
                    isActive ? 'text-champagne' : 'text-onyx'
                  }`
                }
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-auto space-y-3 p-6">
            <button
              onClick={() => {
                setMobileOpen(false);
                openDrawer();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-onyx px-6 py-4 text-sm font-semibold text-white"
            >
              <Sparkles className="h-4 w-4 text-champagne" />
              Book Appointment
            </button>
            <a
              href={`tel:${SALON.phoneWhatsapp}`}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-stoneborder px-6 py-4 text-sm font-semibold text-onyx"
            >
              <Phone className="h-4 w-4 text-champagne" />
              {SALON.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </>
  );
}

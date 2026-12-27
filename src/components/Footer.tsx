import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone } from 'lucide-react';
import { SALON } from '@/lib/salon';
import { useBooking } from '@/lib/BookingContext';

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/lookbook', label: 'Lookbook' },
  { to: '/boutique', label: 'Boutique' },
  { to: '/contact', label: 'Contact' },
];

export function Footer() {
  const { openDrawer } = useBooking();
  return (
    <footer className="border-t border-stoneborder bg-onyx text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <h3 className="font-serif text-2xl font-semibold tracking-[0.14em]">
              GRAFTON HAIR DXB
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              Dubai's destination for dimensional hair, beauty and nail artistry. A private
              luxury studio in the heart of JLT.
            </p>
            <button
              onClick={openDrawer}
              className="mt-5 rounded-full bg-champagne px-6 py-3 text-sm font-semibold text-onyx transition-all duration-200 hover:bg-white hover:shadow-lg active:scale-[0.98]"
            >
              Book Appointment
            </button>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:gap-14">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-champagne">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="text-white/70 transition-colors hover:text-champagne"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-champagne">
                Contact
              </p>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li>
                  <a
                    href={`tel:${SALON.phoneWhatsapp}`}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-champagne"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-champagne" />
                    {SALON.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={SALON.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-champagne"
                  >
                    <Instagram className="h-4 w-4 shrink-0 text-champagne" />
                    {SALON.handle}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-champagne">
                Location
              </p>
              <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-white/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                Madina Tower, Cluster O
                <br />
                Jumeirah Lakes Towers, Dubai
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Grafton Hair DXB. All rights reserved. Made with ❤️
            by Arbab
          </p>
          <p className="text-xs text-white/40">Open daily 11:00 AM to 9:00 PM</p>
        </div>
      </div>
    </footer>
  );
}

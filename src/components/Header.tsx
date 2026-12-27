import { Instagram, MapPin, Phone, Sparkles } from 'lucide-react';
import { SALON } from '@/lib/salon';

interface HeaderProps {
  onBook: () => void;
}

export function Header({ onBook }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-stoneborder/70 bg-alabaster/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:py-4">
        <div className="min-w-0">
          <h1 className="truncate font-serif text-lg font-semibold tracking-[0.18em] text-onyx sm:text-xl">
            GRAFTON HAIR DXB
          </h1>
          <p className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium text-champagne">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-champagne opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-champagne" />
            </span>
            <span className="truncate text-warmgrey">
              Madina Tower, Cluster O, JLT <span className="text-champagne">•</span> Open Today
            </span>
          </p>
        </div>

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
            onClick={onBook}
            className="flex items-center gap-2 rounded-full bg-onyx px-4 py-2.5 text-xs font-semibold tracking-wide text-white transition-all duration-200 hover:bg-onyx/85 hover:shadow-md active:scale-[0.97] sm:px-5"
          >
            <Sparkles className="h-3.5 w-3.5 text-champagne" />
            Book Now
          </button>
        </div>
      </div>
    </header>
  );
}

interface HeroProps {
  onBook: () => void;
  onExplore: () => void;
}

export function Hero({ onBook, onExplore }: HeroProps) {
  return (
    <section className="px-4 pt-5 sm:px-6 lg:pt-10">
      <div className="mx-auto max-w-6xl">
        <div className="animate-fade-up overflow-hidden rounded-3xl border border-stoneborder bg-white shadow-[0_20px_60px_-30px_rgba(24,24,27,0.25)] lg:grid lg:grid-cols-2">
          <div className="relative h-64 sm:h-80 lg:h-full lg:min-h-[520px]">
            <img
              src="/images/hero-salon.webp"
              alt="Inside the Grafton Hair DXB salon in JLT, Dubai"
              className="absolute inset-0 h-full w-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-onyx/50 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-onyx backdrop-blur">
              <MapPin className="h-3.5 w-3.5 text-champagne" />
              JLT, Dubai
            </div>
          </div>

          <div className="flex flex-col justify-center gap-5 px-6 py-8 sm:px-10 lg:px-12 lg:py-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-champagne">
              Hair • Beauty • Nails • Boutique
            </p>
            <h2 className="font-serif text-4xl font-medium leading-[1.1] text-onyx sm:text-5xl lg:text-[3.4rem]">
              Dubai's Destination for{' '}
              <span className="italic text-champagne">Dimensional Hair</span>, Beauty & Nail
              Artistry
            </h2>
            <p className="max-w-md text-sm font-normal leading-relaxed text-warmgrey">
              A private luxury studio in the heart of JLT. Dimensional colour, Russian gel
              artistry and event glam, delivered with quiet, five star attention.
            </p>

            <div className="flex flex-col gap-2.5 text-sm text-onyx">
              <span className="inline-flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-champagne" />
                {SALON.address}
              </span>
              <a
                href={`tel:${SALON.phoneWhatsapp}`}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-champagne"
              >
                <Phone className="h-4 w-4 shrink-0 text-champagne" />
                {SALON.phoneDisplay}
              </a>
            </div>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={onBook}
                className="flex-1 rounded-full bg-onyx px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-onyx/85 hover:shadow-lg active:scale-[0.98]"
              >
                Book Appointment
              </button>
              <button
                onClick={onExplore}
                className="flex-1 rounded-full border border-onyx/20 bg-white px-6 py-3.5 text-sm font-semibold text-onyx transition-all duration-200 hover:border-champagne hover:text-champagne active:scale-[0.98]"
              >
                Explore Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

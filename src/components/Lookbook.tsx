import { MapPin, Navigation } from 'lucide-react';
import { IMAGES, LOOKBOOK, SALON } from '@/lib/salon';

export function Lookbook() {
  return (
    <section id="lookbook" className="scroll-mt-20 pt-14 lg:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-champagne">
              The Lookbook
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-onyx sm:text-4xl">
              Recent Work at Grafton
            </h2>
          </div>
          <a
            href={SALON.instagram}
            target="_blank"
            rel="noreferrer"
            className="hidden shrink-0 text-xs font-semibold text-champagne underline-offset-4 hover:underline sm:block"
          >
            See more on Instagram
          </a>
        </div>
      </div>

      <div className="lookbook-scroll mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:px-6 lg:px-[max(1.5rem,calc((100vw-72rem)/2))]">
        {LOOKBOOK.slice(0, 10).map((item) => (
          <figure
            key={item.label}
            className="group relative w-64 shrink-0 snap-center overflow-hidden rounded-2xl border border-stoneborder bg-white sm:w-72"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={item.src}
                alt={item.alt ?? item.label}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-onyx/80 to-transparent px-4 pb-3 pt-8">
              <span className="text-sm font-semibold text-white">{item.label}</span>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                {item.tag}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function LocationCard() {
  return (
    <section id="visit" className="scroll-mt-20 px-4 pt-14 sm:px-6 lg:pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-3xl border border-stoneborder bg-white lg:grid lg:grid-cols-5">
          <div className="relative h-56 lg:col-span-3 lg:h-full lg:min-h-[320px]">
            <img
              src={IMAGES.salonDetail}
              alt="The Grafton Hair DXB studio interior"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-onyx/30 to-transparent" />
          </div>

          <div className="flex flex-col justify-center gap-4 p-6 sm:p-10 lg:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-champagne">
              Visit Us
            </p>
            <h2 className="font-serif text-3xl font-medium text-onyx">Find the Salon</h2>
            <p className="text-sm leading-relaxed text-warmgrey">
              Tucked inside Madina Tower in JLT's Cluster O, minutes from the DMCC metro and
              with valet parking at the tower entrance.
            </p>
            <div className="flex items-start gap-2.5 rounded-2xl border border-stoneborder bg-alabaster p-4">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
              <div>
                <p className="text-sm font-semibold text-onyx">Madina Tower, Cluster O</p>
                <p className="text-xs text-warmgrey">Jumeirah Lakes Towers, Dubai</p>
              </div>
            </div>
            <a
              href={SALON.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-onyx px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-champagne hover:shadow-lg active:scale-[0.98]"
            >
              <Navigation className="h-4 w-4" />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

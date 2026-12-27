import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { CtaBanner } from '@/components/CtaBanner';
import { Instagram } from 'lucide-react';
import { IMAGES, LOOKBOOK, SALON } from '@/lib/salon';

export default function LookbookPage() {
  return (
    <>
      <PageHero
        eyebrow="The Lookbook"
        title="Recent work from the studio"
        subtitle="Dimensional brunettes, creamy blondes, Russian gel artistry and nights out in JLT. Every look created at Grafton."
        image={IMAGES.colourInAction}
      />

      <section className="px-4 pt-12 sm:px-6 lg:pt-16">
        <div className="mx-auto max-w-6xl">
          <div className="columns-2 gap-4 sm:columns-2 lg:columns-3">
            {LOOKBOOK.map((item, i) => (
              <Reveal key={item.label} delay={(i % 3) * 90} className="mb-4 break-inside-avoid">
                <figure className="group relative overflow-hidden rounded-2xl border border-stoneborder bg-white">
                  <img
                    src={item.src}
                    alt={item.alt ?? item.label}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-onyx/85 to-transparent px-4 pb-3 pt-12 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="text-sm font-semibold text-white">{item.label}</span>
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                      {item.tag}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 flex flex-col items-center gap-4 rounded-3xl border border-stoneborder bg-white px-6 py-10 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-champagnelight">
                <Instagram className="h-5 w-5 text-champagne" />
              </span>
              <div>
                <h2 className="font-serif text-2xl font-medium text-onyx sm:text-3xl">
                  See the latest on Instagram
                </h2>
                <p className="mt-2 text-sm text-warmgrey">
                  Fresh transformations, pop-up dates and new boutique arrivals, posted first
                  at {SALON.handle}.
                </p>
              </div>
              <a
                href={SALON.instagram}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-onyx px-8 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-champagne hover:text-onyx active:scale-[0.98]"
              >
                Follow {SALON.handle}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Your look could be next"
        subtitle="Book your appointment and let our artists create your next transformation."
      />
    </>
  );
}

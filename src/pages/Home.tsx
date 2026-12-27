import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Gem,
  MapPin,
  Phone,
  Sparkles,
  Star,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { CtaBanner } from '@/components/CtaBanner';
import { useBooking } from '@/lib/BookingContext';
import { IMAGES, SALON, SERVICES, TEAM, TESTIMONIALS } from '@/lib/salon';
import { priceLabel } from '@/lib/booking';

const STATS = [
  { icon: Award, value: '10+', label: 'Years of craft' },
  { icon: Star, value: '4.9', label: 'Client rating' },
  { icon: Gem, value: '15k+', label: 'Services delivered' },
];

const SIGNATURE_IMAGES = [
  { src: IMAGES.balayageBrunette, label: 'Dimensional Balayage' },
  { src: IMAGES.gelManicure, label: 'Russian Gel Artistry' },
  { src: IMAGES.salonSecond, label: 'A Private JLT Studio' },
];

export default function Home() {
  const { add, selected } = useBooking();
  const featured = SERVICES.filter((s) =>
    ['balayage', 'russian-gel-mani', 'soft-glam', 'velvet-mist'].includes(s.id)
  );

  return (
    <>
      {/* Hero */}
      <section className="px-4 pt-28 sm:px-6 lg:pt-40">
        <div className="mx-auto max-w-6xl">
          <div className="animate-fade-up overflow-hidden rounded-3xl border border-stoneborder bg-white shadow-[0_30px_80px_-40px_rgba(24,24,27,0.35)] lg:grid lg:grid-cols-2">
            <div className="relative h-72 sm:h-96 lg:h-full lg:min-h-[560px]">
              <img
                src={IMAGES.heroSalon}
                alt="Inside the Grafton Hair DXB salon in JLT, Dubai"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-onyx/50 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-onyx backdrop-blur">
                <MapPin className="h-3.5 w-3.5 text-champagne" />
                Madina Tower, Cluster O, JLT
              </div>
            </div>

            <div className="flex flex-col justify-center gap-5 px-6 py-10 sm:px-10 lg:px-14 lg:py-16">
              <Reveal delay={100}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-champagne">
                  Hair • Beauty • Nails • Boutique
                </p>
              </Reveal>
              <Reveal delay={180}>
                <h1 className="font-serif text-4xl font-medium leading-[1.08] text-onyx sm:text-5xl lg:text-[3.4rem]">
                  Dubai's Destination for{' '}
                  <span className="italic text-champagne">Dimensional Hair</span>, Beauty &
                  Nail Artistry
                </h1>
              </Reveal>
              <Reveal delay={260}>
                <p className="max-w-md text-sm leading-relaxed text-warmgrey sm:text-base">
                  A private luxury studio in the heart of JLT. Dimensional colour, Russian
                  gel artistry and event glam, delivered with quiet, five star attention.
                </p>
              </Reveal>

              <Reveal delay={340}>
                <div className="flex flex-col gap-2.5 text-sm text-onyx">
                  <a
                    href={`tel:${SALON.phoneWhatsapp}`}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-champagne"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-champagne" />
                    {SALON.phoneDisplay}
                  </a>
                </div>
              </Reveal>

              <Reveal delay={420}>
                <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                  <HeroButton onClick={() => document.getElementById('featured-services')?.scrollIntoView({ behavior: 'smooth' })} primary>
                    Explore the Menu
                  </HeroButton>
                  <HeroButton to="/about">
                    Our Story
                  </HeroButton>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 pt-12 sm:px-6">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-3 sm:gap-6">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <div className="rounded-2xl border border-stoneborder bg-white p-5 text-center sm:p-7">
                <s.icon className="mx-auto h-5 w-5 text-champagne" />
                <p className="mt-3 font-serif text-3xl font-semibold text-onyx sm:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.15em] text-warmgrey">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Signature experience */}
      <section className="px-4 pt-20 sm:px-6 lg:pt-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-champagne">
                The Grafton Signature
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-onyx sm:text-4xl lg:text-5xl">
                Every visit, a small private retreat
              </h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {SIGNATURE_IMAGES.map((img, i) => (
              <Reveal key={img.label} delay={i * 120}>
                <figure className="group relative overflow-hidden rounded-3xl border border-stoneborder">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={img.src}
                      alt={img.label}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-onyx/85 to-transparent p-5 pt-14">
                    <p className="font-serif text-xl font-medium text-white">{img.label}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured services */}
      <section id="featured-services" className="scroll-mt-28 px-4 pt-20 sm:px-6 lg:pt-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-champagne">
                  Client Favourites
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-onyx sm:text-4xl">
                  The services Dubai books most
                </h2>
              </div>
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-champagne"
              >
                View full menu
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
            {featured.map((s, i) => {
              const isPicked = selected.includes(s.id);
              return (
                <Reveal key={s.id} delay={i * 90} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-stoneborder bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-champagne/60 hover:shadow-[0_16px_40px_-20px_rgba(24,24,27,0.4)]">
                    {s.badge && (
                      <span className="mb-2 inline-flex w-fit items-center gap-1 rounded-full bg-champagnelight px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-champagne">
                        <Sparkles className="h-2.5 w-2.5" />
                        {s.badge}
                      </span>
                    )}
                    <h3 className="font-serif text-lg font-semibold leading-snug text-onyx">
                      {s.name}
                    </h3>
                    <p className="mt-1 text-xs text-warmgrey">{s.duration}</p>
                    <p className="mt-auto pt-4 font-sans text-base font-bold text-onyx">
                      {priceLabel(s)}
                    </p>
                    <button
                      onClick={() => add(s)}
                      className={`mt-3 w-full rounded-full py-2.5 text-xs font-semibold transition-all duration-200 active:scale-[0.97] ${
                        isPicked
                          ? 'bg-champagnelight text-champagne'
                          : 'bg-onyx text-white hover:bg-champagne hover:text-onyx'
                      }`}
                    >
                      {isPicked ? 'Added to Booking' : 'Add to Booking'}
                    </button>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team preview */}
      <section className="px-4 pt-20 sm:px-6 lg:pt-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-champagne">
                  The Artists
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-onyx sm:text-4xl">
                  Hands you can trust
                </h2>
              </div>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-champagne"
              >
                Meet the team
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <figure className="group overflow-hidden rounded-3xl border border-stoneborder bg-white">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={t.image}
                      alt={t.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-4">
                    <p className="font-serif text-lg font-semibold text-onyx">{t.name}</p>
                    <p className="text-xs text-champagne">{t.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 pt-20 sm:px-6 lg:pt-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-champagne">
                Word of Mouth
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-onyx sm:text-4xl">
                What clients say
              </h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 120}>
                <blockquote className="flex h-full flex-col rounded-3xl border border-stoneborder bg-white p-7">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <Star
                        key={si}
                        className="h-3.5 w-3.5 fill-champagne text-champagne"
                      />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 font-serif text-lg italic leading-relaxed text-onyx">
                    "{t.quote}"
                  </p>
                  <footer className="mt-5">
                    <p className="text-sm font-bold text-onyx">{t.name}</p>
                    <p className="text-xs text-warmgrey">{t.detail}</p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

function HeroButton({
  children,
  onClick,
  to,
  primary,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  to?: string;
  primary?: boolean;
}) {
  const cls = `flex-1 rounded-full px-6 py-3.5 text-center text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${
    primary
      ? 'bg-onyx text-white hover:bg-champagne hover:text-onyx hover:shadow-lg'
      : 'border border-onyx/20 bg-white text-onyx hover:border-champagne hover:text-champagne'
  }`;
  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

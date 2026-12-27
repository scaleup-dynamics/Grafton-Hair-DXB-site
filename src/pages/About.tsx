import { Gem, HeartHandshake, Leaf, ShieldCheck } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { CtaBanner } from '@/components/CtaBanner';
import { IMAGES, TEAM } from '@/lib/salon';

const VALUES = [
  {
    icon: Gem,
    title: 'Craft Before Everything',
    text: 'Every colour is blended to your hair, your features and your life in Dubai. No templates, no shortcuts.',
  },
  {
    icon: HeartHandshake,
    title: 'Honest Consultations',
    text: 'We tell you what will suit you and what your hair can carry, before we ever pick up a brush.',
  },
  {
    icon: Leaf,
    title: 'Considered Products',
    text: 'Salon professional lines and gentle, high performing formulas chosen for Gulf hair and water.',
  },
  {
    icon: ShieldCheck,
    title: 'Quiet Hygiene',
    text: 'A private studio standard: immaculate tools, fresh linens and a calm, unhurried pace.',
  },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="A private studio with a simple belief: hair is personal"
        subtitle="Grafton Hair DXB was founded on one idea, that every guest leaves as the best version of themselves."
        image={IMAGES.salonDetail}
      />

      {/* Story */}
      <section className="px-4 pt-14 sm:px-6 lg:pt-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <Reveal direction="left">
            <div className="overflow-hidden rounded-3xl border border-stoneborder">
              <img
                src={IMAGES.salonSecond}
                alt="The Grafton Hair DXB studio"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </Reveal>
          <Reveal direction="right">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-champagne">
                Born in JLT
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-onyx sm:text-4xl">
                From a single chair to Dubai's quiet luxury secret
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-warmgrey sm:text-base">
                <p>
                  Grafton began with a small team of colour-obsessed stylists and a waiting
                  list that never stopped growing. Today, from our studio in Madina Tower,
                  the same hands care for clients from across Dubai, Abu Dhabi and beyond.
                </p>
                <p>
                  We kept the private-studio feel on purpose. Fewer chairs, longer
                  appointments, and stylists who remember your story, your wedding, your
                  conference, your next big idea.
                </p>
                <p>
                  What has not changed is the standard: dimensional, lived-in colour that
                  grows out beautifully, nails done with surgical care, and glam that looks
                  like you on your best day.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="px-4 pt-20 sm:px-6 lg:pt-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-champagne">
                What We Stand For
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-onyx sm:text-4xl">
                The Grafton standard
              </h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="h-full rounded-2xl border border-stoneborder bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-champagne/50 hover:shadow-[0_16px_40px_-24px_rgba(24,24,27,0.4)]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-champagnelight">
                    <v.icon className="h-5 w-5 text-champagne" />
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-onyx">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-warmgrey">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team showcase */}
      <section className="px-4 pt-20 sm:px-6 lg:pt-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-champagne">
                The Artists
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-onyx sm:text-4xl">
                Meet the Grafton team
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-warmgrey">
                Senior specialists in colour, styling, Russian gel nails and beauty. Choose a
                preference when you book, or trust us to match you.
              </p>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((t, i) => (
              <Reveal key={t.name} delay={i * 110}>
                <figure className="group overflow-hidden rounded-3xl border border-stoneborder bg-white">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={t.image}
                      alt={`${t.name}, ${t.role}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-onyx backdrop-blur">
                      {t.experience}
                    </span>
                  </div>
                  <figcaption className="p-5">
                    <p className="font-serif text-lg font-semibold text-onyx">{t.name}</p>
                    <p className="text-xs font-semibold text-champagne">{t.role}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {t.specialities.map((s) => (
                        <li
                          key={s}
                          className="rounded-full border border-stoneborder px-2.5 py-0.5 text-[10px] font-medium text-warmgrey"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Come meet us in Cluster O"
        subtitle="Book a complimentary consultation and let us plan your next look together."
      />
    </>
  );
}

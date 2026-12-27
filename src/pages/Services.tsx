import { useState } from 'react';
import { Check, Clock, Plus, Sparkles } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { CtaBanner } from '@/components/CtaBanner';
import { IMAGES, SERVICE_CATEGORIES, SERVICES, type Service, type ServiceCategory } from '@/lib/salon';
import { priceLabel } from '@/lib/booking';
import { useBooking } from '@/lib/BookingContext';

type TabId = ServiceCategory | 'all';

export default function Services() {
  const [activeTab, setActiveTab] = useState<TabId>('all');
  const { add, selected } = useBooking();

  const visible =
    activeTab === 'all' ? SERVICES : SERVICES.filter((s) => s.category === activeTab);

  const grouped = visible.reduce<Record<string, Service[]>>((acc, s) => {
    (acc[s.category] ??= []).push(s);
    return acc;
  }, {});

  return (
    <>
      <PageHero
        eyebrow="The Menu"
        title="Services & Pricing"
        subtitle="Dimensional colour, Russian gel artistry, event glam and house fragrance, all priced in AED and bookable in one tap."
        image={IMAGES.salonSecond}
      />

      <section className="px-4 pt-10 sm:px-6 lg:pt-14">
        <div className="mx-auto max-w-6xl">
          <div className="lookbook-scroll -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
            {SERVICE_CATEGORIES.map((cat) => {
              const active = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 active:scale-95 ${
                    active
                      ? 'border-onyx bg-onyx text-white shadow-md'
                      : 'border-stoneborder bg-white text-warmgrey hover:border-champagne hover:text-champagne'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="mt-10 space-y-12">
            {Object.entries(grouped).map(([catId, items]) => {
              const cat = SERVICE_CATEGORIES.find((c) => c.id === catId);
              return (
                <div key={catId}>
                  <Reveal>
                    <div className="mb-4 flex items-center gap-4 px-1">
                      <h2 className="font-serif text-2xl font-medium text-onyx sm:text-3xl">
                        {cat?.label}
                      </h2>
                      <span className="h-px flex-1 bg-stoneborder" />
                    </div>
                  </Reveal>
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {items.map((s, i) => {
                      const isPicked = selected.includes(s.id);
                      return (
                        <Reveal key={s.id} delay={i * 70} className="h-full">
                          <article
                            className={`flex h-full flex-col rounded-2xl border bg-white p-5 transition-all duration-200 ${
                              isPicked
                                ? 'border-champagne shadow-[0_10px_30px_-15px_rgba(184,150,90,0.55)]'
                                : 'border-stoneborder hover:-translate-y-0.5 hover:border-champagne/60 hover:shadow-[0_10px_30px_-20px_rgba(24,24,27,0.35)]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                {s.badge && (
                                  <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-champagnelight px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-champagne">
                                    <Sparkles className="h-2.5 w-2.5" />
                                    {s.badge}
                                  </span>
                                )}
                                <h3 className="font-serif text-lg font-semibold leading-snug text-onyx">
                                  {s.name}
                                </h3>
                              </div>
                              {isPicked && (
                                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-champagne text-white">
                                  <Check className="h-3.5 w-3.5" />
                                </span>
                              )}
                            </div>
                            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-warmgrey">
                              {s.duration && (
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {s.duration}
                                </span>
                              )}
                              {s.note && <span className="italic">{s.note}</span>}
                            </div>
                            <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                              <span className="font-sans text-base font-bold tracking-tight text-onyx">
                                {priceLabel(s)}
                              </span>
                              <button
                                onClick={() => add(s)}
                                className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                                  isPicked
                                    ? 'bg-champagnelight text-champagne'
                                    : 'bg-onyx text-white hover:bg-champagne hover:text-onyx'
                                }`}
                                aria-pressed={isPicked}
                              >
                                {isPicked ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" />
                                    Added
                                  </>
                                ) : (
                                  <>
                                    <Plus className="h-3.5 w-3.5" />
                                    Add to Booking
                                  </>
                                )}
                              </button>
                            </div>
                          </article>
                        </Reveal>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

import { Gift, ShoppingBag } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { CtaBanner } from '@/components/CtaBanner';
import { BOUTIQUE_PRODUCTS, IMAGES } from '@/lib/salon';
import { formatAED } from '@/lib/booking';
import { useBooking } from '@/lib/BookingContext';
import { SERVICES } from '@/lib/salon';

export default function Boutique() {
  const { add, selected } = useBooking();

  return (
    <>
      <PageHero
        eyebrow="Grafton Boutique"
        title="The salon, bottled"
        subtitle="Our house fragrances and salon exclusives. The scents our clients ask about, made to take home."
        image={IMAGES.fragranceOne}
      />

      <section className="px-4 pt-12 sm:px-6 lg:pt-16">
        <div className="mx-auto max-w-6xl space-y-6">
          {BOUTIQUE_PRODUCTS.map((p, i) => {
            const svc = SERVICES.find((s) => s.id === p.id);
            const isPicked = svc ? selected.includes(svc.id) : false;
            const reversed = i % 2 === 1;
            return (
              <Reveal key={p.id} delay={60}>
                <article
                  className={`grid overflow-hidden rounded-3xl border border-stoneborder bg-white lg:grid-cols-2 ${
                    reversed ? 'lg:[&>figure]:order-2' : ''
                  }`}
                >
                  <figure className="relative min-h-64 overflow-hidden lg:min-h-96">
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </figure>
                  <div className="flex flex-col justify-center gap-4 p-7 sm:p-12">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-champagne">
                      Salon Exclusive
                    </p>
                    <h2 className="font-serif text-3xl font-medium text-onyx sm:text-4xl">
                      {p.name}
                    </h2>
                    <p className="max-w-md text-sm leading-relaxed text-warmgrey sm:text-base">
                      {p.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <span className="font-serif text-3xl font-semibold text-onyx">
                        {formatAED(p.price)}
                      </span>
                      <button
                        onClick={() => svc && add(svc)}
                        className={`flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 active:scale-[0.97] ${
                          isPicked
                            ? 'bg-champagnelight text-champagne'
                            : 'bg-onyx text-white hover:bg-champagne hover:text-onyx'
                        }`}
                      >
                        {isPicked ? (
                          <>
                            <Gift className="h-4 w-4" />
                            Added to Booking
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-4 w-4" />
                            Add to Pickup
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-xs text-warmgrey">
                      Reserve online, collect at your next appointment or message us for
                      delivery across Dubai.
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBanner
        title="Pair your fragrance with your appointment"
        subtitle="Add a boutique piece to your booking and collect it when you come in."
      />
    </>
  );
}

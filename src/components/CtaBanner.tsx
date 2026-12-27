import { Sparkles } from 'lucide-react';
import { Reveal } from './Reveal';
import { useBooking } from '@/lib/BookingContext';

interface CtaBannerProps {
  title?: string;
  subtitle?: string;
}

export function CtaBanner({
  title = 'Ready for your Grafton moment?',
  subtitle = 'Build your visit from the menu and send it to our team on WhatsApp in one tap.',
}: CtaBannerProps) {
  const { openDrawer } = useBooking();
  return (
    <section className="px-4 py-16 sm:px-6 lg:py-24">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-onyx px-6 py-12 text-center sm:px-12 lg:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-champagne/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-champagne/10 blur-3xl"
          />
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-champagne">
            Appointments
          </p>
          <h2 className="mx-auto mt-3 max-w-xl font-serif text-3xl font-medium text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/65">
            {subtitle}
          </p>
          <button
            onClick={openDrawer}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-champagne px-8 py-4 text-sm font-semibold text-onyx transition-all duration-200 hover:bg-white hover:shadow-xl active:scale-[0.98]"
          >
            <Sparkles className="h-4 w-4" />
            Book Appointment
          </button>
        </div>
      </Reveal>
    </section>
  );
}

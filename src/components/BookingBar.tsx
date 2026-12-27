import { ShoppingBag } from 'lucide-react';
import { formatAED } from '@/lib/booking';
import { useBooking } from '@/lib/BookingContext';

export function BookingBar() {
  const { selectedServices: services, drawerOpen, openDrawer } = useBooking();

  if (drawerOpen || services.length === 0) return null;

  const total = services.reduce((sum, s) => sum + s.price, 0);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4 sm:px-6">
      <button
        onClick={openDrawer}
        className="animate-slide-up mx-auto flex w-full max-w-md items-center justify-between gap-4 rounded-full border border-onyx/10 bg-onyx px-5 py-3.5 text-left shadow-[0_20px_50px_-15px_rgba(24,24,27,0.6)] transition-all duration-200 hover:bg-onyx/90 active:scale-[0.98]"
      >
        <span className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-champagne/20">
            <ShoppingBag className="h-4 w-4 text-champagne" />
          </span>
          <span>
            <span className="block text-sm font-bold text-white">
              {services.length} {services.length === 1 ? 'service' : 'services'} selected
            </span>
            <span className="block text-xs font-medium text-white/60">
              {formatAED(total)} total
            </span>
          </span>
        </span>
        <span className="shrink-0 rounded-full bg-champagne px-4 py-2 text-xs font-bold text-onyx">
          Proceed to Book
        </span>
      </button>
    </div>
  );
}

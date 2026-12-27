import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { SERVICES, type Service } from './salon';

interface BookingContextValue {
  selected: string[];
  selectedServices: Service[];
  drawerOpen: boolean;
  add: (s: Service) => void;
  remove: (id: string) => void;
  clear: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const add = useCallback((s: Service) => {
    setSelected((prev) =>
      prev.includes(s.id) ? prev.filter((id) => id !== s.id) : [...prev, s.id]
    );
  }, []);

  const remove = useCallback((id: string) => {
    setSelected((prev) => prev.filter((sid) => sid !== id));
  }, []);

  const clear = useCallback(() => setSelected([]), []);
  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const value = useMemo<BookingContextValue>(
    () => ({
      selected,
      selectedServices: SERVICES.filter((s) => selected.includes(s.id)),
      drawerOpen,
      add,
      remove,
      clear,
      openDrawer,
      closeDrawer,
    }),
    [selected, drawerOpen, add, remove, clear, openDrawer, closeDrawer]
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
}

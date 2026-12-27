import { useEffect, useRef, useState } from 'react';
import {
  CalendarDays,
  Check,
  ChevronDown,
  Clock,
  MessageCircle,
  Scissors,
  Trash2,
  X,
} from 'lucide-react';
import { STYLIST_OPTIONS, TIME_SLOTS } from '@/lib/salon';
import { supabase } from '@/lib/supabase';
import { useBooking } from '@/lib/BookingContext';
import {
  buildWhatsappMessage,
  buildWhatsappUrl,
  formatAED,
  getNextSevenDays,
  priceLabel,
} from '@/lib/booking';

export function BookingDrawer() {
  const { selectedServices: services, drawerOpen: open, closeDrawer: onClose, remove } = useBooking();
  const datePills = getNextSevenDays();
  const [dateIdx, setDateIdx] = useState(0);
  const [time, setTime] = useState<string | null>(null);
  const [stylist, setStylist] = useState(STYLIST_OPTIONS[0]);
  const [name, setName] = useState('');
  const [notes, setNotes] = useState('');
  const [stage, setStage] = useState<Stage>('details');
  const [submitState, setSubmitState] = useState<'idle' | 'saving' | 'saved' | 'error'>(
    'idle'
  );
  const panelRef = useRef<HTMLDivElement>(null);

  type Stage = 'details' | 'summary';

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      setStage('details');
      setSubmitState('idle');
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (open) panelRef.current?.scrollTo({ top: 0 });
  }, [stage, open]);

  if (!open) return null;

  const total = services.reduce((sum, s) => sum + s.price, 0);
  const canConfirm = services.length > 0 && !!time;

  const handleConfirm = async () => {
    if (!canConfirm || submitState === 'saving') return;
    setSubmitState('saving');
    const dateLabel = datePills[dateIdx].label;
    try {
      if (supabase) {
        const { error } = await supabase.from('booking_requests').insert({
          client_name: name.trim() || 'Guest',
          client_notes: notes.trim() || null,
          preferred_date: dateLabel,
          preferred_time: time!,
          stylist_preference: stylist,
          services_summary: services.map((s) => s.name).join(', '),
          total_aed: total,
        });
        if (error) throw error;
      }
      setSubmitState('saved');
      setStage('summary');
      window.open(
        buildWhatsappUrl(
          buildWhatsappMessage({
            name,
            date: dateLabel,
            time: time!,
            stylist,
            services,
            notes,
          })
        ),
        '_blank'
      );
    } catch (err) {
      console.error(err);
      setSubmitState('error');
    }
  };

  const whatsappHref = buildWhatsappUrl(
    buildWhatsappMessage({
      name,
      date: datePills[dateIdx].label,
      time: time ?? '',
      stylist,
      services,
      notes,
    })
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <button
        aria-label="Close booking"
        onClick={onClose}
        className="animate-overlay-in absolute inset-0 bg-onyx/50 backdrop-blur-sm"
      />

      <div
        ref={panelRef}
        className="animate-slide-up relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-alabaster shadow-2xl sm:rounded-3xl"
        role="dialog"
        aria-modal="true"
        aria-label="Book appointment"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stoneborder bg-white px-5 py-4">
          <div>
            <h2 className="font-serif text-xl font-semibold text-onyx">
              {stage === 'details' ? 'Appointment Concierge' : 'Confirm & Send'}
            </h2>
            <p className="text-xs text-warmgrey">
              {stage === 'details'
                ? 'Pick your date, time and stylist'
                : 'One tap sends everything to WhatsApp'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-stoneborder text-warmgrey transition-colors hover:border-champagne hover:text-champagne"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {stage === 'details' ? (
            <div className="space-y-6">
              {/* Services in booking */}
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-warmgrey">
                  Your Services ({services.length})
                </p>
                {services.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-stoneborder bg-white p-4 text-center">
                    <Scissors className="mx-auto h-5 w-5 text-champagne" />
                    <p className="mt-2 text-sm text-warmgrey">
                      No services yet. Add one from the menu below the fold, or book a free
                      consultation.
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-2">
                    {services.map((s) => (
                      <li
                        key={s.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-stoneborder bg-white px-4 py-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-onyx">{s.name}</p>
                          <p className="text-xs text-warmgrey">
                            {priceLabel(s)}
                            {s.duration ? ` • ${s.duration}` : ''}
                          </p>
                        </div>
                        <button
                          onClick={() => remove(s.id)}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-warmgrey transition-colors hover:bg-red-50 hover:text-red-500"
                          aria-label={`Remove ${s.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Date pills */}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-warmgrey">
                  <CalendarDays className="h-3.5 w-3.5 text-champagne" />
                  Preferred Date
                </p>
                <div className="lookbook-scroll -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                  {datePills.map((d, i) => {
                    const active = i === dateIdx;
                    return (
                      <button
                        key={d.iso}
                        onClick={() => setDateIdx(i)}
                        className={`flex w-[68px] shrink-0 flex-col items-center rounded-xl border py-2.5 transition-all duration-200 active:scale-95 ${
                          active
                            ? 'border-champagne bg-champagne text-white shadow-md'
                            : 'border-stoneborder bg-white text-onyx hover:border-champagne'
                        }`}
                      >
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-wide ${
                            active ? 'text-white/80' : 'text-warmgrey'
                          }`}
                        >
                          {d.weekday}
                        </span>
                        <span className="font-serif text-xl font-semibold leading-tight">
                          {d.dayNum}
                        </span>
                        <span
                          className={`text-[10px] ${active ? 'text-white/80' : 'text-warmgrey'}`}
                        >
                          {d.month}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time pills */}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-warmgrey">
                  <Clock className="h-3.5 w-3.5 text-champagne" />
                  Preferred Time
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {TIME_SLOTS.map((t) => {
                    const active = time === t;
                    return (
                      <button
                        key={t}
                        onClick={() => setTime(t)}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                          active
                            ? 'border-champagne bg-champagne text-white shadow-md'
                            : 'border-stoneborder bg-white text-onyx hover:border-champagne'
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Stylist dropdown */}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-warmgrey">
                  <Scissors className="h-3.5 w-3.5 text-champagne" />
                  Stylist Preference
                </p>
                <div className="relative">
                  <select
                    value={stylist}
                    onChange={(e) => setStylist(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-stoneborder bg-white px-4 py-3 text-sm font-medium text-onyx outline-none transition-colors focus:border-champagne"
                  >
                    {STYLIST_OPTIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-warmgrey" />
                </div>
              </div>

              {/* Name and notes */}
              <div className="space-y-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  maxLength={60}
                  className="w-full rounded-xl border border-stoneborder bg-white px-4 py-3 text-sm text-onyx outline-none transition-colors placeholder:text-warmgrey/70 focus:border-champagne"
                />
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Notes for your stylist (optional)"
                  rows={2}
                  maxLength={300}
                  className="w-full resize-none rounded-xl border border-stoneborder bg-white px-4 py-3 text-sm text-onyx outline-none transition-colors placeholder:text-warmgrey/70 focus:border-champagne"
                />
              </div>
            </div>
          ) : (
            /* Summary stage */
            <div className="space-y-4">
              <div className="rounded-2xl border border-stoneborder bg-white p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-champagne">
                  Appointment Summary
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-onyx">
                  {name.trim() || 'Guest'}
                </h3>
                <div className="mt-4 space-y-1.5 text-sm text-warmgrey">
                  <p>
                    <span className="font-semibold text-onyx">Date:</span>{' '}
                    {datePills[dateIdx].label}
                  </p>
                  <p>
                    <span className="font-semibold text-onyx">Time:</span> {time}
                  </p>
                  <p>
                    <span className="font-semibold text-onyx">Stylist:</span> {stylist}
                  </p>
                  {notes.trim() && (
                    <p>
                      <span className="font-semibold text-onyx">Notes:</span> {notes.trim()}
                    </p>
                  )}
                </div>
                <div className="mt-4 border-t border-stoneborder pt-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-warmgrey">
                    Services
                  </p>
                  <ul className="space-y-1.5">
                    {services.map((s) => (
                      <li key={s.id} className="flex justify-between gap-3 text-sm">
                        <span className="text-onyx">{s.name}</span>
                        <span className="shrink-0 font-semibold text-onyx">
                          {priceLabel(s)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex justify-between border-t border-stoneborder pt-3">
                    <span className="text-sm font-bold uppercase tracking-wide text-onyx">
                      Total
                    </span>
                    <span className="font-serif text-xl font-semibold text-champagne">
                      {formatAED(total)}
                    </span>
                  </div>
                </div>
              </div>

              {submitState === 'error' && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  We could not save your request, but WhatsApp still works. Please try again
                  or call the salon directly.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <div className="border-t border-stoneborder bg-white px-5 py-4">
          {stage === 'details' ? (
            <button
              onClick={() => canConfirm && setStage('summary')}
              disabled={!canConfirm}
              className={`w-full rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 ${
                canConfirm
                  ? 'bg-onyx text-white hover:bg-champagne hover:shadow-lg active:scale-[0.98]'
                  : 'cursor-not-allowed bg-onyx/20 text-white'
              }`}
            >
              {services.length === 0
                ? 'Add a service to continue'
                : !time
                  ? 'Pick a time to continue'
                  : `Proceed to Book • ${formatAED(total)}`}
            </button>
          ) : (
            <div className="space-y-2">
              <button
                onClick={handleConfirm}
                disabled={submitState === 'saving'}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:brightness-105 hover:shadow-lg active:scale-[0.98] disabled:opacity-70"
              >
                {submitState === 'saved' ? (
                  <>
                    <Check className="h-4 w-4" />
                    Sent! Opening WhatsApp
                  </>
                ) : submitState === 'saving' ? (
                  'Preparing...'
                ) : (
                  <>
                    <MessageCircle className="h-4 w-4" />
                    Confirm & Send to WhatsApp
                  </>
                )}
              </button>
              {submitState === 'saved' && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-onyx/15 px-6 py-3 text-xs font-semibold text-onyx transition-colors hover:border-champagne hover:text-champagne"
                >
                  WhatsApp did not open? Tap here
                </a>
              )}
              <button
                onClick={() => setStage('details')}
                className="w-full text-center text-xs font-medium text-warmgrey transition-colors hover:text-champagne"
              >
                Edit booking details
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

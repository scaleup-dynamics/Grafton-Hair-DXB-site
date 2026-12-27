import { useState } from 'react';
import {
  Check,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { IMAGES, SALON } from '@/lib/salon';
import { buildWhatsappUrl } from '@/lib/booking';

const HOURS = [
  { day: 'Monday to Thursday', time: '11:00 AM to 9:00 PM' },
  { day: 'Friday', time: '11:00 AM to 9:00 PM' },
  { day: 'Saturday', time: '10:00 AM to 9:00 PM' },
  { day: 'Sunday', time: '11:00 AM to 8:00 PM' },
];

export default function Contact() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [opened, setOpened] = useState(false);

  const handleSend = () => {
    window.open(
      buildWhatsappUrl(
        `Hello Grafton Hair DXB!${name.trim() ? ` I am ${name.trim()}.` : ''}${
          message.trim() ? `\n\n${message.trim()}` : ''
        }`
      ),
      '_blank'
    );
    setOpened(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to the salon"
        subtitle="Call, message on WhatsApp, or drop by Madina Tower. Our front of team replies within minutes during opening hours."
        image={IMAGES.heroSalon}
      />

      <section className="px-4 pt-12 sm:px-6 lg:pt-16">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-5">
          {/* Contact methods */}
          <div className="space-y-4 lg:col-span-3">
            <Reveal>
              <div className="grid gap-4 sm:grid-cols-2">
                <a
                  href={`tel:${SALON.phoneWhatsapp}`}
                  className="group rounded-2xl border border-stoneborder bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-champagne/60 hover:shadow-[0_16px_40px_-24px_rgba(24,24,27,0.4)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-champagnelight">
                    <Phone className="h-5 w-5 text-champagne" />
                  </span>
                  <h2 className="mt-4 font-serif text-xl font-semibold text-onyx">Call Us</h2>
                  <p className="mt-1 text-sm text-warmgrey">{SALON.phoneDisplay}</p>
                </a>
                <a
                  href={SALON.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl border border-stoneborder bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-champagne/60 hover:shadow-[0_16px_40px_-24px_rgba(24,24,27,0.4)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-champagnelight">
                    <Instagram className="h-5 w-5 text-champagne" />
                  </span>
                  <h2 className="mt-4 font-serif text-xl font-semibold text-onyx">
                    Instagram
                  </h2>
                  <p className="mt-1 text-sm text-warmgrey">{SALON.handle}</p>
                </a>
              </div>
            </Reveal>

            {/* Quick WhatsApp message */}
            <Reveal delay={100}>
              <div className="rounded-2xl border border-stoneborder bg-white p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-medium text-onyx">
                  Send a quick WhatsApp
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-warmgrey">
                  Skip the forms. Write your message and it opens in WhatsApp, ready to send
                  to the salon.
                </p>
                <div className="mt-5 space-y-3">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    maxLength={60}
                    className="w-full rounded-xl border border-stoneborder bg-alabaster px-4 py-3 text-sm text-onyx outline-none transition-colors placeholder:text-warmgrey/70 focus:border-champagne"
                  />
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi Grafton, I would love to ask about..."
                    rows={4}
                    maxLength={500}
                    className="w-full resize-none rounded-xl border border-stoneborder bg-alabaster px-4 py-3 text-sm text-onyx outline-none transition-colors placeholder:text-warmgrey/70 focus:border-champagne"
                  />
                  <button
                    onClick={handleSend}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:brightness-105 hover:shadow-lg active:scale-[0.98]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Open in WhatsApp
                  </button>
                  {opened && (
                    <p className="flex items-center justify-center gap-1.5 text-xs font-medium text-champagne">
                      <Check className="h-3.5 w-3.5" />
                      WhatsApp opened in a new tab
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Location and hours */}
          <div className="space-y-4 lg:col-span-2">
            <Reveal direction="right">
              <div className="overflow-hidden rounded-2xl border border-stoneborder bg-white">
                <div className="relative h-40">
                  <img
                    src={IMAGES.salonSecond}
                    alt="Grafton Hair DXB at Madina Tower"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-onyx/60 to-transparent" />
                  <p className="absolute bottom-3 left-4 flex items-center gap-2 text-sm font-semibold text-white">
                    <MapPin className="h-4 w-4 text-champagne" />
                    Madina Tower, Cluster O
                  </p>
                </div>
                <div className="p-6">
                  <p className="text-sm leading-relaxed text-warmgrey">
                    Madina Tower, Cluster O
                    <br />
                    Jumeirah Lakes Towers, Dubai
                  </p>
                  <a
                    href={SALON.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 flex items-center justify-center gap-2 rounded-full bg-onyx px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-champagne hover:text-onyx active:scale-[0.98]"
                  >
                    <Navigation className="h-4 w-4" />
                    Get Directions
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={120}>
              <div className="rounded-2xl border border-stoneborder bg-white p-6">
                <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-onyx">
                  <Clock className="h-4 w-4 text-champagne" />
                  Opening Hours
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {HOURS.map((h) => (
                    <li
                      key={h.day}
                      className="flex items-center justify-between border-b border-stoneborder/60 pb-2.5 text-sm last:border-0 last:pb-0"
                    >
                      <span className="text-warmgrey">{h.day}</span>
                      <span className="font-semibold text-onyx">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

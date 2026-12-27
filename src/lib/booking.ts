import {
  SALON,
  type Service,
} from './salon';

export const formatAED = (n: number): string => `AED ${n.toLocaleString()}`;

export const priceLabel = (s: Service): string =>
  s.price === 0 ? 'Free' : formatAED(s.price);

export interface DatePill {
  iso: string;
  weekday: string;
  dayNum: string;
  month: string;
  label: string;
}

export function getNextSevenDays(): DatePill[] {
  const out: DatePill[] = [];
  const now = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    out.push({
      iso: d.toISOString().slice(0, 10),
      weekday: i === 0 ? 'Today' : d.toLocaleDateString('en-AE', { weekday: 'short' }),
      dayNum: d.toLocaleDateString('en-AE', { day: 'numeric' }),
      month: d.toLocaleDateString('en-AE', { month: 'short' }),
      label: d.toLocaleDateString('en-AE', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }),
    });
  }
  return out;
}

export function buildWhatsappMessage(opts: {
  name: string;
  date: string;
  time: string;
  stylist: string;
  services: Service[];
  notes?: string;
}): string {
  const { name, date, time, stylist, services, notes } = opts;
  const total = services.reduce((sum, s) => sum + s.price, 0);

  const lines: string[] = [];
  lines.push('Hello Grafton Hair DXB!');
  lines.push('');
  lines.push('I would like to book an appointment:');
  lines.push('');
  lines.push('SERVICES');
  services.forEach((s, i) => {
    const price = s.price === 0 ? 'Free' : formatAED(s.price);
    const dur = s.duration ? ` (${s.duration})` : '';
    lines.push(`${i + 1}. ${s.name} ${price}${dur}`);
  });
  lines.push('');
  lines.push(`Total: ${formatAED(total)}`);
  lines.push('');
  lines.push('PREFERRED APPOINTMENT');
  lines.push(`Date: ${date}`);
  lines.push(`Time: ${time}`);
  lines.push(`Stylist: ${stylist}`);
  if (name.trim()) {
    lines.push(`Name: ${name.trim()}`);
  }
  if (notes && notes.trim()) {
    lines.push(`Notes: ${notes.trim()}`);
  }
  lines.push('');
  lines.push('Sent from the Grafton Hair DXB app.');

  return lines.join('\n');
}

export function buildWhatsappUrl(message: string): string {
  return `${SALON.whatsappBase}?phone=${SALON.phoneWhatsapp}&text=${encodeURIComponent(message)}`;
}

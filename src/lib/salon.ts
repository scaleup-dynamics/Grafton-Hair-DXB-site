export const SALON = {
  name: 'Grafton Hair DXB',
  handle: '@graftonhairdxb',
  address: 'Madina Tower, Cluster O, JLT, Dubai',
  shortAddress: 'Cluster O, JLT, Dubai',
  phoneDisplay: '+971 58 511 4374',
  phoneWhatsapp: '971585114374',
  whatsappBase: 'https://api.whatsapp.com/send',
  instagram: 'https://www.instagram.com/graftonhairdxb',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Madina+Tower+Cluster+O+JLT+Dubai',
};

export const TIME_SLOTS = ['11:00 AM', '2:00 PM', '5:00 PM', '7:30 PM'];

export const STYLIST_OPTIONS = [
  'Any Senior Stylist',
  'Colour Specialist',
  'Nail Artist',
];

export type ServiceCategory =
  | 'hair'
  | 'nails'
  | 'beauty'
  | 'boutique';

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  price: number;
  duration?: string;
  badge?: string;
  note?: string;
}

export const SERVICE_CATEGORIES: {
  id: ServiceCategory | 'all';
  label: string;
}[] = [
  { id: 'all', label: 'All Services' },
  { id: 'hair', label: 'Hair & Colour' },
  { id: 'nails', label: 'Gel Mani & Pedi' },
  { id: 'beauty', label: 'Beauty & Cosmetic' },
  { id: 'boutique', label: 'Grafton Boutique' },
];

export const SERVICES: Service[] = [
  {
    id: 'balayage',
    name: 'Signature Balayage + Cut & Blow Dry',
    category: 'hair',
    price: 650,
    duration: '3 hrs',
    badge: 'Most Requested',
  },
  {
    id: 'highlights',
    name: 'Full Highlights + Toner & Styling',
    category: 'hair',
    price: 580,
    duration: '2.5 hrs',
  },
  {
    id: 'keratin',
    name: 'Luxury Keratin & Smoothing Treatment',
    category: 'hair',
    price: 750,
    duration: '2.5 hrs',
  },
  {
    id: 'blowdry',
    name: 'Hollywood Blow Dry & Waves',
    category: 'hair',
    price: 180,
    duration: '60 mins',
  },
  {
    id: 'consultation',
    name: 'Complimentary Colour Consultation',
    category: 'hair',
    price: 0,
    duration: '20 mins',
    note: 'Free',
  },
  {
    id: 'russian-gel-mani',
    name: 'Russian Gel Manicure',
    category: 'nails',
    price: 160,
    duration: '60 mins',
  },
  {
    id: 'spa-gel-pedi',
    name: 'Luxury Spa Gel Pedicure',
    category: 'nails',
    price: 190,
    duration: '60 mins',
  },
  {
    id: 'mani-pedi-combo',
    name: 'Combo Gel Mani + Pedi',
    category: 'nails',
    price: 310,
    duration: '110 mins',
  },
  {
    id: 'soft-glam',
    name: 'Soft Glam Event Makeup',
    category: 'beauty',
    price: 350,
    duration: '60 mins',
  },
  {
    id: 'brow-lamination',
    name: 'Brow Lamination & Tint',
    category: 'beauty',
    price: 220,
    duration: '45 mins',
  },
  {
    id: 'velvet-mist',
    name: 'Grafton Velvet Hair & Body Mist',
    category: 'boutique',
    price: 195,
    note: 'Salon exclusive',
  },
  {
    id: 'mod-signature',
    name: 'MoD Signature Salon Edition',
    category: 'boutique',
    price: 240,
    note: 'Salon exclusive',
  },
];

/* License-free photography (Pexels), self-hosted as WebP for fast loading */
export const IMAGES = {
  heroSalon: '/images/hero-salon.webp',
  salonSecond: '/images/salon-second.webp',
  salonDetail: '/images/salon-detail.webp',
  balayageBrunette: '/images/balayage-brunette.webp',
  blondeBlowout: '/images/blonde-blowout.webp',
  colourInAction: '/images/colour-in-action.webp',
  wavesStyling: '/images/waves-styling.webp',
  brunetteWaves: '/images/brunette-waves.webp',
  gelManicure: '/images/gel-manicure.webp',
  nailArt: '/images/nail-art.webp',
  pedicure: '/images/pedicure.webp',
  fragranceOne: '/images/fragrance-one.webp',
  fragranceTwo: '/images/fragrance-two.webp',
  fragranceThree: '/images/fragrance-three.webp',
};

export interface LookbookItem {
  src: string;
  label: string;
  tag: string;
}

export interface Stylist {
  name: string;
  role: string;
  specialities: string[];
  image: string;
  experience: string;
}

export const TEAM: Stylist[] = [
  {
    name: 'Grafton Colour Team',
    role: 'Senior Colour Specialists',
    specialities: ['Dimensional Balayage', 'Lived-in Blondes', 'Colour Correction'],
    image: '/images/team-colour.webp',
    experience: '10+ years',
  },
  {
    name: 'The Styling Studio',
    role: 'Senior Stylists & Finishers',
    specialities: ['Precision Cuts', 'Hollywood Blowouts', 'Event Styling'],
    image: '/images/team-styling.webp',
    experience: '8+ years',
  },
  {
    name: 'Nail Atelier',
    role: 'Russian Gel Artists',
    specialities: ['Russian Manicure', 'Nail Art', 'Spa Pedicures'],
    image: '/images/team-nails.webp',
    experience: '6+ years',
  },
  {
    name: 'Beauty Room',
    role: 'Makeup & Brow Artists',
    specialities: ['Soft Glam', 'Brow Lamination', 'Event Makeup'],
    image: '/images/team-beauty.webp',
    experience: '7+ years',
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  detail: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'The best balayage I have had in Dubai. They understood exactly what I wanted and my colour grew out beautifully for months.',
    name: 'Sara A.',
    detail: 'Signature Balayage',
  },
  {
    quote:
      'Russian manicure at another level. Weeks later my gel is still flawless. The salon itself feels like a private retreat in JLT.',
    name: 'Lina K.',
    detail: 'Russian Gel Manicure',
  },
  {
    quote:
      'Booked soft glam for an event and walked out feeling like the best version of myself. Warm team, immaculate studio, zero rush.',
    name: 'Mona R.',
    detail: 'Soft Glam Event Makeup',
  },
];

export interface BoutiqueProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export const BOUTIQUE_PRODUCTS: BoutiqueProduct[] = [
  {
    id: 'velvet-mist',
    name: 'Grafton Velvet Hair & Body Mist',
    description:
      'The scent of the salon, bottled. A soft veil of velvet woods and warm florals for hair and skin, made for Grafton in Dubai.',
    price: 195,
    image: IMAGES.fragranceOne,
  },
  {
    id: 'mod-signature',
    name: 'MoD Signature Salon Edition',
    description:
      'Our signature salon edition, layered with amber and silk musk. The finishing touch every Grafton client asks about.',
    price: 240,
    image: IMAGES.fragranceTwo,
  },
  {
    id: 'gift-set',
    name: 'The Grafton Discovery Duo',
    description:
      'Both house scents in a gold-ribboned gift box. The easiest way to take a little of the salon home, or to give it.',
    price: 395,
    image: IMAGES.fragranceThree,
  },
];

export const LOOKBOOK: LookbookItem[] = [
  { src: IMAGES.balayageBrunette, label: 'Dimensional Brunette', tag: 'Balayage' },
  { src: IMAGES.blondeBlowout, label: 'Creamy Blonde', tag: 'Colour' },
  { src: IMAGES.wavesStyling, label: 'Hollywood Waves', tag: 'Styling' },
  { src: IMAGES.brunetteWaves, label: 'Glossed Copper', tag: 'Colour' },
  { src: IMAGES.gelManicure, label: 'Russian Gel Mani', tag: 'Nails' },
  { src: IMAGES.nailArt, label: 'Nail Artistry', tag: 'Nails' },
  { src: IMAGES.colourInAction, label: 'JLT Pop-Up Night', tag: 'Events' },
  { src: IMAGES.fragranceTwo, label: 'Grafton Velvet Mist', tag: 'Boutique' },
];

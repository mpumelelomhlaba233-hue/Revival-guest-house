export type RoomCategory = 'all' | 'couples' | 'family';

export interface RoomType {
  id: string;
  name: string;
  category: Exclude<RoomCategory, 'all'>;
  rateFrom: number;
  maxGuests: number;
  bedConfig: string;
  bathInfo: string;
  sizeNote: string;
  image?: string;
  summary: string;
  highlights: string[];
  amenities: string[];
  featured: boolean;
}

export interface Landmark {
  name: string;
  distance: string;
  detail: string;
}

export interface GuestReview {
  quote: string;
  author: string;
  stayContext: string;
  platform: string;
  score: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_revival_courtyard_1798454212425.jpg',
  deluxeKing: '/src/assets/images/room_deluxe_king_1798454212977.jpg',
  deluxeDouble: '/src/assets/images/room_deluxe_double_1798454212995.jpg',
  familySuite: '/src/assets/images/room_family_suite_1798454213908.jpg',
  dining: '/src/assets/images/dining_african_cuisine_1798454213856.jpg',
  poolTwilight: '/src/assets/images/pool_jacuzzi_braai_1798454214623.jpg',
} as const;

export const PROPERTY_INFO = {
  name: 'Revival Guest House',
  addressLine1: '2 Kowie Street',
  addressLine2: 'Corner of N12 & Kowie Street',
  town: 'Stilfontein, 2551',
  region: 'City of Matlosana, Klerksdorp Area',
  province: 'North West Province, South Africa',
  fullAddress: '2 Kowie Street, Cnr N12 & Kowie Street, Stilfontein, 2551, South Africa',
  phoneLandline: '+27 18 484 1061',
  phoneLandlineHref: 'tel:+27184841061',
  phoneMobile: '+27 72 032 5434',
  phoneMobileHref: 'tel:+27720325434',
  email: 'revivalguesthouse@gmail.com',
  checkIn: '14:00 – 23:00',
  checkOut: '07:30 – 10:00',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=2+Kowie+Street+Stilfontein+2551+South+Africa',
} as const;

export const ROOMS: RoomType[] = [
  {
    id: 'deluxe-king',
    name: 'Deluxe King Room',
    category: 'couples',
    rateFrom: 560,
    maxGuests: 2,
    bedConfig: '1 King Bed',
    bathInfo: 'Private En-Suite Bathroom',
    sizeNote: 'Garden aspect',
    image: IMAGES.deluxeKing,
    summary:
      'A quiet, generously proportioned room centered on a king-size bed, natural oak finishes, and morning light looking out toward the garden.',
    highlights: ['King bed', 'En-suite bath', 'Air conditioning', 'Work desk'],
    amenities: [
      'Air conditioning & climate control',
      'Private en-suite bathroom',
      'Flat-screen TV with satellite channels (DSTV)',
      'Complimentary Wi-Fi',
      'Work desk & seating corner',
      'Mini-fridge & microwave',
      'Electric kettle with tea & coffee tray',
      'Daily housekeeping',
    ],
    featured: true,
  },
  {
    id: 'deluxe-double',
    name: 'Deluxe Double Room',
    category: 'couples',
    rateFrom: 490,
    maxGuests: 3,
    bedConfig: '1 Double Bed',
    bathInfo: 'Private En-Suite Bathroom',
    sizeNote: 'Pool or garden view',
    image: IMAGES.deluxeDouble,
    summary:
      'Bright sliding doors open straight onto the greenery, pairing relaxed garden calm with pool access and convenient in-room refreshments.',
    highlights: ['Sleeps 2–3', 'Garden patio', 'Mini-fridge', 'Free Wi-Fi'],
    amenities: [
      'Air conditioning',
      'Private en-suite bathroom (bath or shower)',
      'Pool or garden view aspect',
      'Flat-screen TV',
      'Complimentary Wi-Fi',
      'Refrigerator & tea/coffee maker',
      'Work desk',
      'Secure on-site parking outside',
    ],
    featured: true,
  },
  {
    id: 'family-room',
    name: 'Family Room',
    category: 'family',
    rateFrom: 650,
    maxGuests: 4,
    bedConfig: 'Queen + Twin Beds',
    bathInfo: 'Private En-Suite Bathroom',
    sizeNote: 'Spacious family layout',
    image: IMAGES.familySuite,
    summary:
      'Designed for families, wedding guests, and travelling crews who need room to unwind together with easy access to the lawn and pool.',
    highlights: ['Up to 4 guests', 'Private bath', 'Microwave', 'Pool access'],
    amenities: [
      'Air conditioning',
      'Private en-suite bathroom',
      'Flexible queen and twin bed arrangement',
      'Free Wi-Fi throughout',
      'Flat-screen TV',
      'Mini-fridge, microwave & electric kettle',
      'Writing / dining desk',
      'Steps from swimming pool & picnic garden',
    ],
    featured: true,
  },
  {
    id: 'standard-double',
    name: 'Standard Double Room',
    category: 'couples',
    rateFrom: 350,
    maxGuests: 2,
    bedConfig: '1 Double Bed',
    bathInfo: 'Shared or En-Suite Options',
    sizeNote: 'Practical value stay',
    summary:
      'A spotless, straightforward overnight room for business travellers, N12 stopovers, and weekend visitors looking for genuine value.',
    highlights: ['Best value', 'A/C & TV', 'Work desk', 'Free parking'],
    amenities: [
      'Air conditioning',
      'Flat-screen TV',
      'Complimentary Wi-Fi',
      'Work desk',
      'Electric kettle & tea/coffee tray',
      'Access to pool, garden & braai area',
      'Shared or private bathroom options (confirm at booking)',
      'Daily housekeeping & full-day security',
    ],
    featured: false,
  },
];

export const DINING_HIGHLIGHTS = [
  {
    title: 'Breakfast Buffet',
    time: 'Mornings',
    detail:
      'Fresh morning spread available to start your workday or road trip through the North West on the right foot.',
  },
  {
    title: 'African Kitchen — Lunch & Dinner',
    time: 'Afternoon & Evening',
    detail:
      'On-site restaurant serving hearty local and African dishes prepared fresh for both resident guests and visitors.',
  },
  {
    title: 'Outdoor Braai & Live Music',
    time: 'Select Weekends',
    detail:
      'Gather around the built-in outdoor fireplace and barbecue terrace, complemented by relaxed weekend music ambience.',
  },
];

export const GROUNDS_AMENITIES = [
  {
    name: 'Outdoor Swimming Pool',
    description: 'Sunlit courtyard pool with loungers for cooling off during warm Highveld afternoons.',
  },
  {
    name: 'Hot Tub & Jacuzzi',
    description: 'Soak and unwind at dusk in our raised warm-water Jacuzzi lounge.',
  },
  {
    name: 'Gardens & Picnic Lawn',
    description: 'Manicured greenery, shaded seating, and open space for families and quiet reading.',
  },
  {
    name: 'Braai & Outdoor Fireplace',
    description: 'Dedicated barbecue facilities and stone fire pit for relaxed evening gatherings.',
  },
  {
    name: '24-Hour Security & Parking',
    description: 'Free private on-site parking with full-day perimeter security right off the N12.',
  },
  {
    name: 'Optional Shuttle Service',
    description: 'Local transfers around Stilfontein and Klerksdorp can be arranged by prior request (surcharge applies).',
  },
];

export const EVENT_OFFERINGS = [
  {
    index: '01',
    title: 'Conferences & Business Meetings',
    capacity: 'Intimate to mid-size groups',
    detail:
      'Quiet indoor meeting setup paired with reliable Wi-Fi, tea breaks, freshly plated lunches, and overnight room blocks for visiting teams.',
  },
  {
    index: '02',
    title: 'Weddings & Banquets',
    capacity: 'Custom lawn & hall layouts',
    detail:
      'Host ceremonies, receptions, and post-event guest stays in one location with catering from our kitchen and secure parking for attendees.',
  },
  {
    index: '03',
    title: 'Private Celebrations & Braais',
    capacity: 'Family & community events',
    detail:
      'From birthdays and anniversaries to family reunions, pair our pool terrace and outdoor braai fireplace with tailored menus.',
  },
];

export const LANDMARKS: Landmark[] = [
  { name: 'N12 Highway Access', distance: '0.2 km', detail: 'Direct turn-off at Kowie Street' },
  { name: 'Central Stilfontein', distance: '2.0 km', detail: 'Shops, clinics & local services' },
  { name: 'Matlosana Mall', distance: '5.0 km', detail: 'Regional retail & dining along the N12' },
  { name: 'Central Klerksdorp', distance: '9.5 km', detail: 'CBD, hospitals & business district' },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    quote:
      'The staff were genuinely welcoming from arrival to check-out. Rooms were clean, air-conditioned, and very good value for a stopover right off the N12.',
    author: 'Thabo M.',
    stayContext: 'Weekend stay · Double Room',
    platform: 'Booking.com',
    score: '8.3 / 10',
  },
  {
    quote:
      'We booked family accommodation for a gathering in Klerksdorp. Having the pool, outdoor braai area, and restaurant on site made hosting everyone effortless.',
    author: 'Nomsa K.',
    stayContext: 'Family visit · Family Room',
    platform: 'Agoda',
    score: '8.0 / 10',
  },
  {
    quote:
      'Easy drive to Matlosana Mall and Klerksdorp CBD, with secure parking inside the gate. Quiet, comfortable bed and a hearty breakfast before heading out.',
    author: 'Pieter v.d. M.',
    stayContext: 'Business trip · Deluxe King',
    platform: 'Google Hotels',
    score: '4.0 / 5',
  },
];

export const PLATFORM_SCORES = [
  { platform: 'Booking.com & Agoda', score: '7.8 – 8.3 / 10', label: 'Consistent guest satisfaction' },
  { platform: 'Google Hotels & Skyscanner', score: '3.8 – 3.9 / 5', label: 'Praised for value & hospitality' },
];

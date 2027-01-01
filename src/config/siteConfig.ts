/**
 * SINGLE SOURCE OF TRUTH — TRAVEL WITH VISHAL
 *
 * Update contact details, WhatsApp number, fares, vehicles, FAQs,
 * and verified testimonials right here without editing UI components.
 */

export type VehicleCategory = 'sedan' | 'mpv' | 'van';

export interface Vehicle {
  id: string;
  name: string;
  shortName: string;
  category: VehicleCategory;
  categoryLabel: string;
  seating: number;
  seatingLabel: string;
  ac: boolean;
  ratePerKm: number;
  image: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  thumbPosition?: string;
  posterBg?: string;
  alt: string;
  tagline: string;
  bestFor: string[];
  luggageHint: string;
  airportFareGroup: 'sedan' | 'ertiga' | 'crysta' | null;
  featured?: boolean;
}

export interface FixedFareRoute {
  id: string;
  title: string;
  subtitle: string;
  origin: string;
  destination: string;
  tripLabel: string;
  codeFrom: string;
  codeTo: string;
  badge: string;
  fares: {
    vehicleLabel: string;
    vehicleIds: string[];
    price: number;
  }[];
  notes: string[];
}

export interface LocalDutyPackage {
  id: string;
  title: string;
  duration: string;
  distance: string;
  fares: {
    vehicleLabel: string;
    vehicleIds: string[];
    price: number;
  }[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon:
    | 'building'
    | 'compass'
    | 'arrowRight'
    | 'repeat'
    | 'plane'
    | 'users'
    | 'briefcase'
    | 'sparkles'
    | 'bus';
  highlight?: boolean;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: 'wind' | 'shield' | 'receipt' | 'clock' | 'message' | 'heart';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  route: string;
  quote: string;
  rating?: number;
  vehicleUsed?: string;
}

export interface FactualStat {
  id: string;
  prefix?: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export const SITE_CONFIG = {
  brandName: 'Travel with Vishal',
  brandShort: 'TWV',
  heroHeading: 'Your Journey. Our Priority.',
  heroDescription:
    'Experience comfortable, reliable and affordable journeys with Travel with Vishal.',
  /**
   * Client's WhatsApp number in international format (digits only).
   */
  whatsappNumber: '919924290217',
  whatsappDisplay: '+91 99242 90217',
  phoneDisplay: '+91 90166 01504',
  callNumbers: ['+91 90166 01504'],
  emailDisplay: 'travelwithvishal62@gmail.com',
  officeLocationDisplay: 'Silvassa & Vapi Service Region (Address to be updated)',
  serviceCorridors: ['Silvassa', 'Vapi', 'Mumbai Airport', 'Surat Airport'],
  availabilityNote: 'Advance & scheduled bookings via WhatsApp',
  socialLinks: {
    instagram: 'https://www.instagram.com/travelwithvishal62?jplx=MXFlM3Jlc2xkMDBjMw==',
    facebook: '',
  },
} as const;

export const isWhatsAppConfigured = (): boolean => {
  return /^\d{10,15}$/.test(SITE_CONFIG.whatsappNumber.replace(/\D/g, '')) &&
    !SITE_CONFIG.whatsappNumber.toUpperCase().includes('X');
};

export const FLEET_VEHICLES: Vehicle[] = [
  {
    id: 'swift-dzire',
    name: 'Swift Dzire',
    shortName: 'Dzire',
    category: 'sedan',
    categoryLabel: 'Compact Sedan',
    seating: 4,
    seatingLabel: '4 Seater AC',
    ac: true,
    ratePerKm: 11,
    image: '/images/swift-dzire.jpg',
    imageFit: 'cover',
    imagePosition: '50% 62%',
    thumbPosition: '50% 62%',
    alt: 'White Maruti Suzuki Swift Dzire 4 seater AC cab service in Vapi and Silvassa for airport transfers',
    tagline: 'Efficient, smooth, and ideal for solo flyers, couples, and quick city or airport transfers.',
    bestFor: ['Airport Transfers', 'City Rides', 'Business Travel'],
    luggageHint: 'Compact trunk space',
    airportFareGroup: 'sedan',
  },
  {
    id: 'hyundai-aura',
    name: 'Hyundai Aura',
    shortName: 'Aura',
    category: 'sedan',
    categoryLabel: 'Executive Sedan',
    seating: 4,
    seatingLabel: '4 Seater AC',
    ac: true,
    ratePerKm: 12,
    image: '/images/hyundai-aura.jpg?v=3',
    imageFit: 'cover',
    imagePosition: '50% 56%',
    thumbPosition: '50% 56%',
    alt: 'White Hyundai Aura 4 seater AC taxi service in Vapi and Silvassa for Mumbai and Surat Airport drops',
    tagline: 'Refined cabin comfort with crisp styling for relaxed highway runs and airport pickups.',
    bestFor: ['Airport Drops', 'Outstation Trips', 'Corporate Rides'],
    luggageHint: 'Standard sedan boot',
    airportFareGroup: 'sedan',
  },
  {
    id: 'maruti-ertiga',
    name: 'Ertiga',
    shortName: 'Ertiga',
    category: 'mpv',
    categoryLabel: 'Family MPV',
    seating: 6,
    seatingLabel: '6 Seater AC',
    ac: true,
    ratePerKm: 13,
    image: '/images/maruti-ertiga.jpg?v=3',
    imageFit: 'cover',
    imagePosition: '50% 56%',
    thumbPosition: '50% 56%',
    alt: 'White Ertiga 6 seater AC family cab in Vapi and Silvassa for airport pickup and outstation trips',
    tagline: 'Spacious three-row seating engineered for effortless family vacations and airport luggage.',
    bestFor: ['Family Trips', 'Airport Group Transfers', 'Weekend Getaways'],
    luggageHint: 'Flexible rear-fold space',
    airportFareGroup: 'ertiga',
    featured: true,
  },
  {
    id: 'innova-crysta',
    name: 'Innova Crysta',
    shortName: 'Innova Crysta',
    category: 'mpv',
    categoryLabel: 'Luxury MPV',
    seating: 6,
    seatingLabel: '6 Seater AC',
    ac: true,
    ratePerKm: 20,
    image: '/images/innova-crysta.jpg',
    imageFit: 'cover',
    imagePosition: '50% 55%',
    thumbPosition: '50% 55%',
    alt: 'White Innova Crysta 6 seater AC cab in Vapi and Silvassa for executive airport and outstation rides',
    tagline: 'Signature long-distance highway poise with generous legroom for executive and family travel.',
    bestFor: ['Executive Travel', 'VIP Airport Transfers', 'Long Outstation'],
    luggageHint: 'Generous MPV luggage bay',
    airportFareGroup: 'crysta',
    featured: true,
  },
  {
    id: 'force-urbania',
    name: 'Urbania',
    shortName: 'Urbania',
    category: 'van',
    categoryLabel: 'Executive Van',
    seating: 17,
    seatingLabel: '17 Seater AC',
    ac: true,
    ratePerKm: 35,
    image: '/images/force-urbania.jpg',
    imageFit: 'cover',
    imagePosition: '50% 55%',
    thumbPosition: '50% 55%',
    alt: 'White Force Urbania 17 seater AC luxury van for group and corporate travel from Vapi and Silvassa',
    tagline: 'Next-generation panoramic touring van blending modern aerodynamics with refined group luxury.',
    bestFor: ['Luxury Group Travel', 'Destination Events', 'Executive Delegations'],
    luggageHint: 'Spacious rear cargo area',
    airportFareGroup: null,
    featured: true,
  },
  {
    id: 'force-traveller',
    name: 'Tempo Traveller',
    shortName: 'Tempo Traveller',
    category: 'van',
    categoryLabel: 'Group Coach',
    seating: 17,
    seatingLabel: '17 Seater AC',
    ac: true,
    ratePerKm: 30,
    image: '/images/force-traveller.jpg',
    imageFit: 'cover',
    imagePosition: '50% 58%',
    thumbPosition: '50% 58%',
    alt: 'White 17 seater AC Tempo Traveller for family tours, weddings, and group trips from Vapi and Silvassa',
    tagline: 'Built to keep entire wedding parties, teams, and extended families travelling together in AC comfort.',
    bestFor: ['Group Tours', 'Weddings & Events', 'Corporate Outings'],
    luggageHint: 'Dedicated group luggage space',
    airportFareGroup: null,
  },
];

export const AIRPORT_FARE_ROUTES: FixedFareRoute[] = [
  {
    id: 'mumbai-airport',
    title: 'Mumbai Airport – Silvassa / Vapi',
    subtitle: 'Same Fixed Rate Both Ways (Pickup & Drop)',
    origin: 'Silvassa / Vapi',
    destination: 'Mumbai Airport',
    tripLabel: 'Same fixed fare both ways',
    codeFrom: 'Silvassa / Vapi',
    codeTo: 'Mumbai Airport',
    badge: 'Same Rate Both Ways',
    fares: [
      {
        vehicleLabel: 'Swift Dzire / Hyundai Aura',
        vehicleIds: ['swift-dzire', 'hyundai-aura'],
        price: 2500,
      },
      {
        vehicleLabel: 'Ertiga',
        vehicleIds: ['maruti-ertiga'],
        price: 3500,
      },
      {
        vehicleLabel: 'Innova Crysta',
        vehicleIds: ['innova-crysta'],
        price: 6500,
      },
    ],
    notes: [
      'Airport drop fares include toll and driver charges.',
      'Airport pickup parking charges are extra.',
    ],
  },
  {
    id: 'surat-airport',
    title: 'Surat Airport – Silvassa / Vapi',
    subtitle: 'Same Fixed Rate Both Ways (Pickup & Drop)',
    origin: 'Silvassa / Vapi',
    destination: 'Surat Airport',
    tripLabel: 'Same fixed fare both ways',
    codeFrom: 'Silvassa / Vapi',
    codeTo: 'Surat Airport',
    badge: 'Same Rate Both Ways',
    fares: [
      {
        vehicleLabel: 'Swift Dzire / Hyundai Aura',
        vehicleIds: ['swift-dzire', 'hyundai-aura'],
        price: 2500,
      },
      {
        vehicleLabel: 'Ertiga',
        vehicleIds: ['maruti-ertiga'],
        price: 3500,
      },
      {
        vehicleLabel: 'Innova Crysta',
        vehicleIds: ['innova-crysta'],
        price: 6000,
      },
    ],
    notes: [
      'Airport drop fares include toll and driver charges.',
      'Airport pickup parking charges are extra.',
    ],
  },
];

export const LOCAL_DUTY_PACKAGE: LocalDutyPackage = {
  id: 'local-8h-80km',
  title: 'Local Duty Package',
  duration: '8 Hours',
  distance: '80 KM',
  fares: [
    {
      vehicleLabel: 'Swift Dzire / Hyundai Aura',
      vehicleIds: ['swift-dzire', 'hyundai-aura'],
      price: 2000,
    },
    {
      vehicleLabel: 'Ertiga',
      vehicleIds: ['maruti-ertiga'],
      price: 2500,
    },
    {
      vehicleLabel: 'Innova Crysta',
      vehicleIds: ['innova-crysta'],
      price: 3500,
    },
  ],
};

/**
 * Strictly factual metrics derived directly from the live fleet & tariff data.
 * Zero invented years of experience, trip counts, or ratings.
 */
export const FACTUAL_STATS: FactualStat[] = [
  {
    id: 'fleet-count',
    value: FLEET_VEHICLES.length,
    suffix: '',
    label: 'AC Vehicles',
    sublabel: 'Sedans, MPVs & vans',
  },
  {
    id: 'starting-rate',
    prefix: '₹',
    value: Math.min(...FLEET_VEHICLES.map((v) => v.ratePerKm)),
    suffix: '/km',
    label: 'Starting Fare',
    sublabel: 'Swift Dzire AC',
  },
  {
    id: 'max-seating',
    value: Math.max(...FLEET_VEHICLES.map((v) => v.seating)),
    suffix: ' Seats',
    label: 'Max Capacity',
    sublabel: 'Urbania & Tempo Traveller',
  },
  {
    id: 'airport-routes',
    value: AIRPORT_FARE_ROUTES.length,
    suffix: ' Airports',
    label: 'Fixed Fares',
    sublabel: 'Mumbai & Surat Airport',
  },
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    id: 'comfortable-ac',
    title: 'Comfortable AC Vehicles',
    description:
      'Every sedan, MPV, and 17-seater van is fully air-conditioned and kept clean for relaxed city and highway travel.',
    icon: 'wind',
  },
  {
    id: 'experienced-drivers',
    title: 'Experienced Drivers',
    description:
      'Courteous drivers familiar with Vapi, Gujarat, Silvassa, Dadra and Nagar Haveli, outstation highways, and both Mumbai and Surat Airport terminals.',
    icon: 'shield',
  },
  {
    id: 'transparent-pricing',
    title: 'Transparent Pricing',
    description:
      'Upfront per-kilometre rates and fixed airport fares with clear notes on tolls, parking, and driver charges.',
    icon: 'receipt',
  },
  {
    id: 'reliable-pickup',
    title: 'Reliable Pickup & Drop',
    description:
      'Punctual door-to-door service planned carefully around your flight timings and travel schedule.',
    icon: 'clock',
  },
  {
    id: 'whatsapp-booking',
    title: 'Easy WhatsApp Booking',
    description:
      'Send your trip details directly to WhatsApp (+91 99242 90217) or call +91 90166 01504.',
    icon: 'message',
  },
  {
    id: 'customer-focused',
    title: 'Customer-Focused Service',
    description:
      'Personal attention for solo airport runs, family vacations, corporate trips, and wedding group travel.',
    icon: 'heart',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'local-city',
    title: 'Local City Rides',
    description: 'Convenient AC rides for daily errands, meetings, shopping, and 8-hour / 80 km local duty packages.',
    icon: 'building',
  },
  {
    id: 'outstation',
    title: 'Outstation Trips',
    description: 'Flexible intercity travel with transparent per-kilometre pricing across sedans, MPVs, and 17-seater vans.',
    icon: 'compass',
    highlight: true,
  },
  {
    id: 'one-way',
    title: 'One-Way Taxi',
    description: 'Direct point-to-point drops tailored for solo travellers, families, and airport connections.',
    icon: 'arrowRight',
  },
  {
    id: 'round-trip',
    title: 'Round-Trip Taxi',
    description: 'Stay-with-you chauffeur comfort for weekend getaways, business visits, and return journeys.',
    icon: 'repeat',
  },
  {
    id: 'airport',
    title: 'Airport Pickup & Drop',
    description: 'Fixed one-way fares between Silvassa / Vapi and both Mumbai and Surat Airports.',
    icon: 'plane',
    highlight: true,
  },
  {
    id: 'family-trips',
    title: 'Family Trips',
    description: 'Spacious Maruti Ertiga and Toyota Innova Crysta options built for relaxed multi-passenger road trips.',
    icon: 'users',
  },
  {
    id: 'corporate',
    title: 'Corporate Travel',
    description: 'Dependable sedans, MPVs, and Force Urbania vans suited for executives, guests, and team transfers.',
    icon: 'briefcase',
  },
  {
    id: 'weddings',
    title: 'Wedding & Event Transport',
    description: 'Coordinated vehicle arrangements for guests, families, and celebration venues.',
    icon: 'sparkles',
  },
  {
    id: 'group-travel',
    title: 'Group Travel',
    description: 'Keep up to 17 passengers together comfortably in our AC Force Traveller and Force Urbania vans.',
    icon: 'bus',
    highlight: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-booking',
    question: 'How does booking with Travel with Vishal work?',
    answer:
      'Use the Reserve Your Ride form at the top of the page. Clicking Book on WhatsApp opens WhatsApp (+91 99242 90217) directly with your formatted trip details. You can also call +91 90166 01504. Your ride is confirmed once Travel with Vishal replies.',
  },
  {
    id: 'faq-airport-inclusions',
    question: 'Are toll, driver, and parking charges included in fixed airport fares?',
    answer:
      'Airport drop fares for Vapi and Silvassa to Mumbai Airport or Surat Airport include toll and driver charges. For Mumbai Airport and Surat Airport pickups, parking charges are extra and payable separately.',
  },
  {
    id: 'faq-vehicles',
    question: 'Which vehicles are available and what are the per-km rates?',
    answer:
      'Our fleet includes Swift Dzire (4 Seater AC, ₹11/km), Hyundai Aura (4 Seater AC, ₹12/km), Ertiga (6 Seater AC, ₹13/km), Innova Crysta (6 Seater AC, ₹20/km), Urbania (17 Seater AC, ₹35/km), and Tempo Traveller (17 Seater AC, ₹30/km).',
  },
  {
    id: 'faq-local-duty',
    question: 'What is the Local Duty 8 Hours / 80 KM package fare?',
    answer:
      'Our 8 Hours / 80 KM local duty package is ₹2,000 for Swift Dzire or Hyundai Aura, ₹2,500 for Maruti Ertiga, and ₹3,500 for Toyota Innova Crysta.',
  },
  {
    id: 'faq-group',
    question: 'Can I book a vehicle for large groups or weddings?',
    answer:
      'Yes. For group tours, corporate outings, and weddings, we offer both the Urbania (17 Seater AC, ₹35/km) and the Tempo Traveller (17 Seater AC, ₹30/km). Share your itinerary via the booking form for a complete trip quote.',
  },
  {
    id: 'faq-confirmation',
    question: 'Do you also offer Mumbai Airport cab to Surat and custom outstation trips?',
    answer:
      'Yes. Along with fixed fares between Vapi / Silvassa and both Mumbai Airport and Surat Airport, you can enquire for Mumbai Airport cab to Surat, Somnath, Sarangpur, Ujjain, Shirdi, and other outstation routes. Submitting the booking form opens WhatsApp so availability and final fare are confirmed directly.',
  },
];

/**
 * Client-supplied testimonials (replace or extend anytime with verified feedback).
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rahul-mehta',
    name: 'Rahul Mehta',
    route: 'Mumbai',
    rating: 5,
    quote:
      'Excellent service! The car was clean and comfortable, and the driver was very professional. Pickup was perfectly on time. Highly recommended!',
  },
  {
    id: 'priya-shah',
    name: 'Priya Shah',
    route: 'Surat',
    rating: 5,
    quote:
      'Had a wonderful experience with Travel with Vishal! Affordable fares, smooth journey and great hospitality. Will definitely book again!',
  },
];

export const formatINR = (amount: number): string =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

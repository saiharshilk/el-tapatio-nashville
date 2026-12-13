/**
 * El Tapatío — single source of truth.
 *
 * Every component reads from this file. Information here comes ONLY from the
 * public Google Maps listing (captured Dec 2026) and the ordering link Google lists.
 *
 * Anything marked TODO must be confirmed with the owner. Leave TODOs visible —
 * never fill them with guesses. The site hides or softens anything still TODO.
 */

/* ------------------------------------------------------------------ types */

export type DayKey = 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat';

/** 24h "HH:MM" local time in America/Chicago. A close time earlier than (or equal to)
 *  the open time means the place closes after midnight, e.g. { open: '10:00', close: '01:00' }. */
export interface DayHours {
  open: string;
  close: string;
}

/** `null` for a day = closed all day. */
export type WeeklyHours = Record<DayKey, DayHours | null>;

export interface MenuItem {
  nameEs: string;
  nameEn: string;
  /** Price in USD. Leave undefined until the owner confirms current prices. */
  price?: number;
  descriptionEn?: string;
  descriptionEs?: string;
}

export type MenuCategoryKey = 'tacos' | 'birria' | 'platillos' | 'mariscos' | 'bebidas';

export interface MenuCategory {
  key: MenuCategoryKey;
  nameEs: string;
  nameEn: string;
  items: MenuItem[];
}

export interface FeaturedDish {
  id: string;
  nameEs: string;
  nameEn: string;
  descriptorEn: string;
  descriptorEs: string;
  /** Illustration key used by <DishIllustration /> — original artwork, never a photo. */
  art: 'grill' | 'birria' | 'quesabirria' | 'taco' | 'carnitas' | 'quesadilla' | 'coctel' | 'michelada' | 'horchata';
  badge?: 'mostMentioned';
  /** Owner photo in /public/photos/<file>. TODO: none yet. */
  photo?: string;
}

export interface Review {
  id: string;
  quote: string;
  author: string;
  source: string;
  date: string;
  /** Reviews that share a group come from the same person and are never shown side by side. */
  group: string;
}

/* --------------------------------------------------------------- business */

export const business = {
  /** Flip to true once the owner approves the site. Removes the concept-site
   *  footer line and the robots noindex tag. */
  isApprovedByOwner: false,

  name: 'El Tapatío',
  nameAscii: 'El Tapatio',
  category: { en: 'Mexican restaurant', es: 'Restaurante mexicano' },

  address: {
    /** NAP block — must match Google character-for-character. */
    nap: '3611 Nolensville Pk, Nashville, TN 37211',
    street: '3611 Nolensville Pk',
    /** Friendly form for body copy. */
    streetDisplay: '3611 Nolensville Pike',
    city: 'Nashville',
    region: 'TN',
    postalCode: '37211',
    country: 'US',
  },

  plusCode: '37W6+MJ Nashville, Tennessee',
  geo: { lat: 36.0967287, lng: -86.7384223 },

  links: {
    googleMaps:
      'https://www.google.com/maps/place/El+Tapat%C3%ADo/@36.0967287,-86.7384223,17z/data=!3m1!4b1!4m6!3m5!1s0x88646f7c58eb025b:0xc6b58fef5b165a2c!8m2!3d36.0967287!4d-86.7384223!16s%2Fg%2F11b5pj5yc0',
    googleFeatureId: '0x88646f7c58eb025b:0xc6b58fef5b165a2c',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=36.0967287,-86.7384223',
    /** Keyless embed of the place. */
    mapEmbed: 'https://maps.google.com/maps?q=El%20Tapat%C3%ADo%2C%203611%20Nolensville%20Pk%2C%20Nashville%2C%20TN%2037211&ll=36.0967287,-86.7384223&z=16&output=embed',
    /** Listed as the "Menu" link on Google. */
    order: 'http://ordereltapatio2.com/',
  },

  /** TODO(owner): confirm ordereltapatio2.com is the official ordering site.
   *  The button stays live because Google lists it. */
  orderLinkConfirmed: false,

  phone: {
    display: '(615) 445-7781',
    tel: 'tel:+16154457781',
    e164: '+16154457781',
  },

  timezone: 'America/Chicago',

  /**
   * TODO(owner): full weekly hours. The only confirmed fact is "Saturday: closes 1 AM".
   * While this is `null` the site shows "Open late · Call for today's hours" and
   * hides the live open/closed badge. Once filled in, the badge turns on by itself.
   *
   * Example once confirmed:
   *   hours: {
   *     sun: { open: '10:00', close: '22:00' },
   *     ...
   *     sat: { open: '10:00', close: '01:00' }, // closes after midnight
   *   },
   */
  hours: null as WeeklyHours | null,
  hoursKnownFacts: [{ en: 'Saturday: closes 1 AM', es: 'Sábado: cierra a la 1 AM' }],

  priceRange: { label: '$10–20', schema: '$$', note: 'per person (reported by 16 people on Google)' },

  rating: {
    value: 4.1,
    count: 744,
    asOf: 'Dec 2026',
    asOfEs: 'dic. 2026',
  },

  services: ['dineIn', 'takeout', 'delivery'] as const,

  /** No numbers — Google's live data only said "busier than usual" on Saturdays. */
  busyNote: true,

  /** TODO(owner): confirm preferred wording. Hidden on the site until confirmed. */
  neighborhood: { label: 'Nolensville Pike corridor, South Nashville', confirmed: false },

  /** Do NOT claim the owners are from Guadalajara/Jalisco unless confirmed. */
  jaliscoOriginConfirmed: false,

  /** TODO(owner): the ordering domain ends in "2". Do not claim or imply other locations. */
  otherLocations: [] as string[],

  /** TODO(owner): social profile URLs. Empty = hidden. */
  social: {} as Partial<Record<'instagram' | 'facebook' | 'tiktok', string>>,

  /** TODO(owner): photos. Put files in /public/photos and reference them by filename. */
  photos: [] as string[],
} as const;

/* ----------------------------------------------------- most ordered dishes */
// From Google Maps "Menu & highlights", photo tags and review topics. No prices.

export const featuredDishes: FeaturedDish[] = [
  {
    id: 'pollo-al-carbon',
    nameEs: 'Pollo al carbón',
    nameEn: 'Charcoal-grilled chicken',
    descriptorEn: 'Chicken grilled over charcoal',
    descriptorEs: 'Pollo asado a las brasas',
    art: 'grill',
    badge: 'mostMentioned',
  },
  {
    id: 'birria-de-res',
    nameEs: 'Birria de res',
    nameEn: 'Beef birria',
    descriptorEn: 'Slow-cooked beef stew',
    descriptorEs: 'Guisado de res',
    art: 'birria',
  },
  {
    id: 'quesabirria',
    nameEs: 'Tacos de quesabirria',
    nameEn: 'Quesabirria tacos',
    descriptorEn: 'Birria tacos with melted cheese',
    descriptorEs: 'Tacos de birria con queso',
    art: 'quesabirria',
  },
  {
    id: 'tacos-grandes',
    nameEs: 'Tacos Grandes',
    nameEn: 'Big tacos',
    descriptorEn: 'The big taco',
    descriptorEs: 'El taco grande',
    art: 'taco',
  },
  {
    id: 'carnitas',
    nameEs: 'Carnitas',
    nameEn: 'Carnitas',
    descriptorEn: 'Braised pork',
    descriptorEs: 'Carne de cerdo',
    art: 'carnitas',
  },
  {
    id: 'quesadilla-chorizo',
    nameEs: 'Quesadilla de chorizo',
    nameEn: 'Chorizo quesadilla',
    descriptorEn: 'Quesadilla with chorizo',
    descriptorEs: 'Quesadilla con chorizo',
    art: 'quesadilla',
  },
  {
    id: 'coctel-camaron',
    nameEs: 'Coctel de camarón',
    nameEn: 'Shrimp cocktail',
    descriptorEn: 'Mexican-style shrimp cocktail',
    descriptorEs: 'Coctel de camarón estilo mexicano',
    art: 'coctel',
  },
  {
    id: 'michelada',
    nameEs: 'Michelada',
    nameEn: 'Michelada',
    descriptorEn: 'Beer with lime and spices',
    descriptorEs: 'Cerveza preparada con limón',
    art: 'michelada',
  },
  {
    id: 'horchata',
    nameEs: 'Horchata',
    nameEn: 'Horchata',
    descriptorEn: 'Sweet rice and cinnamon drink',
    descriptorEs: 'Agua de arroz con canela',
    art: 'horchata',
  },
];

/** Also mentioned on Google — shown as a plain list, no prices. */
export const alsoMentioned = [
  { es: 'Platos de tacos', en: 'Taco plates' },
  { es: 'Burritos', en: 'Burritos' },
  { es: 'Quesadillas', en: 'Quesadillas' },
  { es: 'Taco de puerco picante', en: 'Spicy pork taco' },
  { es: 'Salsas frescas', en: 'Fresh salsas' },
];

/* ------------------------------------------------------------------- menu */
// TODO(owner): menu items + current prices. Do not scrape them from the ordering
// site. Only categories with items are rendered.

export const menu: MenuCategory[] = [
  { key: 'tacos', nameEs: 'Tacos', nameEn: 'Tacos', items: [] },
  { key: 'birria', nameEs: 'Birria', nameEn: 'Birria', items: [] },
  { key: 'platillos', nameEs: 'Platillos', nameEn: 'Plates', items: [] },
  { key: 'mariscos', nameEs: 'Mariscos', nameEn: 'Seafood', items: [] },
  { key: 'bebidas', nameEs: 'Bebidas', nameEn: 'Drinks', items: [] },
];

/* ---------------------------------------------------------------- reviews */
// Verbatim. Keep capitalization, punctuation and emoji exactly.
// Never use any part of a review that comments on staff's language ability.

export const reviews: Review[] = [
  {
    id: 'r1',
    quote:
      'Authentic, fresh, and delicious Mexican food! The tacos, burritos, and fresh salsas are packed with flavor.',
    author: 'Rvctn',
    source: 'Google review',
    date: 'Oct 2026',
    group: 'rvctn',
  },
  {
    id: 'r3',
    quote: 'Very clean inside and out, comfortable seating, fresh food cooked to perfection',
    author: 'Jaclyn H.',
    source: 'Google review',
    date: '2025',
    group: 'jaclyn',
  },
  {
    id: 'r5',
    quote: 'i got the quesabirrias tacos; they had good flavor and were spicy.',
    author: 'jacqueline',
    source: 'Google review',
    date: '2024',
    group: 'jacqueline',
  },
  {
    id: 'r2',
    quote: "Generous portion sizes and great prices, too. Can't wait to come back!",
    author: 'Rvctn',
    source: 'Google review',
    date: 'Oct 2026',
    group: 'rvctn',
  },
  {
    id: 'r4',
    quote: 'Highly recommend taco plates** Sauces were 🔥',
    author: 'Jaclyn H.',
    source: 'Google review',
    date: '2025',
    group: 'jaclyn',
  },
  {
    id: 'r6',
    quote: 'the service was good and our food came quick!',
    author: 'jacqueline',
    source: 'Google review',
    date: '2024',
    group: 'jacqueline',
  },
  {
    id: 'r7',
    quote: 'Coctel de camarón!',
    author: 'Google visitor update',
    source: '',
    date: '2023',
    group: 'visitor',
  },
  {
    id: 'h1',
    quote: 'Clean place with yummy food and nice service.',
    author: 'From Google reviews',
    source: '',
    date: '',
    group: 'highlight-1',
  },
  {
    id: 'h2',
    quote: 'My food companion ordered 4 tacos, and his favorite was the spicy pork taco.',
    author: 'From Google reviews',
    source: '',
    date: '',
    group: 'highlight-2',
  },
];

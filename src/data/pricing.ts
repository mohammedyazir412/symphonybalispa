/**
 * Single source of truth for the spa tariff, memberships and combos.
 * All amounts are in rupees.
 */

export interface PriceOption {
  minutes: number;
  price: number;
  /** Overrides the default "60 min" label where the service itself differs. */
  label?: string;
  note?: string;
}

const tiers = (p60: number, p90: number, p120: number, note?: string): PriceOption[] => [
  { minutes: 60, price: p60 },
  { minutes: 90, price: p90, note },
  { minutes: 120, price: p120, note },
];

/** Keyed by treatment slug. Treatments missing here have no listed price. */
const treatmentPrices: Record<string, PriceOption[]> = {
  "balinese-massage": tiers(2500, 3500, 4500),
  "thai-traditional-massage": tiers(2500, 3500, 4500),
  "bali-aroma-therapy": tiers(2500, 3500, 4500),
  "swedish-massage": tiers(2500, 3500, 4500),
  "deep-tissue-massage": tiers(2800, 3800, 4800),
  "hot-oil-massage": tiers(3000, 4000, 5000),
  "hot-stone-massage": [
    { minutes: 60, price: 3500 },
    { minutes: 90, price: 4500 },
    { minutes: 120, price: 5500, note: "+ Steam free" },
  ],
  "wax-candle-massage": tiers(3500, 4500, 5500, "+ Steam free"),
  "potli-massage": tiers(3500, 4500, 5500, "+ Steam free"),
  "four-hand-massage": tiers(4500, 6000, 9000, "+ Steam free"),
  "six-hand-massage": tiers(6500, 8500, 12000, "+ Steam free"),
  "body-scrub": [
    { minutes: 60, price: 3000 },
    { minutes: 90, price: 4000 },
  ],
  "body-massage-cream": [
    { minutes: 60, price: 2800 },
    { minutes: 90, price: 3800 },
  ],
  "head-shoulder-massage": [{ minutes: 45, price: 1999 }],
  "foot-reflexology": [{ minutes: 45, price: 1999 }],
  "steam-bath": [{ minutes: 20, price: 499 }],
  "jacuzzi-bath": [
    { minutes: 30, price: 799, label: "Single" },
    { minutes: 30, price: 1499, label: "Couple" },
  ],
  "couple-massage": [
    { minutes: 60, price: 4800 },
    { minutes: 90, price: 6700, note: "+ Steam" },
  ],
};

export function getTreatmentPrices(slug: string): PriceOption[] {
  return treatmentPrices[slug] ?? [];
}

export function formatPrice(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

interface Offer {
  /** Used in /book?treatment=<id> and as the booking form option value. */
  id: string;
  name: string;
  actualPrice: number;
  offerPrice: number;
}

export interface Membership extends Offer {
  services: number;
  validity: string;
}

export interface Combo extends Offer {
  forCouples?: boolean;
  items: { name: string; minutes: number }[];
}

export const memberships: Membership[] = [
  {
    id: "symphony-bliss-club",
    name: "Symphony Bliss Club",
    services: 10,
    validity: "2 months",
    actualPrice: 25000,
    offerPrice: 18000,
  },
  {
    id: "symphony-unwind-membership",
    name: "Symphony Unwind Membership",
    services: 15,
    validity: "6 months",
    actualPrice: 37500,
    offerPrice: 30000,
  },
  {
    id: "symphony-elite-membership",
    name: "Symphony Elite Membership",
    services: 25,
    validity: "1 year",
    actualPrice: 62500,
    offerPrice: 50000,
  },
];

export const combos: Combo[] = [
  {
    id: "signature-rejuvenation-combo",
    name: "Signature Rejuvenation Combo",
    items: [
      { name: "Balinese Massage", minutes: 50 },
      { name: "Body Scrub", minutes: 20 },
      { name: "Steam Bath", minutes: 20 },
    ],
    actualPrice: 5000,
    offerPrice: 4500,
  },
  {
    id: "stress-relief-combo",
    name: "Stress Relief Combo",
    items: [
      { name: "Deep Tissue Massage in Hot Oil", minutes: 60 },
      { name: "Foot Reflexology", minutes: 20 },
      { name: "Steam Bath", minutes: 20 },
    ],
    actualPrice: 6300,
    offerPrice: 5800,
  },
  {
    id: "royal-relax-combo",
    name: "Royal Relax Combo",
    items: [
      { name: "Traditional Thai Massage", minutes: 40 },
      { name: "Head & Shoulder Massage (oil optional)", minutes: 20 },
      {
        name: "Head Massage (coconut, sesame, rosemary or jojoba oil)",
        minutes: 20,
      },
    ],
    actualPrice: 5000,
    offerPrice: 4500,
  },
  {
    id: "couple-combo-steam",
    name: "Couple Combo with Steam",
    forCouples: true,
    items: [
      { name: "Balinese Massage", minutes: 40 },
      { name: "Body Scrub", minutes: 20 },
      { name: "Steam Bath", minutes: 20 },
    ],
    actualPrice: 6700,
    offerPrice: 6000,
  },
  {
    id: "couple-combo-jacuzzi",
    name: "Couple Combo with Jacuzzi",
    forCouples: true,
    items: [
      { name: "Balinese Massage", minutes: 40 },
      { name: "Body Scrub", minutes: 20 },
      { name: "Jacuzzi Bath", minutes: 30 },
    ],
    actualPrice: 7500,
    offerPrice: 7000,
  },
];

/** URL-safe id for one price option, e.g. "60" or "couple-30". */
export function getOptionId(o: PriceOption) {
  return o.label ? `${o.label.toLowerCase()}-${o.minutes}` : String(o.minutes);
}

export function getOptionText(o: PriceOption) {
  const name = o.label ? `${o.label}, ${o.minutes} min` : `${o.minutes} min`;
  return `${name} – ${formatPrice(o.price)}${o.note ? ` (${o.note})` : ""}`;
}

/** Duration/price choices for anything bookable: treatment, combo or membership. */
export function getBookingOptions(id: string): { id: string; text: string }[] {
  const combo = combos.find((c) => c.id === id);
  if (combo) {
    const minutes = combo.items.reduce((sum, item) => sum + item.minutes, 0);
    return [
      { id: "combo", text: `${minutes} min – ${formatPrice(combo.offerPrice)}` },
    ];
  }
  const membership = memberships.find((m) => m.id === id);
  if (membership) {
    return [
      {
        id: "membership",
        text: `${membership.services} services, ${membership.validity} – ${formatPrice(membership.offerPrice)}`,
      },
    ];
  }
  return getTreatmentPrices(id).map((o) => ({
    id: getOptionId(o),
    text: getOptionText(o),
  }));
}

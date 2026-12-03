export const bookingUrl =
  "https://reservations.cubilis.eu/puri-mangga-seaview-resort-and-spa-bali?Language=de-DE";

export const navigation = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "Hotelanlage", href: "/#hotel", id: "hotel" },
  { label: "Spa & Wellness", href: "/#spa", id: "spa" },
  { label: "Yoga", href: "/#yoga", id: "yoga" },
  { label: "Tauchen", href: "/#tauchen", id: "tauchen" },
  { label: "Aktivitäten", href: "/#aktivitaeten", id: "aktivitaeten" },
  { label: "Preise", href: "/#preise", id: "preise" },
];

export const heroImages = [
  { src: "/images/pool.webp", alt: "Infinity Pool mit Blick auf die balinesische Landschaft" },
  { src: "/images/resort-garden.webp", alt: "Reisterrassen und Gärten rund um Puri Mangga" },
  { src: "/images/dining.webp", alt: "Resortgebäude inmitten des tropischen Gartens" },
];

export type Room = {
  name: string;
  image: string;
  description: string;
  features: string[];
};

export const rooms: Room[] = [
  {
    name: "Pool House",
    image: "/images/pool-house.webp",
    description: "Direkt am Pool gelegen, mit eigenem Bale und Blick über die Reisterrassen.",
    features: ["Terrasse & Daybed", "Klimaanlage", "Poolnähe"],
  },
  {
    name: "Upper House",
    image: "/images/upper-house.webp",
    description: "Ein ruhiger Bungalow mit Terrasse, Daybed und Blick über Garten und Pool.",
    features: ["Gartenblick", "Terrasse & Sitzecke", "Klimaanlage"],
  },
  {
    name: "Family House",
    image: "/images/family-house.webp",
    description: "Auf 110 m² bieten zwei Schlafzimmer, zwei Bäder und eine große Wohnterrasse Platz für die Familie.",
    features: ["Zwei Schlafzimmer", "Zwei Bäder", "Bis vier Personen"],
  },
  {
    name: "Double House",
    image: "/images/double-house.webp",
    description: "Zwei separate Schlafräume mit eigenen Bädern, verbunden durch eine schalldichte Tür.",
    features: ["Zwei Bäder", "Große Terrasse", "Meerblick"],
  },
  {
    name: "Palm House",
    image: "/images/palm-house.webp",
    description: "Etwas abseits und mitten im Grünen – für Ruhe, Zweisamkeit und besondere Aufenthalte.",
    features: ["Ruhige Lage", "Gartenblick", "Spa & Pool nah"],
  },
  {
    name: "Jungle House",
    image: "/images/jungle-house.webp",
    description: "Die Luxusvilla mit zwei Schlafzimmern, offenem Wohnbereich und eigenem Infinity Pool.",
    features: ["Privater Infinity Pool", "Zwei Schlafzimmer", "Blick auf Lovina Bay"],
  },
  {
    name: "Lumbung",
    image: "/images/lumbung.webp",
    description: "Das traditionelle Reishaus mit zwei Einzelbetten, Deckenventilator, Outdoor-Bad und Daybed.",
    features: ["Zwei Einzelbetten", "Outdoor-Bad", "Deckenventilator"],
  },
];

export const treatments = [
  "Balinese Body Massage",
  "Hot Stone Massage",
  "Fußreflexzonen-Massage",
  "Body Scrub",
  "Maniküre & Pediküre",
  "Healing Massage mit Guru Made",
];

export const activities = [
  { name: "Dolphinwatching", image: "/images/dolphins.webp", className: "activity-wide" },
  { name: "Wasserfälle", image: "/images/waterfalls.webp", className: "" },
  { name: "Tempeltouren", image: "/images/temples.webp", className: "" },
  { name: "Bedugul", image: "/images/bedugul.webp", className: "" },
  { name: "Amed", image: "/images/amed.webp", className: "" },
  { name: "Kochkurs", image: "/images/cooking.webp", className: "activity-wide" },
];

export const rates = [
  { name: "Superior Villa, zwei Personen", low: "81 €", high: "96 €" },
  { name: "Deluxe Villa, zwei Personen", low: "92 €", high: "107 €" },
  { name: "Family House, bis vier Personen", low: "150 €", high: "181 €" },
  { name: "Jungle House, bis vier Personen", low: "219 €", high: "252 €" },
  { name: "Lumbung, bis zwei Personen", low: "39 €", high: "49 €" },
];

import { images, type Img } from "./images";

/* ── Materials and finishes ─────────────────────────────────────────── */

// Finish library covering RAL solid colours and stone, concrete, stainless-steel,
// and glass options over stainless-steel structures.
//
// Solid colours use standard RAL codes with approximate sRGB hex values; physical
// samples are always the reference. Texture swatches use Unsplash photography.

export type FinishKind = "colour" | "texture" | "glass";

export type Finish = {
  id: string;
  name: string;
  family: string;
  code?: string; // reference code such as a RAL colour
  kind: FinishKind;
  base: string; // fallback colour or swatch background
  image?: string; // texture photograph URL when applicable
};

export type Hardware = {
  id: string;
  name: string;
  bar: string; // CSS background representing the handle finish
};

const photo = (id: string, adjust = "") =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=600&h=600&q=65${adjust}`;

export function finishBackground(f: Finish) {
  return f.image ? `url("${f.image}") center / cover, ${f.base}` : f.base;
}

const colour = (id: string, name: string, code: string, base: string): Finish => ({
  id,
  name,
  family: "Solid colour",
  code,
  kind: "colour",
  base,
});

export const colourFinishes: Finish[] = [
  colour("ral-9010", "Pure white", "RAL 9010", "#f1ece1"),
  colour("ral-9001", "Cream", "RAL 9001", "#e9e0d2"),
  colour("ral-1015", "Light ivory", "RAL 1015", "#e6d2b5"),
  colour("ral-1019", "Grey beige", "RAL 1019", "#a48f7a"),
  colour("ral-7035", "Light grey", "RAL 7035", "#cbd0cc"),
  colour("ral-7024", "Graphite grey", "RAL 7024", "#474a51"),
  colour("ral-7016", "Anthracite", "RAL 7016", "#383e42"),
  colour("ral-9005", "Jet black", "RAL 9005", "#0e0e10"),
  colour("ral-3004", "Purple red", "RAL 3004", "#6b1c23"),
  colour("ral-3027", "Raspberry red", "RAL 3027", "#c51d34"),
  colour("ral-4010", "Telemagenta", "RAL 4010", "#cf3476"),
  colour("ral-2004", "Pure orange", "RAL 2004", "#e75b12"),
  colour("ral-1023", "Traffic yellow", "RAL 1023", "#f0ca00"),
  colour("ral-6021", "Pale green", "RAL 6021", "#89ac76"),
  colour("ral-6005", "Moss green", "RAL 6005", "#2f4538"),
  colour("ral-5024", "Pastel blue", "RAL 5024", "#5d9b9b"),
  colour("ral-5014", "Pigeon blue", "RAL 5014", "#606e8c"),
  colour("ral-5011", "Steel blue", "RAL 5011", "#232c3f"),
];


const effect = (
  id: string,
  name: string,
  family: string,
  photoId: string,
  base: string,
  adjust = ""
): Finish => ({ id, name, family, kind: "texture", base, image: photo(photoId, adjust) });

const brushedSteel = effect(
  "brushed-steel",
  "Brushed stainless",
  "Stainless steel",
  "1667892702884-faa077e80d7b",
  "#a9adb0",
  "&sat=-100&crop=focalpoint&fp-x=0.25&fp-y=0.2&fp-z=2.5"
);

export const effectFinishes: Finish[] = [
  brushedSteel,
  effect("statuario", "Statuario marble", "Marble effect", "1566041510394-cf7c8fe21800", "#ecebe8"),
  effect("nero-marquina", "Nero marble", "Marble effect", "1550053808-52a75a05955d", "#1c1f22"),
  effect(
    "travertine",
    "Travertine",
    "Stone effect",
    "1780253460324-9d49f88c74fc",
    "#d9c8ad",
    "&crop=focalpoint&fp-x=0.36&fp-y=0.36&fp-z=6"
  ),
  effect("concrete", "Grey concrete", "Concrete effect", "1521459467264-802e2ef3141f", "#9a9a98"),
  effect("ivory-concrete", "Ivory concrete", "Concrete effect", "1617713965103-9fda56c89fad", "#dcdad6"),
  {
    id: "fluted-glass",
    name: "Fluted glass",
    family: "Glass",
    kind: "glass",
    base: "#b9c1c0",
    image: photo("1652862730507-32988eb23a67", "&sat=-80&exp=10"),
  },
  {
    id: "tinted-glass",
    name: "Grey-tinted glass",
    family: "Glass",
    kind: "glass",
    base: "linear-gradient(160deg, #5a6062, #3c4143 55%, #4b5153)",
  },
];

// Worktop and backsplash options using stone, concrete, and stainless steel finishes.
export const worktopFinishes: Finish[] = effectFinishes.filter((f) =>
  ["statuario", "nero-marquina", "travertine", "concrete", "ivory-concrete", "brushed-steel"].includes(f.id)
);

export const hardwareFinishes: Hardware[] = [
  {
    id: "hw-steel",
    name: "Brushed steel",
    bar: "linear-gradient(90deg, #7f8487, #e6e8e9 45%, #b7bbbd 60%, #8a8f92)",
  },
  {
    id: "hw-champagne",
    name: "Champagne",
    bar: "linear-gradient(90deg, #8f7650, #ecdab2 45%, #c9b086 60%, #9a8158)",
  },
  {
    id: "hw-black",
    name: "Matte black",
    bar: "linear-gradient(90deg, #161616, #5a5a5a 45%, #2c2c2c 60%, #161616)",
  },
];

// Full range counts per category; keep "" until confirmed with suppliers.
export const finishRange = {
  colours: "",
  effects: "",
};

export const findFinish = (id: string): Finish | undefined =>
  [...colourFinishes, ...effectFinishes].find((f) => f.id === id);

/* ── Kitchen accessories ────────────────────────────────────────────── */

// Kitchen accessory range displayed on the kitchens page.
export const accessories: { name: string; text: string; image: Img }[] = [
  { name: "Bottle pull-out", text: "A slim pull-out that keeps oils, spices and bottles within reach.", image: images.accessoryBottles },
  { name: "Corner carousel", text: "Shelves that swing out, so a corner cabinet gives up what it holds.", image: images.accessoryCarousel },
  { name: "Tandem box", text: "A deep drawer box that opens fully, for vessels and heavy pans.", image: images.accessoryTandem },
  { name: "Ironing table", text: "A board that folds out of a drawer and tucks away when it is done.", image: images.accessoryIroning },
  { name: "Drawer", text: "Slim-sided drawers for everyday storage, sized to what you keep.", image: images.accessoryDrawer },
  { name: "LeMans corner", text: "Curved trays that glide out of a blind corner, one after the other.", image: images.accessoryLeMans },
  { name: "Wicker baskets", text: "Airy pull-out baskets for onions, potatoes and fruit.", image: images.accessoryWicker },
  { name: "PVC cutlery", text: "A divided tray that gives every spoon and ladle its own place.", image: images.accessoryCutlery },
  { name: "Waste bin", text: "A steel bin that stays out of sight inside a cabinet.", image: images.accessoryBin },
];

/* ── Buyer trust assurances ──────────────────────────────────────────── */

export type TrustAssurance = {
  number: string;
  title: string;
  detail: string;
};

export const trustAssurances: TrustAssurance[] = [
  {
    number: "01",
    title: "304-grade stainless steel & monsoon resistance",
    detail:
      "Every structural carcass, shelf, and wet-zone box is fabricated in corrosion-resistant 304-grade stainless steel—protecting against Udupi coastal salt air, Malnad monsoon humidity, sink leaks, and termites.",
  },
  {
    number: "02",
    title: "Warranty & local after-sales support",
    detail:
      "Branded soft-close runners, hinges, and sliding channels from Hettich, Häfele, and Aristo carry manufacturer warranties backed by direct alignment and servicing from our Shivamogga and Udupi teams.",
  },
  {
    number: "03",
    title: "Physical sample & hardware sign-off",
    detail:
      "Before fabrication starts, test actual steel door weight, soft-close tension, glass tints, and true RAL paint plaques in our Shivamogga studio or during an Udupi consultation.",
  },
];

/* ── Testimonials ───────────────────────────────────────────────────── */

export type Testimonial = {
  quote: string;
  name: string;
  context: string;
  photo?: string;
  sample?: boolean;
};

// From Google reviews homeowners left for the studio's Shivamogga showroom,
// which traded under the Cromatica name before Sahyadri Steel Studio. Each is
// the reviewer's own words, shortened to a sentence or two, choosing passages
// that don't name the trading name or staff, so the quotes speak for the
// studio. Spelling is as written. The
// first is the lead quote. Before adding more, keep to reviews that describe
// the work, not just a star rating.
export const testimonials: Testimonial[] = [
  {
    quote:
      "Never thought opting for steel would be so vibrant and colorful.",
    name: "Saumya R.",
    context: "Kitchen and wardrobes",
  },
  {
    quote:
      "Even after 2 years, I can confidently say the material quality is excellent, and the installation was done perfectly. The kitchen still looks great and functions very well.",
    name: "Nash",
    context: "Kitchen planned from abroad, completed in 2024",
  },
  {
    quote:
      "Initially, we considered a wooden modular kitchen, but their in-store demonstration changed our minds.",
    name: "Uday C.",
    context: "Kitchen",
  },
  {
    quote:
      "The Shimoga team patiently guided me through all the options, helped me choose the right layout, and made sure every detail matched my home's style.",
    name: "Rajashree M.",
    context: "Kitchen and bathroom vanities",
  },
  {
    quote:
      "During the colouring process, they kept us updated with progress photos and were open to adjusting the colour when we changed our mind.",
    name: "Varsha B.",
    context: "Steel TV unit and corner units",
  },
];

/* ── Partner brands ─────────────────────────────────────────────────── */

export type Partner = {
  name: string;
  offer: string;
  logo?: string;
  logoSize?: [number, number];
  logoScale?: number;
  logoOnDark?: boolean;
};

// Partner brands listed for fittings, hardware, and interior systems.
export const partners: Partner[] = [
  { name: "Hettich", offer: "Drawer systems & hinges", logo: "/images/partners/hettich.svg", logoSize: [411, 257], logoScale: 1.35 },
  { name: "Häfele", offer: "Kitchen & wardrobe fittings", logo: "/images/partners/hafele.svg", logoSize: [893, 153], logoScale: 0.6 },
  { name: "Aristo", offer: "Sliding wardrobe systems", logo: "/images/partners/aristo.png", logoSize: [3246, 881], logoScale: 0.75, logoOnDark: true },
  { name: "Carysil", offer: "Sinks & kitchen appliances", logo: "/images/partners/carysil.svg", logoSize: [278, 26], logoScale: 0.45 },
  { name: "Cromatica", offer: "Stainless-steel kitchens & wardrobes", logo: "/images/partners/cromatica.png", logoSize: [1416, 230], logoScale: 0.75 },
];
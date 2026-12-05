import { images, type Img } from "./images";

export type ProjectCategory = "Kitchens" | "Wardrobes" | "Vanities" | "Full home";

// Illustrative architectural and finish directions. Keep distinct from Spaces.tsx
// cover images so cards do not duplicate across homepage sections, and replace with
// verified client installation photography under /public/images/projects/ as shoots complete.
export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  label: string;
  spaceType: string;
  summary: string;
  description: string;
  options: string[];
  image: Img;
};

export const projectCategories: ProjectCategory[] = [
  "Kitchens",
  "Wardrobes",
  "Vanities",
  "Full home",
];

export const projects: Project[] = [
  {
    slug: "direction-matte-graphite-kitchen",
    title: "Handle-Less Matte Graphite Kitchen",
    category: "Kitchens",
    label: "Design direction · Illustrative",
    spaceType: "G-profile steel shutters & stone counter",
    summary:
      "Streamlined G-profile shutters in matte charcoal paired with a double stainless sink and concealed tall appliance bay.",
    description:
      "An illustrative kitchen direction pairing matte graphite powder-coated fronts over a zero-wood 304 stainless-steel core, engineered around wet-zone durability and effortless wipe-down cleaning.",
    options: [
      "Flush G-profile steel shutters in matt or gloss RAL colours",
      "Double-bowl stainless sink bay with waste sorter & bottle pull-out",
      "Stone, marble-effect, or brushed steel worktop & backsplash pairings",
    ],
    image: images.kitchenGraphite,
  },
  {
    slug: "direction-gloss-grey-kitchen",
    title: "Built-In Tower & Tall Pantry Kitchen",
    category: "Kitchens",
    label: "Design direction · Illustrative",
    spaceType: "Modular base drawers & appliance tower",
    summary:
      "Full-height appliance column alongside heavy-duty steel vessel drawers and a lit marble-effect backsplash.",
    description:
      "An illustrative modular layout balancing eye-level oven housing with reachable pantry pull-outs and deep tandem boxes below the hob.",
    options: [
      "Tall oven/microwave housing & full-height pantry pull-out options",
      "SS 304 thali baskets, cutlery dividers & deep tandem pot drawers",
      "LeMans or carousel corner hardware tailored at site measurement",
    ],
    image: images.kitchenGlossGrey,
  },
  {
    slug: "direction-bronze-glass-wardrobe",
    title: "Bronze-Framed Glass Wardrobe Bay",
    category: "Wardrobes",
    label: "Design direction · Illustrative",
    spaceType: "Fluted & tinted glass with lit steel interiors",
    summary:
      "Full-height wardrobe pairing bronze-framed glass doors, soft LED shelf lighting, and a built-in dressing niche.",
    description:
      "An illustrative bedroom storage direction combining moisture-resistant stainless-steel internal bays with toughened fluted or bronze-tinted glazing.",
    options: [
      "Clear, frosted, fluted, or bronze-tinted toughened safety glass",
      "Sensor-lit hanging rails for sarees, long dresses & formal wear",
      "Pull-out steel trouser racks, lockable drawers & loft storage",
    ],
    image: images.wardrobeBronzeGlass,
  },
  {
    slug: "direction-corridor-wardrobe",
    title: "Dressing Corridor Storage Wall",
    category: "Wardrobes",
    label: "Design direction · Illustrative",
    spaceType: "Upper glass display with lower steel drawers",
    summary:
      "Continuous dressing-corridor wall uniting glass-fronted hanging sections above smooth powder-coated drawers.",
    description:
      "An illustrative walk-in or passage wardrobe configuration arranged to keep daily folded wear below and softly lit hanging behind glass above.",
    options: [
      "Hinged Hettich or soft-close Aristo sliding door configurations",
      "Custom bay splits tailored to household wardrobe proportions",
      "Zero-wood steel carcass suited to damp exterior bedroom walls",
    ],
    image: images.wardrobeCorridor,
  },
  {
    slug: "direction-brass-vanity",
    title: "Graphite & Brushed Brass Wash Counter",
    category: "Vanities",
    label: "Design direction · Illustrative",
    spaceType: "Powder room & dining wash alcove",
    summary:
      "Compact wet-zone vanity combining matte graphite steel fronts, champagne pulls, and a tailored stone counter.",
    description:
      "An illustrative bathroom and dining hand-wash direction built on a corrosion-resistant steel body sized around trap plumbing and wall masonry.",
    options: [
      "Wall-hung floating mount or raised floor-standing steel legs",
      "U-shaped top drawer cut-out around bottle traps & mixer valves",
      "Matched steel mirror cabinet with toughened glass shelves",
    ],
    image: images.vanityBrass,
  },
  {
    slug: "direction-open-plan-home",
    title: "Open-Plan Kitchen & Living Joinery",
    category: "Full home",
    label: "Design direction · Illustrative",
    spaceType: "Unified kitchen island, crockery & media units",
    summary:
      "Connected living-to-kitchen joinery carrying a single steel, glass, and stone material language across open spaces.",
    description:
      "An illustrative full-home direction demonstrating how island cabinetry, concealed tall units, dining crockery walls, and living consoles align from a single studio palette.",
    options: [
      "Unified RAL lacquer, stone, and glass finishes across rooms",
      "Coordinated Hettich & Häfele soft-close motion throughout",
      "Kitchen, utility, bedrooms, dining & foyer joinery on one schedule",
    ],
    image: images.homeCharcoalIsland,
  },
];
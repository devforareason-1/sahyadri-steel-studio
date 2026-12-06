// Every photograph on the site is defined here, so swapping in real project
// photos is a one-file change.
//
// To use your own photos: put them in /public/images/projects/ (or studio/),
// replace the value with a path such as "/images/projects/kitchen-01.jpg",
// then run `node scripts/images.mjs` to make the sized copies.
//
// "Our work" below are the studio's own installations, resized
// to 2400px with their EXIF (camera and location) data removed. Everything
// else is a royalty-free concept image from Unsplash (Unsplash License) or
// Pexels (Pexels License, saved in /images/stock/ by scripts/images.mjs), free
// for commercial use without attribution. Those are illustrative only and do
// not show Sahyadri Steel Studio projects, so they stay only where there is no
// strong photograph of our own yet. Each was checked to show steel, glass,
// lacquer or matte metal rather than wooden cabinetry.
//
// An empty src shows a brushed-steel "photograph to come" plate with the
// alt text, so the entries with src: "" double as a shot list for the
// studio's own photography: Indian homes, real installations.

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop`;

export type Img = {
  src: string;
  alt: string;
  ratio?: number; // width ÷ height, so galleries can show the whole picture
  // Where a cropped frame should centre (CSS object-position), for photos
  // whose subject is off-centre.
  focus?: string;
};

export const images = {
  /* Our work: the studio's own installations */
  workGraphiteBar: {
    src: "/images/projects/kitchen-graphite-breakfast-bar.jpg",
    alt: "U-shaped kitchen in gloss white and taupe with a dark granite breakfast bar under three pendant lights",
    ratio: 4 / 3,
    focus: "22% 50%",
  },
  workGraphiteTall: {
    src: "/images/projects/kitchen-graphite-glass-tall.jpg",
    alt: "The same kitchen from the breakfast bar, with taupe tall units and a lit glass crockery cabinet",
    ratio: 4 / 3,
  },
  workFromDining: {
    src: "/images/projects/kitchen-from-dining.jpg",
    alt: "Kitchen seen from the dining room through a dark stone-clad opening, its counters lit warmly",
    ratio: 4 / 3,
  },
  workChampagne: {
    src: "/images/projects/kitchen-champagne-plinth-light.jpg",
    alt: "Champagne gloss kitchen run with a white quartz counter, lit from the plinth, beside a glass-fronted tall unit",
    ratio: 2400 / 1634,
  },
  workBlackIsland: {
    src: "/images/projects/kitchen-island-black-gloss.jpg",
    alt: "Black gloss kitchen with built-in steel ovens and a white quartz waterfall island lit from below",
    ratio: 1280 / 2400,
  },
  workSageIsland: {
    src: "/images/projects/kitchen-sage-island.jpg",
    alt: "Sage and white kitchen with a quartz island, green bar stools and woven pendant lights",
    ratio: 4 / 3,
  },
  workTaupeU: {
    src: "/images/projects/kitchen-taupe-u-shape.jpg",
    alt: "Taupe gloss U-shaped kitchen with handle-less drawers, a lit marble backsplash and glass wall units",
    ratio: 4 / 3,
  },
  workWardrobeInterior: {
    src: "/images/projects/wardrobe-white-glass-interior.jpg",
    alt: "White glass sliding wardrobe opened to show a pull-down hanging rail, a jewellery tray and a saree rack",
    ratio: 1606 / 2400,
  },
  workWardrobeBronze: {
    src: "/images/projects/wardrobe-bronze-frosted-glass.jpg",
    alt: "Four sliding wardrobe doors in bronze and frosted glass, framed in champagne aluminium",
    ratio: 1425 / 2400,
  },
  workWardrobeWhite: {
    src: "/images/projects/wardrobe-white-glass-sliding.jpg",
    alt: "Full-height white glass sliding wardrobe with a dark glass band across its two doors",
    ratio: 1505 / 2400,
  },
  workVanity: {
    src: "/images/projects/vanity-backlit-corner.jpg",
    alt: "Wall-hung taupe vanity with a vessel basin on dark granite, framed by a backlit herringbone panel",
    ratio: 1800 / 2400,
  },

  /* Kitchens */
  // The home page's opening scene: starts in the dark, and scrolling switches
  // on its three pendants. Hero.tsx places the light on them, so another photo
  // here needs its LAMP_ positions updating.
  kitchenIsland: {
    src: unsplash("photo-1582417746335-b781b445c610"),
    alt: "Kitchen island with a pale stone counter under three warm pendant lights, in a dark room",
  },
  kitchenGraphite: {
    src: unsplash("photo-1600684388091-627109f3cd60"),
    alt: "Matte graphite handle-less kitchen with a slim chimney and a steel sink and tap",
  },
  steelTap: {
    src: unsplash("photo-1784790601912-b30717b805b8"),
    alt: "Brushed-steel tap running into a double sink",
  },

  kitchenGlossGrey: {
    src: unsplash("photo-1682662045846-77f6e1ce55b4"),
    alt: "Gloss grey handle-less kitchen with lit marble backsplash and built-in black ovens",
    ratio: 3 / 2,
  },

  /* Kitchen accessories: uniform 800x1000 (4:5) stainless-steel studio visuals. */
  accessoryBottles: {
    src: "/images/accessories/bottle-pullout.jpg",
    alt: "A slim bottle and spice pull-out drawn out of a charcoal base cabinet",
  },
  accessoryCarousel: {
    src: "/images/accessories/corner-carousel.jpg",
    alt: "A two-tier corner carousel swung out of a graphite cabinet, holding steel pots",
  },
  accessoryTandem: {
    src: "/images/accessories/tandem-box.jpg",
    alt: "A deep steel drawer pulled open, holding pressure cookers and pans",
  },
  accessoryIroning: {
    src: "/images/accessories/ironing-table.jpg",
    alt: "A fold-out ironing board drawn out of an ivory utility cabinet",
  },
  accessoryDrawer: {
    src: "/images/accessories/drawers.jpg",
    alt: "Ivory drawer fronts pulled open to show steel drawer boxes",
  },
  accessoryLeMans: {
    src: "/images/accessories/lemans-corner.jpg",
    alt: "Two curved corner trays swung out of a graphite cabinet, holding steel bowls",
  },
  accessoryWicker: {
    src: "/images/accessories/wicker-baskets.jpg",
    alt: "Three pull-out pantry baskets in a taupe cabinet",
  },
  accessoryCutlery: {
    src: "/images/accessories/pvc-cutlery.jpg",
    alt: "An open drawer with a divided cutlery tray holding spoons, forks and ladles",
  },
  accessoryBin: {
    src: "/images/accessories/waste-bin.jpg",
    alt: "A steel waste bin fixed inside a cream under-sink cabinet door",
  },

  /* Wardrobes */
  mirrorWardrobe: {
    src: unsplash("photo-1722603929412-18920329dee3"),
    alt: "Sliding mirror wardrobe in slim black profiles, open to show the hanging",
  },

  wardrobeBronzeGlass: {
    src: unsplash("photo-1662454419622-a41092ecd245"),
    alt: "Fluted panel wardrobe with a bronze-framed glass door, lit shelves and a dressing niche",
    ratio: 12154 / 8625,
  },
  wardrobeCorridor: {
    src: unsplash("photo-1792270219156-9327e8175161"),
    alt: "Long dressing corridor with lit glass-fronted wardrobes above soft-grey drawers",
    ratio: 2 / 3,
  },
  wardrobeSmokedGlass: {
    src: unsplash("photo-1765766600589-ddad380d6534"),
    alt: "Smoked-glass wardrobe in dark profiles, with shirts on a lit hanging rail",
    ratio: 2 / 3,
  },
  wardrobeFrostedGrid: {
    src: unsplash("photo-1623050804066-42bcedb4e81d"),
    alt: "Corner wardrobe of frosted-glass panels in dark frames, with a mirrored dressing unit",
    ratio: 3 / 2,
  },

  /* Vanities */
  vanityGloss: {
    src: "/images/stock/pexels-6538892.jpg",
    alt: "Wall-hung vanity with glossy dark fronts, a vessel basin and a long mirror",
  },
  vanityMarble: {
    src: "/images/stock/pexels-6301184.jpg",
    alt: "Vanity with soft-grey drawers, a marble counter and a round mirror",
  },

  vanityRoundMirror: {
    src: unsplash("photo-1721824320387-4ec47af1ea9c"),
    alt: "White wall-hung vanity with a black wall tap under a round black-framed mirror",
    ratio: 2 / 3,
  },
  vanityBrass: {
    src: unsplash("photo-1782805180061-3d131e792074"),
    alt: "Graphite vanity with brass pulls and tap against teal tiles and marble",
    ratio: 5357 / 8032,
  },
  vanityMatteBlack: {
    src: unsplash("photo-1782805152909-2cf5a123fd7b"),
    alt: "Wall-hung matte black vanity with an oval mirror and a black towel rail",
    ratio: 2 / 3,
  },
  vanityBlackMarble: {
    src: unsplash("photo-1765766556463-180500e61ea8"),
    alt: "Black vanity with a white vessel basin between marble walls and a long mirror",
    ratio: 2 / 3,
  },
  basinBlackOval: {
    src: unsplash("photo-1769763917830-7b9c8317329d"),
    alt: "Black oval basin with a steel wall tap on a stone counter",
    ratio: 3795 / 1318,
  },

  /* The studio */
  studioSamples: {
    src: "/images/studio/material-trio.jpg",
    alt: "Three material samples on a stone counter: brushed steel, walnut and white marble",
  },

  /* Full home */
  homeCharcoalIsland: {
    src: unsplash("photo-1687942691222-0876157ac76f"),
    alt: "High-rise living room opening onto a charcoal island and white handle-less kitchen",
    ratio: 3 / 2,
  },
  homeWhiteOpenPlan: {
    src: unsplash("photo-1772475385317-09f9ef320474"),
    alt: "White open-plan home with a low media unit, a sculptural sofa and a pale kitchen beyond",
    ratio: 5898 / 3906,
  },
  homeMarbleLiving: {
    src: unsplash("photo-1761679296778-7f245d39148d"),
    alt: "Marble-floored living room running into a dark and white lacquered kitchen",
    ratio: 4188 / 5235,
  },
} satisfies Record<string, Img>;

import { images, type Img } from "./images";

export type ServiceModule = {
  title: string;
  subtitle: string;
  text: string;
  image: Img;
};

export type ServiceUseCase = {
  title: string;
  context: string;
  text: string;
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  number: string;
  title: string;
  kicker: string;
  summary: string; // one line, for the homepage
  searchDescription: string; // about 150 characters, for the search result and link previews
  intro: string; // a short paragraph, for the solution page
  image: Img;
  gallery: Img[];
  considerations: { title: string; text: string }[];
  specs: { label: string; value: string }[];
  modulesTitle?: { lead: string; emphasis: string; intro: string };
  modules?: ServiceModule[];
  useCases: ServiceUseCase[];
  faqs: ServiceFaq[];
  enquiry: string; // project type preselected in the enquiry form
  whatsappMessage: string;
};

// Core offerings for Sahyadri Steel Studio: stainless-steel kitchens lead,
// followed by glass & steel wardrobes, vanity units, and full-home interiors.
export const services: Service[] = [
  {
    slug: "stainless-steel-kitchens",
    number: "01",
    title: "Stainless-Steel Kitchens",
    kicker: "Steel, drawer by drawer",
    summary:
      "Kitchens planned around how your family cooks: stainless-steel cabinets inside, and the colour, stone and handles you choose outside.",
    searchDescription:
      "Stainless-steel modular kitchens in Shivamogga and Udupi: plate baskets, pull-outs, tall pantry units and corner systems, planned around your kitchen.",
    intro:
      "An Indian kitchen works hard: heavy vessels, pressure cookers, water on every surface, a wash every day. We fit it out in stainless steel, from plate baskets to tall pantry pull-outs, so nothing swells, warps or sags with the years.",
    image: images.kitchenSteel,
    gallery: [
      images.kitchenGlossGrey,
      images.plateBasket,
      images.kitchenTallOven,
      images.steelVessels,
      images.kitchenGlassLit,
      images.steelPots,
      images.kitchenGrey,
      images.kitchenMatteCharcoal,
    ],
    considerations: [
      {
        title: "An accessory for every drawer",
        text: "Thali and plate baskets, cup-and-saucer racks, cutlery trays and bottle pull-outs, planned around what you actually keep.",
      },
      {
        title: "Tall units and pantry pull-outs",
        text: "Floor-to-ceiling steel storage for dabbas, grains and oil, every shelf reachable from the front.",
      },
      {
        title: "Corners that earn their place",
        text: "Carousels and swing-out corner systems that bring the back of the cabinet to you.",
      },
      {
        title: "No wood, anywhere",
        text: "Steel carcasses and fittings that shrug off water, heat and termites. Nothing porous for food or damp to settle into, so they wipe clean in seconds.",
      },
    ],
    specs: [
      { label: "Carcass core", value: "Corrosion-resistant 304-grade stainless steel, zero wood or particleboard" },
      { label: "Drawer & corner hardware", value: "Hettich & Häfele soft-close tandem boxes, LeMans & carousel corners" },
      { label: "Shutter finishes", value: "RAL powder-coat/PU lacquer (gloss or matt), brushed steel, stone-effect or fluted glass" },
      { label: "Worktops & sinks", value: "Marble, granite, stone-effect surfaces with Carysil or integrated steel sinks" },
    ],
    useCases: [
      {
        title: "Heavy daily Indian cooking & vessel storage",
        context: "Families cooking three meals a day",
        text: "Deep soft-close tandem boxes and reinforced under-sink steel carcasses hold cast-iron tawas, 5-litre pressure cookers, and tall grain containers without bowing drawer bottoms.",
      },
      {
        title: "Swollen sink-unit replacements",
        context: "Shivamogga & Udupi kitchen renovations",
        text: "Many homes call us when an under-sink plywood cabinet swells or smells after a minor trap leak. Replacing it with sealed stainless steel takes rot out of the cabinet altogether.",
      },
      {
        title: "Compact apartments needing tall pantry reach",
        context: "Parallel & L-shaped urban kitchens",
        text: "Slim 150–300 mm bottle pull-outs, corner LeMans trays, and pull-out pantry columns recover dead corners without crowding the walking aisle.",
      },
    ],
    faqs: [
      {
        question: "Does a stainless-steel kitchen have to look industrial or silver?",
        answer:
          "Not at all. Only the structural skeleton and inner boxes are exposed stainless steel when you open a door. Outside shutters can be finished in warm creams, olive greens, charcoal, brushed steel, or fluted glass.",
      },
      {
        question: "Does it clang or sound loud when shutting drawers?",
        answer:
          "No. Our carcasses pair with Hettich or Häfele soft-close runners and hydraulic hinges, so doors and heavy vessel drawers close slowly and quietly instead of clanging shut.",
      },
      {
        question: "Can steel cabinets be fitted over an existing granite counter and brick platform?",
        answer:
          "Yes. We build both full free-standing steel carcass kitchens and frame-fitted shutters with pull-out steel baskets designed specifically for existing civil or kadappa platforms.",
      },
      {
        question: "How does it perform near coastal salt air in Udupi?",
        answer:
          "304-grade stainless steel forms a passive chromium-oxide layer that resists rust in coastal humidity and monsoon damp. A simple wipe with warm soapy water keeps surfaces spotless.",
      },
    ],
    enquiry: "Stainless-steel kitchen",
    whatsappMessage:
      "Hello Sahyadri Steel Studio, I would like to enquire about a stainless-steel kitchen and accessories.",
  },
  {
    slug: "glass-steel-wardrobes",
    number: "02",
    title: "Glass & Steel Wardrobes",
    kicker: "Order, behind glass",
    summary:
      "Wardrobes in glass and steel: sliding or hinged shutters, lit interiors and steel fittings that keep their line for years.",
    searchDescription:
      "Glass and steel wardrobes in Shivamogga and Udupi, with sliding or hinged shutters, lit interiors and steel fittings that never swell or warp.",
    intro:
      "Glass shutters in slim steel profiles let a wardrobe feel light, even when it fills a wall. Behind them, steel interiors are planned around what you own, and nothing swells or smells through the monsoon.",
    image: images.wardrobeGlass,
    gallery: [
      images.wardrobeBronzeGlass,
      images.wardrobeCorridor,
      images.glassShutters,
      images.wardrobeSmokedGlass,
      images.mirrorWardrobe,
      images.wardrobeFrostedGrid,
      images.wardrobeGlass,
    ],
    considerations: [
      {
        title: "Glass, your way",
        text: "Clear, tinted, frosted or fluted shutters, chosen for how much you want to see and how much light the room has.",
      },
      {
        title: "Interiors that fit you",
        text: "Long and short hanging, shelves, drawers and trays in proportions that match your wardrobe.",
      },
      {
        title: "Steel fittings",
        text: "Trouser pull-outs, tie and belt racks, and hanging rails in steel, built for daily use.",
      },
      {
        title: "Light inside",
        text: "Profile lighting that switches on with the door, so the wardrobe reads clearly at any hour.",
      },
    ],
    specs: [
      { label: "Carcass & shelves", value: "Zero-wood stainless-steel structure with wipe-clean powder-coated shelves" },
      { label: "Shutter glazing", value: "Toughened clear, bronze-tinted, smoked, frosted or fluted safety glass" },
      { label: "Tracks & hinges", value: "Aristo soft-close sliding systems and Hettich concealed hinged mechanisms" },
      { label: "Internal lighting", value: "Recessed warm-white LED profiles triggered on door opening" },
    ],
    modulesTitle: {
      lead: "Door styles &",
      emphasis: "internal hardware.",
      intro: "Choose how much is visible, how each door clears your bed, and which steel organisers sit inside.",
    },
    modules: [
      {
        title: "Fluted & bronze-tinted glass",
        subtitle: "Privacy with texture",
        text: "Softens folded stacks behind vertical fluting or warm bronze tint while letting sensor lighting glow softly through.",
        image: images.wardrobeBronzeGlass,
      },
      {
        title: "Aristo sliding systems",
        subtitle: "Built for tight clearances",
        text: "Top-hung floor-track gliding doors with cushioned soft-stop dampers so wardrobes fit narrow bedroom walkways.",
        image: images.mirrorWardrobe,
      },
      {
        title: "Full-height dressing corridors",
        subtitle: "Loft-to-floor geometry",
        text: "Continuous vertical bays integrate upper luggage lofts cleanly above everyday hanging without mismatched seams.",
        image: images.wardrobeCorridor,
      },
      {
        title: "Smoked glass & steel accessories",
        subtitle: "Tailored internal bays",
        text: "Velvet-lined jewellery trays, steel trouser pull-outs, and backlit rails arranged around sarees, shirts, and travel bags.",
        image: images.wardrobeSmokedGlass,
      },
    ],
    useCases: [
      {
        title: "Damp exterior bedroom walls during monsoons",
        context: "Malnad & coastal bedrooms",
        text: "Wardrobes backing onto rain-soaked exterior walls often breed musty mildew in engineered wood. Steel backs stay dry, neutral, and wipeable.",
      },
      {
        title: "Dedicated saree, lehenga & long-garment bays",
        context: "Family master bedrooms",
        text: "Full-drop hanging heights paired with dust-sealed gasket frames keep heirloom silks safe from silverfish and humidity.",
      },
      {
        title: "Compact rooms needing sliding or mirror fronts",
        context: "Guest & city apartment bedrooms",
        text: "Sliding mirror and tinted-glass shutters eliminate door-swing clearance while bouncing daylight deeper into the room.",
      },
    ],
    faqs: [
      {
        question: "Is glass safe for bedrooms used by children or elderly family members?",
        answer:
          "Yes. Every glass shutter uses toughened safety glass set inside full-perimeter stainless-steel or aluminium edge profiles, protecting corners and edges from direct impact.",
      },
      {
        question: "Will tinted or fluted glass show messy clothes inside?",
        answer:
          "Fluted, frosted, and dark lacquered-back glasses obscure clutter cleanly while keeping the lighter visual feel of glass. Only clear and light smoked glasses remain see-through when lit.",
      },
      {
        question: "Why steel instead of BWP plywood inside a bedroom wardrobe?",
        answer:
          "Bedroom walls adjacent to attached bathrooms or outer rain-facing walls stay humid for months. Steel never traps moisture, stops silverfish and termites completely, and carries no adhesive odour.",
      },
      {
        question: "Can you add a dressing counter or study desk beside the wardrobe?",
        answer:
          "Yes. Dressing mirrors with hidden steel cosmetic drawers, wall-hung vanity ledges, or compact study bays are fabricated in matching profiles as part of the same run.",
      },
    ],
    enquiry: "Glass & steel wardrobe",
    whatsappMessage:
      "Hello Sahyadri Steel Studio, I would like to enquire about a glass and steel wardrobe.",
  },
  {
    slug: "vanity-units",
    number: "03",
    title: "Vanity Units",
    kicker: "Made for wet rooms",
    summary:
      "Stainless-steel vanities for bathrooms and wash areas, with mirror cabinets and glass shelves.",
    searchDescription:
      "Stainless-steel vanity units for bathrooms and wash areas in Shivamogga and Udupi, with mirror cabinets and glass shelves made for water.",
    intro:
      "A bathroom is the hardest room on furniture. Our vanities are built in stainless steel, so they stand up to water and steam for years, with mirrors, glass and storage planned around your basin.",
    image: images.vanityMarble,
    gallery: [
      images.vanityBrass,
      images.vanityMarble,
      images.vanityMatteBlack,
      images.basinBlackOval,
      images.vanityGloss,
      images.vanityBlackMarble,
      images.steelTap,
      images.vanityRoundMirror,
    ],
    considerations: [
      {
        title: "Water is no problem",
        text: "Steel bodies that do not swell, peel or rot, however wet the bathroom gets.",
      },
      {
        title: "Wall-hung or floor-standing",
        text: "Wall-hung units keep the floor clear for cleaning; floor-standing ones hold more.",
      },
      {
        title: "Mirror and storage together",
        text: "Mirror cabinets, glass shelves and drawers sized for daily toiletries.",
      },
      {
        title: "Wash areas too",
        text: "Units for the dining wash basin and utility corners, matched to the rest of the home.",
      },
    ],
    specs: [
      { label: "Body construction", value: "304-grade stainless steel carcass engineered for direct splash & steam" },
      { label: "Mounting options", value: "Heavy-duty wall-hung brackets or raised floor-standing steel legs" },
      { label: "Countertops", value: "Marble, quartz, stone-effect slabs or seamless integrated basins" },
      { label: "Plumbing cutouts", value: "Factory-formed U-shaped top drawers clearing bottle traps & mixers" },
    ],
    modulesTitle: {
      lead: "Configurations built for",
      emphasis: "wet zones & wash areas.",
      intro: "From compact powder-room ledges to double-drawer master vanities and concealed mirror cabinets—sized cleanly around existing plumbing.",
    },
    modules: [
      {
        title: "Wall-hung floating vanities",
        subtitle: "Clear floor for daily mopping",
        text: "Anchored into solid masonry with concealed steel brackets so bathroom floors stay dry, accessible, and effortless to wash underneath.",
        image: images.vanityMatteBlack,
      },
      {
        title: "Double-drawer storage vanities",
        subtitle: "U-trap cutouts included",
        text: "Custom stainless U-cutouts wrap neatly around waste pipes on the upper drawer while leaving a full-depth lower drawer for towels and spares.",
        image: images.vanityMarble,
      },
      {
        title: "Recessed mirror & medicine cabinets",
        subtitle: "Toughened glass shelves",
        text: "Moisture-sealed steel mirror boxes behind hinged mirrors keep toothbrushes, skincare, and medicines neatly off the basin rim.",
        image: images.vanityRoundMirror,
      },
      {
        title: "Dining & powder wash counters",
        subtitle: "Matched to living finishes",
        text: "Open-room hand-wash counters finished in brushed brass pulls, marble slabs, or RAL colours that echo your dining crockery unit.",
        image: images.vanityBrass,
      },
      {
        title: "Vessel & wall-tap counters",
        subtitle: "Custom basin cut-outs",
        text: "Reinforced top decks handle heavy ceramic vessel bowls or under-counter basins paired with wall-mounted or deck-mounted steel taps.",
        image: images.vanityBlackMarble,
      },
      {
        title: "Gloss & matte wet-zone fronts",
        subtitle: "Non-porous wipe-down surfaces",
        text: "PU-lacquered, powder-coated, or glass-clad fronts shed soap splashes and steam condensation without edge-banding lifting over time.",
        image: images.vanityGloss,
      },
    ],
    useCases: [
      {
        title: "Indian wet bathrooms without separate dry showers",
        context: "Master & family bathrooms",
        text: "Where shower spray reaches the wash basin daily, plywood edges swell within a year. Sealed stainless-steel vanities stay tight and rust-free even with daily floor washing.",
      },
      {
        title: "Slim dining hand-wash alcoves",
        context: "Living & dining entrances",
        text: "Shallow 350–420 mm wall-hung counters keep passage widths generous while neatly hiding spare soap bottles and plumbing traps behind crisp doors.",
      },
      {
        title: "Retrofitting around completed tile & pipework",
        context: "Occupied apartments & renovations",
        text: "After inspecting existing inlet valves and floor-trap heights on site, we fabricate steel cutouts off-site so installation takes half a day with minimal noise.",
      },
    ],
    faqs: [
      {
        question: "Can a wall-hung steel vanity support heavy marble counters and ceramic basins?",
        answer:
          "Yes—provided the backing wall is solid brick, block, or RCC concrete. During site measurement we verify wall masonry and anchor heavy-duty stainless load brackets with full stone-deck reinforcement.",
      },
      {
        question: "How do drawers fit when drain pipes sit right beneath the sink?",
        answer:
          "We map your bottle-trap and angle-valve positions during measurement and form a clean U-shaped stainless recess in the upper drawer, keeping usable side pockets while giving the lower drawer full unbroken depth.",
      },
      {
        question: "Will steam from hot water or hard water stains damage the outer colour?",
        answer:
          "Our powder-coat and PU lacquer finishes seal the steel against steam and splashes. Hard-water spots wipe clean with a soft microfibre cloth and mild soap—no peeling edge-banding to catch moisture.",
      },
      {
        question: "Do you supply the basin, tap, or mirror, or integrate what we buy?",
        answer:
          "Both work. We can integrate basins and mixers you have already selected (we simply inspect their cut-out templates before fabrication) or pair your vanity with partner fittings and custom mirror cabinets.",
      },
    ],
    enquiry: "Vanity unit",
    whatsappMessage:
      "Hello Sahyadri Steel Studio, I would like to enquire about a vanity unit.",
  },
  {
    slug: "full-home-interiors",
    number: "04",
    title: "Full-Home Interiors",
    kicker: "One team, every room",
    summary:
      "Complete interiors in steel and glass, from the kitchen to the bedrooms, planned as one.",
    searchDescription:
      "Full-home interiors in steel and glass in Shivamogga and Udupi: kitchen, wardrobes, vanities and living units, designed together by one team.",
    intro:
      "When you are building or renovating a whole home, we can take on every room: kitchen, wardrobes, vanities, and the TV, crockery and storage units between them, in one consistent language of steel and glass.",
    image: images.fullHome,
    gallery: [
      images.fullHome,
      images.homeMarbleLiving,
      images.homeCharcoalIsland,
      images.wardrobeBronzeGlass,
      images.homeWhiteOpenPlan,
      images.vanityBlackMarble,
      images.kitchenGrey,
      images.mirrorWardrobe,
    ],
    considerations: [
      {
        title: "Planned together",
        text: "One layout for the whole home, so storage, finishes and lighting carry from room to room.",
      },
      {
        title: "Living and dining units",
        text: "TV units, crockery units and storage walls in steel and glass, designed alongside the rest.",
      },
      {
        title: "One point of contact",
        text: "A single team from first measurement to final installation.",
      },
      {
        title: "Built to last",
        text: "The same no-wood approach throughout, for interiors that handle Karnataka's monsoons.",
      },
    ],
    specs: [
      { label: "Scope covered", value: "Kitchen, utility, bedrooms, dining crockery, TV & living units, vanities & foyer storage" },
      { label: "Unified material palette", value: "Coordinated RAL colours, brushed steel, fluted/tinted glass & stone tops across every room" },
      { label: "Hardware ecosystem", value: "Consistent Hettich, Häfele & Aristo soft-close motion and handle profiles home-wide" },
      { label: "Schedule & team", value: "Single design lead, phased site measurement, off-site steel production & coordinated room handover" },
    ],
    modulesTitle: {
      lead: "Every room, in",
      emphasis: "one coordinated build.",
      intro: "No split contractors between kitchen and bedrooms—we fabricate your fixed joinery together so finishes, hardware tolerances, and lighting align room to room.",
    },
    modules: [
      {
        title: "Kitchen & wet utility",
        subtitle: "Heart of daily workflow",
        text: "Base baskets, tall pantry units, and adjacent utility sink cabinets engineered as one waterproof steel zone.",
        image: images.kitchenSteel,
      },
      {
        title: "Living room TV & media walls",
        subtitle: "Zero-sag steel consoles",
        text: "Floating wall consoles, concealed cable channels, and glass-fronted display alcoves that never bow under heavy screens or amplifiers.",
        image: images.homeWhiteOpenPlan,
      },
      {
        title: "Dining crockery & bar cabinets",
        subtitle: "Lit glass display",
        text: "Fluted or bronze-glass shutters with adjustable steel shelves and warm cabinet lighting matching the nearby kitchen.",
        image: images.homeCharcoalIsland,
      },
      {
        title: "Bedroom wardrobes & dressers",
        subtitle: "Master, kids & guest rooms",
        text: "Floor-to-loft steel wardrobes, bedside consoles, and dressing bays tailored separately for each family member's clothing.",
        image: images.wardrobeGlass,
      },
      {
        title: "Bath & dining vanities",
        subtitle: "Moisture-proof continuity",
        text: "Matched wall-hung vanities and mirror cabinets built on the same schedule so bathrooms carry the home's exact palette.",
        image: images.vanityBlackMarble,
      },
      {
        title: "Foyer shoe benches & passage storage",
        subtitle: "Ventilated entry joinery",
        text: "Slotted steel shoe cabinets, broom closets, and linen tallboys tucked cleanly into corridors without blocking movement.",
        image: images.homeMarbleLiving,
      },
    ],
    useCases: [
      {
        title: "New independent houses & 2BHK / 3BHK builds",
        context: "Shivamogga, Sagar, Udupi & Manipal",
        text: "Instead of managing separate carpenters, glass vendors, and hardware dealers for six months, one women-led studio coordinates elevations, electrical points, finishes, and installation.",
      },
      {
        title: "Families renovating occupied homes quickly",
        context: "Minimal dust & noise on site",
        text: "Because carcasses and painted fronts are fabricated off-site in steel rather than sawn inside bedrooms, site assembly runs cleanly without weeks of wood dust.",
      },
      {
        title: "Coastal or holiday homes locked during monsoons",
        context: "Seasonal & NRI homeowners",
        text: "Homes closed through heavy rainy spells never suffer cupboard fungus, termite trails, or swollen hinges when the family returns.",
      },
    ],
    faqs: [
      {
        question: "Do full-home steel interiors feel cold compared to wood?",
        answer:
          "Not when designed thoughtfully. We pair warm-toned RAL ivories and bronzes, stone-effect textures, fluted glass, marble tops, and warm 3000K cabinet lighting so rooms feel calm and residential.",
      },
      {
        question: "Can living units, crockery cabinets, and wardrobes use different finishes in one home?",
        answer:
          "Yes. During finish selection we build a single home sample board—for example bronze-tinted glass in the foyer, warm cream in bedrooms, and matte charcoal in the kitchen—so rooms feel distinct yet related.",
      },
      {
        question: "When should we engage Sahyadri Steel Studio during home construction?",
        answer:
          "Ideally right before electrical and plumbing rough-ins so we can mark hob, chimney, oven, mirror light, and wardrobe sensor points. Final production measurements happen once plaster and dado tiles are finished.",
      },
      {
        question: "Can we phase rooms—for instance kitchen and wardrobes first, living and guest rooms later?",
        answer:
          "Yes. Because your design drawings and RAL finish codes stay archived with our Shivamogga and Udupi teams, you can complete priority rooms first and add matched units cleanly later.",
      },
    ],
    enquiry: "Full-home interiors",
    whatsappMessage:
      "Hello Sahyadri Steel Studio, I would like to enquire about interiors for my whole home.",
  },
];
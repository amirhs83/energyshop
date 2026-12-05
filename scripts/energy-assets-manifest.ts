/**
 * Energy assets manifest — every generated file has a defined slot.
 * Prompt style follows the master prompt:
 *  - banners: navy palette (#293A65 / #3F6687 / #A7D1DD), subject left half,
 *    clean right space, NO text, no watermark.
 *  - products: catalog photo, white background, recognizable subject, soft shadow.
 *  - stories: one readable subject centered in a circle crop.
 *  - blog: realistic editorial photos, no fake text on plates/displays.
 */

export type AssetKind = "product" | "story" | "category" | "blog" | "banner" | "double";

export interface AssetItem {
  name: string;
  kind: AssetKind;
  size: "1024x1024" | "1152x864" | "1440x720";
  prompt: string;
}

const catalog = (subject: string) =>
  `${subject}, e-commerce catalog product photo, pure white background, soft contact shadow, clean sharp edges, studio lighting, centered composition, three-quarter view, no text, no letters, no watermark, high quality`;

const story = (subject: string) =>
  `${subject}, one single recognizable subject perfectly centered on pure white background, soft shadow, minimal clean studio photo, readable at small circular crop size, no text, no watermark`;

const category = (subject: string) =>
  `${subject}, small bright product photo, pure white background, soft shadow, centered, clean edges, no text, no watermark`;

const editorial = (subject: string) =>
  `${subject}, realistic professional editorial photography, natural colors, sharp focus on the main subject, shallow depth of field background, no text overlay, no letters, no watermark, high quality`;

const bannerBase = (subject: string, extra = "") =>
  `horizontal e-commerce campaign banner, unified dark navy background color #293A65 with subtle faint graphic details, soft studio light, short contact shadow, ${subject}, product cluster placed in the left half of the frame, clean empty background space in the center-right half, ${extra} no text, no letters, no words, no watermark, high quality`;

export const ASSETS: AssetItem[] = [
  /* ---------- BANNERS (textless, composed later) ---------- */
  {
    name: "banner-hero1-solar",
    kind: "banner",
    size: "1440x736",
    prompt: bannerBase(
      "a large monocrystalline photovoltaic solar panel with a regular grid of cells standing behind a white wall-mounted solar inverter, three-quarter view",
      "steel blue and light blue accent tones,"
    ),
  },
  {
    name: "banner-hero2-backup",
    kind: "banner",
    size: "1440x736",
    prompt: bannerBase(
      "a standby diesel generator inside a closed metal canopy enclosure, three-quarter view, industrial equipment photography",
      "steel blue and light blue accent tones,"
    ),
  },
  {
    name: "banner-hero3-climate",
    kind: "banner",
    size: "1440x736",
    prompt: bannerBase(
      "an outdoor unit of an air-to-water heat pump with a large fan grille next to a modern white fan-coil indoor unit, three-quarter view",
      "steel blue and light blue accent tones,"
    ),
  },
  {
    name: "banner-double1-generator",
    kind: "double",
    size: "1440x736",
    prompt:
      "e-commerce middle banner, plain solid dark navy studio backdrop, a modern standby diesel generator with closed metal canopy enclosure seen from a three-quarter angle placed on the left portion of the frame, soft studio light, short contact shadow, absolutely plain empty background on the right portion, no vehicles, no cars, no text, no letters, no numbers, no words, no labels on the equipment, no watermark, clean minimal product photography, high quality",
  },
  {
    name: "banner-double1-generator-v2",
    kind: "double",
    size: "1440x736",
    prompt:
      "e-commerce middle banner, plain solid dark navy studio backdrop, a modern standby diesel generator with closed metal canopy enclosure seen from a three-quarter angle placed on the left portion of the frame, soft studio light, short contact shadow, absolutely plain empty background on the right portion, no vehicles, no cars, no text, no letters, no numbers, no words, no labels on the equipment, no watermark, clean minimal product photography, high quality",
  },
  {
    name: "banner-double2-pump",
    kind: "double",
    size: "1440x736",
    prompt:
      "e-commerce middle banner, unified dark navy background color #293A65, an electric water pump with an attached solar charge controller box seen from a three-quarter angle occupying the left portion, same visual scale as a large automotive banner subject, soft studio light, short contact shadow, right side left clean and empty, no text, no letters, no watermark, high quality",
  },

  /* ---------- STORIES (14) ---------- */
  { name: "story-panel", kind: "story", size: "1024x1024", prompt: story("a monocrystalline photovoltaic solar panel with visible cell grid, seen at a slight three-quarter angle") },
  { name: "story-inverter", kind: "story", size: "1024x1024", prompt: story("a white wall-mounted solar inverter box with a small display and ventilation fins") },
  { name: "story-battery", kind: "story", size: "1024x1024", prompt: story("a modern lithium battery energy storage module, tall rectangular white casing with terminals") },
  { name: "story-ups", kind: "story", size: "1024x1024", prompt: story("a black tower UPS uninterruptible power supply with a small status panel") },
  { name: "story-portable-generator", kind: "story", size: "1024x1024", prompt: story("a portable gasoline inverter generator with an open tubular frame and pull starter") },
  { name: "story-diesel-genset", kind: "story", size: "1024x1024", prompt: story("an industrial diesel generator set inside a closed canopy enclosure with lifting points") },
  { name: "story-water-pump", kind: "story", size: "1024x1024", prompt: story("an electric centrifugal water pump with a metal impeller housing and motor") },
  { name: "story-heat-pump", kind: "story", size: "1024x1024", prompt: story("an air-to-water heat pump outdoor unit with a large round fan grille") },
  { name: "story-ventilation", kind: "story", size: "1024x1024", prompt: story("an industrial ventilation axial fan unit with protective grille") },
  { name: "story-energy-monitor", kind: "story", size: "1024x1024", prompt: story("a digital energy meter with an LCD display and connection terminals") },
  { name: "story-industrial-power", kind: "story", size: "1024x1024", prompt: story("an open industrial electrical control panel with rows of circuit breakers") },
  { name: "story-oil-gas", kind: "story", size: "1024x1024", prompt: story("an industrial steel valve with a round pressure gauge mounted on top") },
  { name: "story-wind-turbine", kind: "story", size: "1024x1024", prompt: story("a small domestic wind turbine with three blades, product photo on white background") },
  { name: "story-install-kit", kind: "story", size: "1024x1024", prompt: story("a kit of solar mounting accessories: aluminum mounting rail, mid clamp, end clamp and roof hooks arranged together") },

  /* ---------- CATEGORIES (10) ---------- */
  { name: "cat-solar", kind: "category", size: "1024x1024", prompt: category("a compact photovoltaic solar panel standing at an angle") },
  { name: "cat-storage-ups", kind: "category", size: "1024x1024", prompt: category("a tower UPS unit next to a lithium battery module") },
  { name: "cat-portable-generator", kind: "category", size: "1024x1024", prompt: category("a small portable gasoline generator in an open frame") },
  { name: "cat-diesel-genset", kind: "category", size: "1024x1024", prompt: category("a compact diesel generator with closed canopy enclosure") },
  { name: "cat-climate", kind: "category", size: "1024x1024", prompt: category("a heat pump outdoor unit with fan grille") },
  { name: "cat-pump", kind: "category", size: "1024x1024", prompt: category("a clean electric water pump with stainless steel housing") },
  { name: "cat-industrial-power", kind: "category", size: "1024x1024", prompt: category("an industrial electrical distribution cabinet with breakers") },
  { name: "cat-oil-gas", kind: "category", size: "1024x1024", prompt: category("an industrial steel ball valve with flanged ends") },
  { name: "cat-wind", kind: "category", size: "1024x1024", prompt: category("a small wind turbine with three blades") },
  { name: "cat-monitoring", kind: "category", size: "1024x1024", prompt: category("a digital energy meter with clear LCD display") },

  /* ---------- PRODUCTS: solar family (S03) ---------- */
  { name: "p-panel-550w", kind: "product", size: "1024x1024", prompt: catalog("a large monocrystalline photovoltaic solar panel with dark blue cell grid and silver aluminum frame, standing at a slight angle") },
  { name: "p-inverter-ongrid-5kw", kind: "product", size: "1024x1024", prompt: catalog("a white wall-mounted grid-tie solar inverter with small LCD display and cooling fins") },
  { name: "p-inverter-hybrid-8kw", kind: "product", size: "1024x1024", prompt: catalog("a dark gray hybrid solar inverter with color display, front ventilation grille and terminal covers") },
  { name: "p-mppt-60a", kind: "product", size: "1024x1024", prompt: catalog("a small blue solar charge controller with LCD screen and heat sink fins") },
  { name: "p-combiner-box", kind: "product", size: "1024x1024", prompt: catalog("a gray plastic solar DC combiner box with circuit breakers visible behind an open cover") },
  { name: "p-dc-disconnect", kind: "product", size: "1024x1024", prompt: catalog("a red rotary DC disconnect switch with a yellow rotary handle on a dark base") },
  { name: "p-cable-solar-6mm", kind: "product", size: "1024x1024", prompt: catalog("a coiled black solar DC cable with one end showing bare copper strands") },
  { name: "p-connector-mc4", kind: "product", size: "1024x1024", prompt: catalog("a pair of black MC4 solar connectors, male and female, waterproof locking couplers") },
  { name: "p-mounting-rail", kind: "product", size: "1024x1024", prompt: catalog("a silver anodized aluminum solar mounting rail with T-slots, seen diagonally") },
  { name: "p-cable-tie", kind: "product", size: "1024x1024", prompt: catalog("a bundle of black nylon cable ties with UV resistant coating") },

  /* ---------- PRODUCTS: inverter & storage family (S05) ---------- */
  { name: "p-inverter-offgrid-3kw", kind: "product", size: "1024x1024", prompt: catalog("a compact off-grid power inverter with display, blue terminal covers and a small cooling fan") },
  { name: "p-ups-online-6kva", kind: "product", size: "1024x1024", prompt: catalog("a black tower UPS uninterruptible power supply with LCD panel and battery status LEDs") },
  { name: "p-ups-line-1kva", kind: "product", size: "1024x1024", prompt: catalog("a small gray tower UPS for home use with two AC outlets on the front") },
  { name: "p-battery-lifepo4-100ah", kind: "product", size: "1024x1024", prompt: catalog("a white lithium LiFePO4 battery box with terminals on top and a small Bluetooth indicator") },
  { name: "p-battery-gel-200ah", kind: "product", size: "1024x1024", prompt: catalog("a heavy black gel deep-cycle battery with two terminal posts, industrial look") },
  { name: "p-rack-19inch", kind: "product", size: "1024x1024", prompt: catalog("a black 19-inch metal server rack cabinet for batteries with perforated door") },
  { name: "p-battery-cable", kind: "product", size: "1024x1024", prompt: catalog("a pair of short red and black battery cables with copper ring terminals") },
  { name: "p-battery-stand", kind: "product", size: "1024x1024", prompt: catalog("a black metal floor stand for UPS batteries with two shelves") },

  /* ---------- PRODUCTS: S07 group 1 — consumption monitoring ---------- */
  { name: "p-meter-3ph", kind: "product", size: "1024x1024", prompt: catalog("a three-phase digital energy meter on a DIN rail with LCD display") },
  { name: "p-powermeter", kind: "product", size: "1024x1024", prompt: catalog("a panel-mounted digital power meter with a rectangular display and buttons") },
  { name: "p-ct-transformer", kind: "product", size: "1024x1024", prompt: catalog("a split-core current transformer clamp with a short cable and connector") },
  { name: "p-datalogger", kind: "product", size: "1024x1024", prompt: catalog("a compact industrial data logger device with small screen and several ports") },

  /* ---------- PRODUCTS: S07 group 2 — pumps & pressure ---------- */
  { name: "p-pump-submersible-4", kind: "product", size: "1024x1024", prompt: catalog("a stainless steel 4-inch submersible well pump, long cylindrical body with discharge outlet on top") },
  { name: "p-pump-surface", kind: "product", size: "1024x1024", prompt: catalog("a surface mounted centrifugal water pump with cast iron housing and electric motor") },
  { name: "p-pressure-controller", kind: "product", size: "1024x1024", prompt: catalog("an electronic water pump pressure controller with digital display and plumbing fittings") },
  { name: "p-float-switch", kind: "product", size: "1024x1024", prompt: catalog("a float switch for water tanks, sealed plastic float with three-wire cable") },

  /* ---------- PRODUCTS: S07 group 3 — switchboard equipment ---------- */
  { name: "p-mcb-32a", kind: "product", size: "1024x1024", prompt: catalog("a white miniature circuit breaker MCB on DIN rail with lever and terminal screws") },
  { name: "p-contactor-40a", kind: "product", size: "1024x1024", prompt: catalog("a black three-phase electrical contactor with visible terminals and coil label area") },
  { name: "p-relay-module", kind: "product", size: "1024x1024", prompt: catalog("a transparent housing industrial relay module with visible copper coil on a socket base") },
  { name: "p-fuse-cartridge", kind: "product", size: "1024x1024", prompt: catalog("a set of ceramic cylindrical fuse cartridges with metal end caps") },

  /* ---------- PRODUCTS: S07 group 4 — instrumentation ---------- */
  { name: "p-pressure-gauge", kind: "product", size: "1024x1024", prompt: catalog("a round industrial pressure gauge with a large clear dial and brass threaded connector") },
  { name: "p-clamp-meter", kind: "product", size: "1024x1024", prompt: catalog("a yellow and black clamp multimeter with open clamp jaw") },
  { name: "p-pressure-transmitter", kind: "product", size: "1024x1024", prompt: catalog("a stainless steel pressure transmitter sensor with hex body, threaded tip and cable gland") },
  { name: "p-industrial-thermometer", kind: "product", size: "1024x1024", prompt: catalog("an industrial bimetal dial thermometer with a long stem and round bezel") },

  /* ---------- PRODUCTS: S08 install & maintenance extras ---------- */
  { name: "p-terminal-block", kind: "product", size: "1024x1024", prompt: catalog("a row of gray DIN rail terminal blocks with screw connections") },
  { name: "p-busbar", kind: "product", size: "1024x1024", prompt: catalog("a copper electrical busbar comb with multiple terminal pins") },
  { name: "p-plug-socket", kind: "product", size: "1024x1024", prompt: catalog("a pair of industrial solar cable plug and socket connectors with locking collars") },
  { name: "p-junction-box", kind: "product", size: "1024x1024", prompt: catalog("a gray IP65 junction box with cable glands and snap lid") },
  { name: "p-tool-belt", kind: "product", size: "1024x1024", prompt: catalog("a professional electrician tool pouch belt with several pockets") },

  /* ---------- PRODUCTS: S09 backup power ---------- */
  { name: "p-portable-gen-3kva", kind: "product", size: "1024x1024", prompt: catalog("a compact portable gasoline generator in an open tubular frame with wheels") },
  { name: "p-portable-gen-5kva", kind: "product", size: "1024x1024", prompt: catalog("a larger portable gasoline generator with a fuel tank on top and control panel") },
  { name: "p-genset-10kva", kind: "product", size: "1024x1024", prompt: catalog("a small diesel generator set in a closed soundproof canopy with handles") },
  { name: "p-ups-online-10kva", kind: "product", size: "1024x1024", prompt: catalog("a tall black online double-conversion UPS tower with display and ventilation grilles") },
  { name: "p-battery-charger", kind: "product", size: "1024x1024", prompt: catalog("a bench industrial battery charger with analog meter and control knobs") },
  { name: "p-starter-battery", kind: "product", size: "1024x1024", prompt: catalog("a black starter battery with two terminal posts and a carrying handle") },
  { name: "p-ats-panel", kind: "product", size: "1024x1024", prompt: catalog("a metal automatic transfer switch cabinet with selector handle and indicator lamps") },
  { name: "p-transfer-board", kind: "product", size: "1024x1024", prompt: catalog("an open electrical transfer switchboard with three switches and wiring rails") },
  { name: "p-stabilizer-5kva", kind: "product", size: "1024x1024", prompt: catalog("a gray voltage stabilizer box with a display showing output voltage") },
  { name: "p-exhaust-kit", kind: "product", size: "1024x1024", prompt: catalog("a flexible metal exhaust pipe kit for a generator with clamps and silencer") },

  /* ---------- PRODUCTS: S10 heating & cooling ---------- */
  { name: "p-heatpump-12kw", kind: "product", size: "1024x1024", prompt: catalog("a large air-to-water heat pump outdoor unit with two round fans behind protective grilles") },
  { name: "p-fancoil-ceiling", kind: "product", size: "1024x1024", prompt: catalog("a rectangular ceiling fan-coil unit casing with visible coil fins and drainage tray") },
  { name: "p-thermostat-smart", kind: "product", size: "1024x1024", prompt: catalog("a round smart wall thermostat with a circular temperature dial display") },
  { name: "p-pump-circulator", kind: "product", size: "1024x1024", prompt: catalog("a compact wet-rotor hot water circulation pump with inline body and speed switch box") },
  { name: "p-indoor-unit-split", kind: "product", size: "1024x1024", prompt: catalog("a white wall-mounted split air conditioner indoor unit with horizontal louvers") },
  { name: "p-drain-pump", kind: "product", size: "1024x1024", prompt: catalog("a small plastic condensate drain pump box with hose fittings and reservoir tank") },
  { name: "p-copper-pipe", kind: "product", size: "1024x1024", prompt: catalog("a coil of insulated copper refrigeration pipe with white insulation sheath") },
  { name: "p-coil-double", kind: "product", size: "1024x1024", prompt: catalog("a stainless steel double-wall heat exchanger coil with pipe connections") },

  /* ---------- PRODUCTS: S11 power supply (large subjects) ---------- */
  { name: "p-genset-50kva", kind: "product", size: "1024x1024", prompt: catalog("a mid-size industrial diesel generator set in a large canopy enclosure with silencer and control panel") },
  { name: "p-genset-100kva", kind: "product", size: "1024x1024", prompt: catalog("a large industrial diesel generator with canopy enclosure, radiator grille and lifting eyes") },
  { name: "p-genset-controller", kind: "product", size: "1024x1024", prompt: catalog("an industrial generator control module with LCD screen, buttons and status LEDs in a metal bezel") },
  { name: "p-distribution-board", kind: "product", size: "1024x1024", prompt: catalog("a wall-mounted industrial power distribution board with rows of mounted circuit breakers") },
  { name: "p-industrial-fusebox", kind: "product", size: "1024x1024", prompt: catalog("a metal industrial fuse box with hinged door and mounted fuse holders") },
  { name: "p-isolation-transformer", kind: "product", size: "1024x1024", prompt: catalog("a gray isolation transformer with winding terminals and laminated core visible behind a grill") },
  { name: "p-industrial-ups", kind: "product", size: "1024x1024", prompt: catalog("a large industrial UPS cabinet with front display panel and ventilation louvers") },

  /* ---------- PRODUCTS: S12 oil & gas ---------- */
  { name: "p-valve-globe", kind: "product", size: "1024x1024", prompt: catalog("an industrial cast steel globe valve with a round handwheel and flanged ends") },
  { name: "p-valve-ball", kind: "product", size: "1024x1024", prompt: catalog("a stainless steel industrial ball valve with a lever handle and threaded ends") },
  { name: "p-flowmeter", kind: "product", size: "1024x1024", prompt: catalog("an industrial flow meter device with a vertical metal body and a digital indicator head") },
  { name: "p-flange-fittings", kind: "product", size: "1024x1024", prompt: catalog("a set of steel pipe flange fittings with bolt holes stacked together") },
  { name: "p-valve-check", kind: "product", size: "1024x1024", prompt: catalog("a brass industrial check valve with threaded ends and a stamped metal body") },
  { name: "p-manifold-kit", kind: "product", size: "1024x1024", prompt: catalog("a stainless steel instrument manifold valve block with three small handles") },
  { name: "p-valve-solenoid", kind: "product", size: "1024x1024", prompt: catalog("a brass solenoid valve with a black electrical coil on top") },
  { name: "p-pressure-switch", kind: "product", size: "1024x1024", prompt: catalog("an industrial pressure switch with an adjustable gray housing and threaded sensor base") },
  { name: "p-industrial-filter", kind: "product", size: "1024x1024", prompt: catalog("an industrial inline pipeline filter housing with a removable bowl and drain plug") },

  /* ---------- PRODUCTS: S13 pumps & water supply ---------- */
  { name: "p-pump-jet", kind: "product", size: "1024x1024", prompt: catalog("a jet self-priming water pump with cast iron pump body mounted on an electric motor") },
  { name: "p-pump-self-priming", kind: "product", size: "1024x1024", prompt: catalog("a stainless steel self-priming pump with a transparent filling cap") },
  { name: "p-pump-sump", kind: "product", size: "1024x1024", prompt: catalog("a plastic sump drainage pump with a wide base strainer and carrying handle") },
  { name: "p-pump-booster", kind: "product", size: "1024x1024", prompt: catalog("a booster pump set with a vertical pump mounted on a horizontal pressure tank base") },
  { name: "p-tank-expansion", kind: "product", size: "1024x1024", prompt: catalog("a red expansion pressure tank for heating systems with a valve nipple on top") },
  { name: "p-hose-suction", kind: "product", size: "1024x1024", prompt: catalog("a reinforced ribbed suction hose coil for water pumps with a brass connector") },

  /* ---------- PRODUCTS: S14 measurement ---------- */
  { name: "p-meter-1ph", kind: "product", size: "1024x1024", prompt: catalog("a single-phase digital energy meter on DIN rail with pulse LED and display") },
  { name: "p-multimeter", kind: "product", size: "1024x1024", prompt: catalog("a digital handheld multimeter with rotary selector and yellow rubber holster") },
  { name: "p-shunt-resistor", kind: "product", size: "1024x1024", prompt: catalog("a metal electrical shunt resistor bar with brass terminal blocks") },

  /* ---------- BLOG (12 editorial) ---------- */
  { name: "blog-inverter-specs", kind: "blog", size: "1152x864", prompt: editorial("a close view of a mounted solar inverter on a garage wall with tidy cable routing, a person reading its label area") },
  { name: "blog-generator-power", kind: "blog", size: "1152x864", prompt: editorial("the nameplate area and engine body of an open-frame generator in a workshop, macro focus on the metal housing") },
  { name: "blog-pump-flow", kind: "blog", size: "1152x864", prompt: editorial("a small agricultural pumping station with pipes, valves and a pump set beside a water source") },
  { name: "blog-lifepo4", kind: "blog", size: "1152x864", prompt: editorial("two white lithium battery modules side by side on a concrete floor of a clean utility room") },
  { name: "blog-mono-panel", kind: "blog", size: "1152x864", prompt: editorial("an extreme close-up of a monocrystalline solar panel surface showing the cell grid and busbars reflecting sky") },
  { name: "blog-panel-board", kind: "blog", size: "1152x864", prompt: editorial("a tidy industrial electrical panel with neat rows of breakers and labeled wiring") },
  { name: "blog-heatpump-vs-ac", kind: "blog", size: "1152x864", prompt: editorial("an air-to-water heat pump outdoor unit installed beside a house wall on a rainy day") },
  { name: "blog-roof-install", kind: "blog", size: "1152x864", prompt: editorial("installers mounting solar panels on a tiled pitched roof, rails and clamps visible") },
  { name: "blog-solar-cable", kind: "blog", size: "1152x864", prompt: editorial("hands of an electrician stripping a red solar DC cable with a crimper on a workbench") },
  { name: "blog-smart-meter", kind: "blog", size: "1152x864", prompt: editorial("a smart energy meter with a lit display mounted on a utility room wall") },
  { name: "blog-genset-service", kind: "blog", size: "1152x864", prompt: editorial("a technician performing maintenance on an open canopy generator, tools and oil filter nearby") },
  { name: "blog-home-backup", kind: "blog", size: "1152x864", prompt: editorial("a home backup power corner with a UPS tower, battery module and labeled switch panel") },

  {
    name: "plate-hero1-solar",
    kind: "banner",
    size: "1440x736",
    prompt:
      "wide studio photograph, plain solid dark navy backdrop, a large monocrystalline photovoltaic solar panel with a regular cell grid standing behind a white wall-mounted solar inverter, both products seen from a three-quarter view and placed together on the left third of the frame, the right two thirds completely plain empty navy backdrop, soft studio light, short contact shadow, no vehicles, no text, no letters, no numbers, no words, no labels, no watermark, clean minimal product photography, high quality",
  },
  {
    name: "plate-hero2-backup",
    kind: "banner",
    size: "1440x736",
    prompt:
      "wide studio photograph, plain solid dark navy backdrop, a standby diesel generator inside a closed metal canopy enclosure, seen from a three-quarter view and placed on the left third of the frame, the right two thirds completely plain empty navy backdrop, soft studio light, short contact shadow, no vehicles, no text, no letters, no numbers, no words, no labels on the equipment, no watermark, clean minimal product photography, high quality",
  },
  {
    name: "plate-hero3-climate",
    kind: "banner",
    size: "1440x736",
    prompt:
      "wide studio photograph, plain solid dark navy backdrop, an air-to-water heat pump outdoor unit with a large round fan grille beside a white rectangular fan-coil indoor unit, both products seen from a three-quarter view and placed together on the left third of the frame, the right two thirds completely plain empty navy backdrop, soft studio light, short contact shadow, no vehicles, no text, no letters, no numbers, no words, no labels, no watermark, clean minimal product photography, high quality",
  },
];

/* SVG assets are generated separately (logo, favicon, thin-strip banners,
 * controller mini-banners, badges, avatars, brand tiles) — never by the
 * image model, per master prompt rules. */

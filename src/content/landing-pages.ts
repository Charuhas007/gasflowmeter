/**
 * Content for the gas-type, application and hub landing pages.
 *
 * Editorial rules (E-E-A-T):
 *  - Brand is always "Manas Microsystems" (legal name: Manas Microsystems Pvt. Ltd.).
 *  - Manas product facts (line size, accuracy, outputs, ratings) are only the ones
 *    already published on the product pages. Where a figure is not published here,
 *    the copy tells the reader to confirm it with Manas engineers rather than guessing.
 *  - General engineering statements follow public standards (named in `references`).
 *  - Content is original wording; competitor sites were used only to decide which
 *    topics a buyer expects to see covered.
 */

export const SITE_URL = 'https://gasflowmeter.net';
export const BRAND = 'Manas Microsystems';
export const LEGAL_NAME = 'Manas Microsystems Pvt. Ltd.';
export const REVIEWED_BY = 'Manas Microsystems';
export const LAST_REVIEWED = '2026-12-05';
export const LAST_REVIEWED_LABEL = '5 December 2026';

export type Table = { caption?: string; head: string[]; rows: string[][] };

export type Section = {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: Table;
  callout?: { title: string; text: string };
};

export type ProductRef = { name: string; href: string; why: string };
export type Card = { title: string; text: string; href: string; image?: string; imageAlt?: string };

export type PageContent = {
  path: string;
  /** <title> — keep under ~60 characters */
  title: string;
  /** meta description — 140–160 characters */
  description: string;
  keywords: string[];
  kicker: string;
  h1: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  quickAnswer: { question: string; answer: string };
  sections: Section[];
  cardsHeading?: string;
  cards?: Card[];
  products?: ProductRef[];
  checklistHeading?: string;
  checklist?: string[];
  faqs: { question: string; answer: string }[];
  references: string[];
  related: { label: string; href: string }[];
  breadcrumb: { label: string; href?: string }[];
};

/* ------------------------------------------------------------------ */
/*  Shared product references                                          */
/* ------------------------------------------------------------------ */

const SCIROCCO_1000: ProductRef = {
  name: 'Scirocco 1000 inline thermal mass flow meter',
  href: '/products/thermal-mass-flow-meter',
  why: 'Inline body for line sizes DN15 to DN200, with pulse, mA and RS485 outputs. Best where the line can be shut down once for installation.',
};

const SCIROCCO_2000: ProductRef = {
  name: 'Scirocco 2000 insertion type thermal mass flow meter',
  href: '/products/insertion-type-thermal-mass-flow-meter',
  why: 'Insertion probe for DN25 to DN600 lines, up to 16 bar and 0 to 100 °C, with an IP66 transmitter. One probe style covers many pipe sizes.',
};

const AIR_METER: ProductRef = {
  name: 'Air flow meter for compressed air',
  href: '/products/air-flow-meter',
  why: 'Thermal mass air flow meter with pulse, mA and RS485 outputs and optional wireless readings, aimed at consumption monitoring and leak checks.',
};

const COMPACT_GAS: ProductRef = {
  name: 'Compact gas flow meter (differential pressure, density compensated)',
  href: '/products/gas-flow-meter',
  why: 'Orifice-based system with online pressure and temperature compensation, SS 316 flow element, line sizes 1 to 8 inch and MODBUS RTU. Published for biogas, LPG, natural gas, CNG and compressed air.',
};

const STEAM_METER: ProductRef = {
  name: 'SFMc-150 steam flow meter',
  href: '/products/steam-flow-meter',
  why: 'Differential pressure system with online density compensation for saturated and superheated steam, designed to BS 1042 / ISO 5167, with MODBUS RTU and data logging.',
};

/* ------------------------------------------------------------------ */
/*  Pages                                                              */
/* ------------------------------------------------------------------ */

export const PAGES: Record<string, PageContent> = {
  /* ================================================================ */
  /*  HUB: /products                                                   */
  /* ================================================================ */
  'products': {
    path: '/products',
    title: 'Gas, Air & Steam Flow Meters | Manas Microsystems',
    description:
      'Thermal mass, insertion, compact gas and steam flow meters made in Pune, India by Manas Microsystems. Compare models and choose by gas, pipe size and process.',
    keywords: [
      'flow meter manufacturer in India',
      'thermal mass flow meter',
      'gas flow meter',
      'air flow meter',
      'steam flow meter',
      'Manas Microsystems',
    ],
    kicker: 'Product range',
    h1: 'Flow Meters for Gas, Air and Steam',
    intro:
      'Manas Microsystems designs and builds thermal mass flow meters, insertion probes, compact differential-pressure gas meters and steam flow systems at its plant in Bhosari, Pune. This page helps you pick the right family before you open a datasheet.',
    heroImage: '/images/thermal-mass-flow-meter-process-plant-manifold.jpg',
    heroImageAlt: 'Thermal mass flow meters installed on an industrial process plant manifold',
    quickAnswer: {
      question: 'Which flow meter should I choose for my gas line?',
      answer:
        'For clean, dry gas and compressed air, a thermal mass flow meter measures mass flow directly and suits wide flow ranges. For steam, or for gases where density compensation is preferred, a differential-pressure system with online pressure and temperature compensation is the better fit. Pipe size, gas composition, pressure and moisture decide the final choice.',
    },
    sections: [
      {
        id: 'how-to-choose',
        heading: 'How to choose between the Manas families',
        paragraphs: [
          'Start with the medium, then the pipe. Thermal mass meters respond to the heat a flowing gas carries away from a heated sensor, so they read mass flow without a separate pressure or temperature input. Differential-pressure meters read the pressure drop across a flow element and need density compensation, which our compact gas and steam systems provide online.',
        ],
        table: {
          caption: 'Quick selection guide (details are on each product page)',
          head: ['If you need', 'Look at', 'Why'],
          rows: [
            ['Clean, dry gas in lines up to DN200, one-time shutdown for fitting', 'Scirocco 1000 inline', 'Direct mass flow, pulse / mA / RS485 outputs'],
            ['Larger ducts or pipes, or fitting with minimal rework', 'Scirocco 2000 insertion', 'DN25 to DN600 with one probe style'],
            ['Compressed air consumption and leakage monitoring', 'Air flow meter', 'Built around plant air audits'],
            ['Biogas, LPG, natural gas or CNG with density compensation', 'Compact gas flow meter', 'DP element with online P and T compensation'],
            ['Saturated or superheated steam', 'SFMc-150 steam flow meter', 'DP system with online density compensation'],
          ],
        },
        callout: {
          title: 'One honest caveat',
          text: 'Thermal meters are sensitive to liquid droplets, and gas composition changes the reading. If your gas is wet, dirty or variable, tell us at enquiry so that we can recommend a conditioning step or a differential-pressure system instead.',
        },
      },
    ],
    cardsHeading: 'Browse by product',
    cards: [
      { title: 'Thermal Mass Flow Meter (Scirocco 1000)', text: 'Inline thermal dispersion meter for gas and air, DN15 to DN200.', href: '/products/thermal-mass-flow-meter', image: '/products/thermal-dispersion-mass-flowmeters.webp', imageAlt: 'Scirocco 1000 thermal mass flow meter' },
      { title: 'Insertion Type Thermal Mass Flow Meter (Scirocco 2000)', text: 'Insertion probe for pipes and ducts from DN25 to DN600.', href: '/products/insertion-type-thermal-mass-flow-meter', image: '/products/insertion-thermal-mass-flow-meter.webp', imageAlt: 'Scirocco 2000 insertion thermal mass flow meter' },
      { title: 'Air Flow Meter', text: 'Compressed air consumption, leakage and compressor testing.', href: '/products/air-flow-meter', image: '/products/air1.png', imageAlt: 'Manas air flow meter' },
      { title: 'Compact Gas Flow Meter', text: 'Density-compensated DP system for biogas, LPG, natural gas, CNG and air.', href: '/products/gas-flow-meter', image: '/products/gasflowmeters.jpg', imageAlt: 'Manas compact gas flow meter' },
      { title: 'Steam Flow Meter (SFMc-150)', text: 'Saturated and superheated steam with online density compensation.', href: '/products/steam-flow-meter', image: '/products/compact-steam-flow-meter1.jpg', imageAlt: 'Manas SFMc-150 steam flow meter' },
    ],
    faqs: [
      {
        question: 'Where are Manas Microsystems flow meters made?',
        answer:
          'Manas Microsystems Pvt. Ltd. manufactures flow meters at EL-54, J Block, Electronic Zone, M.I.D.C., Bhosari, Pune 411 026, Maharashtra, India, and exports to more than 30 countries.',
      },
      {
        question: 'Do you offer calibration documents with the meters?',
        answer:
          'Yes. Quality certificates are listed on our Certificates page. Ask us which calibration documents apply to the meter you are ordering.',
      },
      {
        question: 'Can you help if I am not sure which meter I need?',
        answer:
          'Yes. Send the gas, line size, pressure, temperature and flow range through the contact form, and an applications engineer will recommend a model or tell you honestly if another technology fits better.',
      },
    ],
    references: [
      'ISO 14511: Measurement of fluid flow in closed conduits, thermal mass flowmeters',
      'ISO 5167 series: Measurement of fluid flow by means of pressure differential devices',
    ],
    related: [
      { label: 'Applications', href: '/applications' },
      { label: 'Compressed air flow meters', href: '/gas-type/compressed-air-flow-meter' },
      { label: 'Contact our engineers', href: '/contact' },
    ],
    breadcrumb: [{ label: 'Home', href: '/' }, { label: 'Products' }],
  },

  /* ================================================================ */
  /*  HUB: /applications                                               */
  /* ================================================================ */
  'applications': {
    path: '/applications',
    title: 'Flow Meter Applications | Manas Microsystems',
    description:
      'Compressed air audits, leak detection, boiler steam monitoring and furnace burner control with flow meters from Manas Microsystems, Pune, India.',
    keywords: [
      'flow meter applications',
      'compressed air audit',
      'steam monitoring',
      'burner control flow meter',
      'Manas Microsystems',
    ],
    kicker: 'Applications',
    h1: 'Where Manas Flow Meters Are Used',
    intro:
      'Flow data is only useful when it answers a plant question: where is air being wasted, how much steam does each line use, is the burner running at the right air-to-fuel ratio. These application guides explain the measurement, the right meter and the installation points that matter.',
    heroImage: '/images/industrial-factory-pipeline-thermal-mass-flow-meter.jpg',
    heroImageAlt: 'Industrial factory pipeline fitted with a thermal mass flow meter',
    quickAnswer: {
      question: 'What can plant teams do with gas, air and steam flow data?',
      answer:
        'They can find leakage, allocate utility cost by department, prove compressor and boiler performance, and keep combustion air and fuel in the right ratio. Each use needs the right sensor technology and a sensible installation point, which these guides describe.',
    },
    sections: [],
    cardsHeading: 'Application guides',
    cards: [
      { title: 'Compressed Air Audit', text: 'Baseline demand, peak load and specific power with permanent or temporary metering.', href: '/applications/compressed-air-audit', image: '/images/gas-flow-meter-calibration-test-bench.jpg', imageAlt: 'Flow meter calibration test bench' },
      { title: 'Leak Detection', text: 'Use the no-production flow baseline to quantify leakage and prioritise repairs.', href: '/applications/leak-detection', image: '/images/thermal-mass-flow-meter-series-testing-manas.jpg', imageAlt: 'Thermal mass flow meters under test at Manas Microsystems' },
      { title: 'Boiler Steam Monitoring', text: 'Steam flow, steam-to-fuel ratio and cost allocation for boilers and process lines.', href: '/applications/boiler-steam-monitoring', image: '/products/compact-steam-flow-meter1.jpg', imageAlt: 'Steam flow meter for boiler monitoring' },
      { title: 'Furnace and Burner Control', text: 'Combustion air and fuel gas flow for stable air-to-fuel ratio and lower fuel use.', href: '/applications/furnace-burner-control', image: '/images/nabl-flow-calibration-facility-chambers.jpg', imageAlt: 'Flow calibration facility at Manas Microsystems' },
    ],
    faqs: [
      {
        question: 'Can one meter serve more than one application?',
        answer:
          'Often yes. A thermal mass meter fitted for a compressed air audit can stay in place for leak monitoring afterwards. The meter must still suit the gas, pressure and temperature of each use.',
      },
      {
        question: 'Do you supply data loggers or only the meters?',
        answer:
          'Our meters provide pulse, mA and RS485 outputs, and some models log data internally. These connect to your PLC, SCADA or energy-monitoring system. Ask us about logging options for your model.',
      },
    ],
    references: [
      'ISO 50001: Energy management systems',
      'ISO 8573-1: Compressed air, contaminants and purity classes',
    ],
    related: [
      { label: 'All products', href: '/products' },
      { label: 'Gas types', href: '/gas-type/compressed-air-flow-meter' },
      { label: 'Contact our engineers', href: '/contact' },
    ],
    breadcrumb: [{ label: 'Home', href: '/' }, { label: 'Applications' }],
  },

  /* ================================================================ */
  /*  GAS TYPE: compressed air                                         */
  /* ================================================================ */
  'gas-type/compressed-air-flow-meter': {
    path: '/gas-type/compressed-air-flow-meter',
    title: 'Compressed Air Flow Meter | Manas Microsystems',
    description:
      'Thermal mass compressed air flow meters from Manas Microsystems, Pune. Measure consumption, find leaks and test compressors with pulse, mA and RS485 outputs.',
    keywords: [
      'compressed air flow meter',
      'compressed air consumption monitoring',
      'thermal mass air flow meter',
      'air flow meter manufacturer in Pune',
      'Manas Microsystems',
    ],
    kicker: 'Gas type: compressed air',
    h1: 'Compressed Air Flow Meters',
    intro:
      'Compressed air is one of the most expensive utilities in a plant, and most plants cannot say how much they use or where it goes. A thermal mass flow meter turns that guesswork into a number you can trend, allocate and act on.',
    heroImage: '/images/industrial-factory-pipeline-thermal-mass-flow-meter.jpg',
    heroImageAlt: 'Thermal mass flow meter installed on an industrial compressed air line',
    quickAnswer: {
      question: 'What is the best flow meter for compressed air?',
      answer:
        'For dry, clean compressed air, a thermal mass flow meter is usually the best choice. It measures mass flow directly, so changes in line pressure and temperature do not need a separate correction, and it keeps a useful reading at low flow where many other meters lose accuracy. For wet air, a differential-pressure system may suit better.',
    },
    sections: [
      {
        id: 'why-measure',
        heading: 'Why compressed air needs its own meter',
        paragraphs: [
          'Electricity is the largest cost of running a compressor. When air is lost to leaks or used inefficiently, that electricity is lost with it. Without a meter, the only visible number is the compressor run hour, which says nothing about where the air went.',
          'A flow meter on the main header shows total demand. Meters on branch lines show demand by department or machine. Together they let you calculate specific power (compressor kW per unit of air delivered), compare shifts, and verify that a repair or a new dryer actually changed consumption.',
        ],
      },
      {
        id: 'how-it-works',
        heading: 'How a thermal mass meter measures compressed air',
        paragraphs: [
          'The probe holds two platinum RTD sensors. One reads the air temperature. The other is heated to a constant temperature difference above it. As air flows past, it carries heat away from the heated sensor, and the power needed to hold the difference rises with mass flow. The meter converts that power to flow.',
          'Because the signal depends on mass velocity, the meter reports mass flow, normally shown in normal cubic metres per hour or kg per hour, without a separate pressure and temperature input. Always check the reference conditions printed on the display so that readings from different meters can be compared.',
        ],
      },
      {
        id: 'inline-vs-insertion',
        heading: 'Inline or insertion: choosing the right Manas model',
        table: {
          head: ['Factor', 'Inline (Scirocco 1000)', 'Insertion (Scirocco 2000)'],
          rows: [
            ['Published line sizes', 'DN15 to DN200', 'DN25 to DN600'],
            ['Installation', 'Cut in a flanged or threaded spool piece', 'Weld a fitting and insert the probe'],
            ['Typical use', 'Machine branches and mid-size headers', 'Large headers and ducts, existing lines'],
            ['Operating limits', 'See product page', 'Up to 16 bar, 0 to 100 °C, IP66 transmitter'],
            ['Outputs', 'Pulse, mA, RS485', 'Pulse (NPN or PNP), mA, RS485'],
          ],
        },
        paragraphs: [
          'The dedicated air flow meter page covers the model built specifically for compressed air consumption monitoring, including the optional wireless reading.',
        ],
      },
      {
        id: 'installation',
        heading: 'Installation points that protect accuracy',
        bullets: [
          'Fit the meter downstream of the dryer and filters so that it sees dry, clean air.',
          'Leave a straight pipe run of at least 15 pipe diameters upstream and 5 diameters downstream, as recommended for our thermal meters.',
          'Avoid fitting directly after a control valve, partly open valve, bend pair or reducer.',
          'Mount the probe where the pipe is always full of air and where condensate cannot collect.',
          'Enter the actual pipe inside diameter in the transmitter. A wrong diameter gives a proportional error in total flow.',
        ],
      },
      {
        id: 'wet-air',
        heading: 'What about wet or oily air?',
        paragraphs: [
          'Liquid water carries heat away far faster than air, so droplets cause false spikes in a thermal reading. ISO 8573-1 defines compressed air purity classes for water, oil and particles, and a meter should sit where the air meets the class your process needs.',
          'If your metering point is upstream of the dryer, tell us when you enquire. Our compact gas flow meter, a differential-pressure system with online density compensation, is published for compressed air and can be evaluated for such points.',
        ],
      },
    ],
    products: [AIR_METER, SCIROCCO_1000, SCIROCCO_2000, COMPACT_GAS],
    checklistHeading: 'What to send us for a quotation',
    checklist: [
      'Pipe nominal size and inside diameter, and pipe material',
      'Normal and maximum flow, and compressor capacity',
      'Line pressure and air temperature at the metering point',
      'Whether the air is dry and filtered at that point',
      'Output needed: pulse, 4-20 mA, RS485 or wireless',
      'Straight pipe length available upstream and downstream',
    ],
    faqs: [
      {
        question: 'Do I need pressure and temperature compensation for a thermal mass air flow meter?',
        answer:
          'No separate compensation is needed, because the sensor responds to mass flow. You should still confirm the reference conditions the display uses before comparing readings or calculating specific power.',
      },
      {
        question: 'Can I install the meter while the line is running?',
        answer:
          'Insertion probes are designed to be fitted through a welded connection, and some installations use a ball-valve arrangement that allows fitting under pressure. Ask us which arrangement is available for your pipe and pressure.',
      },
      {
        question: 'Why does my reading differ from the compressor nameplate?',
        answer:
          'Nameplate figures use specified inlet conditions, and real delivery changes with load, filter condition and temperature. A meter shows actual delivered flow, which is the number that matters for cost.',
      },
      {
        question: 'How often should the meter be recalibrated?',
        answer:
          'Clean dry air is gentle on thermal sensors, so many users verify annually. Your quality system or audit requirement sets the final interval, and we can advise on verification.',
      },
    ],
    references: [
      'ISO 8573-1: Compressed air, contaminants and purity classes',
      'ISO 14511: Measurement of fluid flow in closed conduits, thermal mass flowmeters',
      'ISO 1217: Displacement compressors, acceptance tests',
    ],
    related: [
      { label: 'Compressed air audit guide', href: '/applications/compressed-air-audit' },
      { label: 'Leak detection guide', href: '/applications/leak-detection' },
      { label: 'Air flow meter product page', href: '/products/air-flow-meter' },
    ],
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Gas types' },
      { label: 'Compressed air' },
    ],
  },

  /* ================================================================ */
  /*  GAS TYPE: biogas                                                 */
  /* ================================================================ */
  'gas-type/biogas-flow-meter': {
    path: '/gas-type/biogas-flow-meter',
    title: 'Biogas Flow Meter | Manas Microsystems',
    description:
      'Biogas flow meters from Manas Microsystems, Pune. Thermal mass and density-compensated options for digesters, gas holders and engines, with advice on moisture and H2S.',
    keywords: [
      'biogas flow meter',
      'biogas flow measurement',
      'thermal mass flow meter for biogas',
      'digester gas flow meter',
      'Manas Microsystems',
    ],
    kicker: 'Gas type: biogas',
    h1: 'Biogas Flow Meters',
    intro:
      'Biogas is a difficult gas to meter. It is wet, low in pressure, variable in composition and often carries hydrogen sulphide. A flow meter chosen for clean air will struggle in this duty, so the selection and installation need care.',
    heroImage: '/images/thermal-mass-flow-meter-process-plant-manifold.jpg',
    heroImageAlt: 'Gas flow meter installed on a process gas manifold',
    quickAnswer: {
      question: 'Which flow meter is best for biogas?',
      answer:
        'A thermal mass flow meter works well on biogas if the gas is dried first, the meter is calibrated for the real methane and carbon dioxide mix, and the wetted parts resist hydrogen sulphide. A density-compensated differential-pressure meter is a good alternative where the gas stays wet.',
    },
    sections: [
      {
        id: 'what-makes-biogas-hard',
        heading: 'What makes biogas different',
        bullets: [
          'Composition: mostly methane and carbon dioxide, with the split moving as the digester feed changes.',
          'Moisture: gas leaves the digester saturated with water vapour, and condensate forms as it cools in the pipe.',
          'Hydrogen sulphide: even small amounts attack some metals and sensor coatings, so wetted materials matter.',
          'Low pressure: many lines run at millibar levels, so a meter that adds little pressure drop is valuable.',
        ],
      },
      {
        id: 'thermal-on-biogas',
        heading: 'Using a thermal mass meter on biogas',
        paragraphs: [
          'A thermal mass meter measures mass flow directly, and it keeps its sensitivity at the low velocities typical of biogas lines. Its reading depends on the heat-transfer properties of the gas, so the meter must be calibrated or configured for the methane and carbon dioxide ratio you actually have.',
          'Liquid water is the main risk. Place the meter after a condensate trap or gas dryer, mount the probe so that condensate cannot run onto it, and slope the pipe toward a drain. Our published guidance is that raw biogas is acceptable only when it is conditioned and dried, because droplets cause false spikes.',
        ],
      },
      {
        id: 'dp-on-biogas',
        heading: 'When a differential-pressure meter is the better choice',
        paragraphs: [
          'Where the gas cannot be dried, or the line carries more pressure, the Manas compact gas flow meter is published for biogas. It measures differential pressure across a flow element and combines it with online line pressure and gas temperature, so density changes are compensated. Its flow element is SS 316, and the system supports logging and MODBUS RTU.',
        ],
      },
      {
        id: 'applications',
        heading: 'Where biogas flow is measured',
        bullets: [
          'Digester outlet, to prove gas production and compare against feed',
          'Gas holder outlet and blower discharge',
          'Engine or generator feed, to calculate electrical output per unit of gas',
          'Boiler and burner feed in food, dairy and distillery plants',
          'Flare line, to record gas that is not being used',
        ],
      },
      {
        id: 'installation',
        heading: 'Installation checklist',
        bullets: [
          'Keep at least 15 pipe diameters straight upstream and 5 downstream where possible.',
          'Install a condensate trap upstream and a drain point below the meter.',
          'Confirm wetted materials against the hydrogen sulphide level before ordering.',
          'Give the real gas composition range so that the calibration or gas setting is right.',
          'Use a flameproof enclosure where the area is classified. Tell us the zone and gas group.',
        ],
      },
    ],
    products: [COMPACT_GAS, SCIROCCO_2000, SCIROCCO_1000],
    checklistHeading: 'Information that helps us size a biogas meter',
    checklist: [
      'Methane and carbon dioxide range, and hydrogen sulphide level in ppm',
      'Pipe size, pressure and gas temperature at the metering point',
      'Minimum, normal and maximum flow',
      'Whether the gas is dried before the metering point',
      'Hazardous area classification, if any',
      'Output needed: pulse, 4-20 mA or RS485 / MODBUS RTU',
    ],
    faqs: [
      {
        question: 'Can a thermal mass flow meter measure raw biogas?',
        answer:
          'Only if the gas is conditioned. Water droplets cause false readings, so condensate must be removed before the meter. Dry biogas, even with a changing methane ratio, can be measured well when the meter is set for the actual composition.',
      },
      {
        question: 'Does hydrogen sulphide damage a flow meter?',
        answer:
          'It can attack unsuitable materials, especially in wet gas. Wetted parts should be chosen for the sulphide level and moisture, and you should tell us the ppm range so that we can confirm the build.',
      },
      {
        question: 'Is a Manas meter suitable for fiscal or subsidy reporting?',
        answer:
          'Our meters are intended for process monitoring and plant accounting. If a regulator or buyer requires approved custody-transfer metering, check their requirement first and ask us what supporting documents are available.',
      },
      {
        question: 'Which output should I use to feed a plant controller?',
        answer:
          'A 4-20 mA signal suits most PLCs. RS485 with MODBUS RTU gives totals and diagnostics over one cable, and a pulse output suits a remote totaliser.',
      },
    ],
    references: [
      'ISO 14511: Measurement of fluid flow in closed conduits, thermal mass flowmeters',
      'ISO 5167 series: Measurement of fluid flow by means of pressure differential devices',
      'IEC 60079 series: Explosive atmospheres, equipment protection',
    ],
    related: [
      { label: 'Natural gas flow meters', href: '/gas-type/natural-gas-flow-meter' },
      { label: 'Compact gas flow meter', href: '/products/gas-flow-meter' },
      { label: 'Contact our engineers', href: '/contact' },
    ],
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Gas types' },
      { label: 'Biogas' },
    ],
  },

  /* ================================================================ */
  /*  GAS TYPE: natural gas                                            */
  /* ================================================================ */
  'gas-type/natural-gas-flow-meter': {
    path: '/gas-type/natural-gas-flow-meter',
    title: 'Natural Gas Flow Meter | Manas Microsystems',
    description:
      'Natural gas, PNG and CNG flow meters from Manas Microsystems, Pune. Thermal mass and density-compensated options for plant sub-metering and burner feed lines.',
    keywords: [
      'natural gas flow meter',
      'PNG flow meter',
      'CNG flow meter',
      'gas flow measurement for burners',
      'Manas Microsystems',
    ],
    kicker: 'Gas type: natural gas',
    h1: 'Natural Gas Flow Meters',
    intro:
      'Natural gas is often the largest energy line in a plant. Measuring it inside the plant, by furnace, boiler or process line, shows where fuel goes and whether equipment is running as designed.',
    heroImage: '/images/thermal-mass-flow-meter-series-testing-manas.jpg',
    heroImageAlt: 'Thermal mass flow meters being tested at Manas Microsystems',
    quickAnswer: {
      question: 'What flow meter should I use for natural gas inside a plant?',
      answer:
        'For clean, dry natural gas, a thermal mass flow meter reports mass flow directly and holds its range at low burner loads. Where you prefer density-compensated measurement, a differential-pressure system with online pressure and temperature inputs is also suitable. Both are for plant sub-metering, not for utility billing.',
    },
    sections: [
      {
        id: 'sub-metering',
        heading: 'Sub-metering versus custody transfer',
        paragraphs: [
          'The gas utility meter at your plant gate is a custody-transfer meter, built and verified to a billing standard. The meters on this page serve a different job: they divide the bill across furnaces, boilers and process lines and show daily change in each.',
          'This difference matters for trust. If you need fiscal-grade accuracy, use the utility meter. If you need to see which furnace burned more gas on the night shift, an in-plant meter is the right tool.',
        ],
      },
      {
        id: 'which-meter',
        heading: 'Choosing between thermal and differential pressure',
        table: {
          head: ['Consideration', 'Thermal mass meter', 'Compact gas flow meter (DP)'],
          rows: [
            ['Measured quantity', 'Mass flow directly', 'Differential pressure, compensated with P and T'],
            ['Low-flow behaviour', 'Good at low velocities', 'Limited by differential pressure at low flow'],
            ['Pressure drop', 'Very small', 'Orifice pressure loss'],
            ['Gas composition change', 'Needs correct gas setting or calibration', 'Density compensation handles pressure and temperature, composition still needs checking'],
            ['Published Manas range', 'Inline DN15 to DN200; insertion DN25 to DN600', 'Line sizes 1 to 8 inch'],
          ],
        },
        paragraphs: [
          'Pipeline natural gas varies by source, and a change in the heavier hydrocarbons changes the heat transfer of the gas. Tell us the typical composition so that the calibration or gas setting matches.',
        ],
      },
      {
        id: 'applications',
        heading: 'Typical natural gas metering points',
        bullets: [
          'Furnace and kiln burner headers',
          'Boiler and thermic fluid heater fuel lines',
          'Gas engine and turbine feed lines',
          'Process heaters, dryers and ovens',
          'CNG and PNG distribution lines inside industrial estates',
        ],
      },
      {
        id: 'safety',
        heading: 'Safety and installation',
        bullets: [
          'Gas lines are usually in classified areas. Give us the zone and gas group so that the enclosure is chosen correctly.',
          'Follow your site gas safety code for welding or hot tapping on live gas pipes. Do not fit an insertion probe on a live line unless a certified procedure is in place.',
          'Keep a straight run of at least 15 diameters upstream and 5 downstream, and avoid fitting immediately after a regulator.',
          'Confirm that line pressure and temperature are inside the meter rating before ordering.',
        ],
        callout: {
          title: 'Check the rating first',
          text: 'The Scirocco 2000 insertion meter is published for up to 16 bar and 0 to 100 °C. For higher pressures or temperatures, ask us before ordering.',
        },
      },
    ],
    products: [SCIROCCO_1000, SCIROCCO_2000, COMPACT_GAS],
    checklistHeading: 'What we need to recommend a natural gas meter',
    checklist: [
      'Typical gas composition or the source (pipeline, CNG, PNG)',
      'Pipe size and schedule, pressure and temperature',
      'Minimum, normal and maximum flow in your preferred units',
      'Hazardous area zone and gas group',
      'Output and communication: pulse, 4-20 mA, RS485 / MODBUS RTU',
      'Straight pipe length available',
    ],
    faqs: [
      {
        question: 'Can I use a thermal mass flow meter for PNG and CNG?',
        answer:
          'Yes, for clean dry gas. The Scirocco 2000 insertion meter is specified for gases such as CNG, PNG, oxygen and nitrogen when the gas properties are known.',
      },
      {
        question: 'Will the reading change if the gas supplier changes composition?',
        answer:
          'It can. Thermal meters respond to gas properties, so a large change in composition should be reflected in the meter setting. Tell us the expected range at order.',
      },
      {
        question: 'Is the meter accepted for gas billing?',
        answer:
          'No. These meters are for plant sub-metering and process control. Billing relies on the utility custody-transfer meter.',
      },
      {
        question: 'Can the meter report to my energy management system?',
        answer:
          'Yes. Pulse, 4-20 mA and RS485 outputs connect to PLCs, data loggers and energy-monitoring systems. The compact gas flow meter uses MODBUS RTU.',
      },
    ],
    references: [
      'ISO 14511: Measurement of fluid flow in closed conduits, thermal mass flowmeters',
      'ISO 5167 series: Measurement of fluid flow by means of pressure differential devices',
      'IEC 60079 series: Explosive atmospheres, equipment protection',
    ],
    related: [
      { label: 'Furnace and burner control', href: '/applications/furnace-burner-control' },
      { label: 'Biogas flow meters', href: '/gas-type/biogas-flow-meter' },
      { label: 'Compact gas flow meter', href: '/products/gas-flow-meter' },
    ],
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Gas types' },
      { label: 'Natural gas' },
    ],
  },

  /* ================================================================ */
  /*  GAS TYPE: oxygen / nitrogen                                      */
  /* ================================================================ */
  'gas-type/oxygen-flow-meter': {
    path: '/gas-type/oxygen-flow-meter',
    title: 'Oxygen & Nitrogen Flow Meter | Manas Microsystems',
    description:
      'Industrial oxygen and nitrogen flow meters from Manas Microsystems, Pune. Thermal mass measurement for process gas lines, with oxygen-service safety guidance.',
    keywords: [
      'oxygen flow meter',
      'nitrogen flow meter',
      'industrial gas flow meter',
      'thermal mass flow meter for oxygen',
      'Manas Microsystems',
    ],
    kicker: 'Gas type: oxygen and nitrogen',
    h1: 'Oxygen and Nitrogen Flow Meters',
    intro:
      'Oxygen and nitrogen are among the cleanest and driest industrial gases, which suits thermal mass measurement. The two gases need very different handling, however, because oxygen increases fire risk and nitrogen does not.',
    heroImage: '/images/gas-flow-meter-calibration-test-bench.jpg',
    heroImageAlt: 'Gas flow meter calibration test bench at Manas Microsystems',
    quickAnswer: {
      question: 'Can a thermal mass flow meter measure oxygen and nitrogen?',
      answer:
        'Yes. Dry, clean oxygen and nitrogen are well suited to thermal mass measurement, and the Scirocco 2000 is specified for both. The meter must be set or calibrated for the specific gas. Oxygen service additionally needs oxygen-clean wetted parts, which must be requested when you order.',
    },
    sections: [
      {
        id: 'nitrogen',
        heading: 'Nitrogen: purging, blanketing and inerting',
        paragraphs: [
          'Plants use nitrogen to purge vessels, blanket storage tanks, cool furnaces and protect products from oxidation. The question is usually how much was used and whether the supply is keeping up.',
          'Measure at the point of use as well as at the nitrogen plant or tank outlet, so that the difference reveals losses. Because thermal meters respond to heat transfer, set the meter for nitrogen and do not rely on an air calibration.',
        ],
      },
      {
        id: 'oxygen',
        heading: 'Oxygen: why cleanliness and materials matter',
        paragraphs: [
          'Oils, greases and fine particles can ignite in high-pressure oxygen. Equipment for oxygen service is therefore cleaned to a defined level, built from compatible materials and shipped sealed. Industry guidance such as CGA G-4.1 and ASTM G93 describes cleaning methods and cleanliness levels.',
          'Order oxygen meters with this requirement stated. We confirm the build with you before manufacture, and you should keep the meter sealed until fitting. Do not move a meter that was used on another gas into oxygen service.',
        ],
        callout: {
          title: 'Not a medical device',
          text: 'These meters are for industrial gas lines. They are not intended for medical gas pipeline systems or patient-side monitoring.',
        },
      },
      {
        id: 'applications',
        heading: 'Where these meters are used',
        bullets: [
          'Oxygen for cutting, welding, furnaces and combustion enrichment',
          'Nitrogen for blanketing, purging, laser cutting and heat treatment',
          'Gas consumption by department, to compare against production',
          'Plant supply lines from gas generators and storage tanks',
        ],
      },
      {
        id: 'selection',
        heading: 'Selecting the meter',
        paragraphs: [
          'The Scirocco 2000 insertion meter is published for dry, clean gases including oxygen and nitrogen in lines from DN25 to DN600, up to 16 bar. The Scirocco 1000 inline meter covers smaller lines and offers a flameproof Exd enclosure option when the area is classified.',
          'Keep a straight run of 15 diameters upstream and 5 downstream, give the real pressure and flow, and mention any gas mixture so that the setting is correct.',
        ],
      },
    ],
    products: [SCIROCCO_2000, SCIROCCO_1000],
    checklistHeading: 'What to tell us when ordering',
    checklist: [
      'Gas (oxygen, nitrogen or mixture with percentages)',
      'Whether oxygen-clean preparation and sealed packing are required',
      'Pipe size, pressure and temperature',
      'Minimum, normal and maximum flow',
      'Hazardous area classification, if any',
      'Output required: pulse, 4-20 mA or RS485',
    ],
    faqs: [
      {
        question: 'Do I need a separate meter for oxygen and nitrogen?',
        answer:
          'Do not swap meters between the two gases without checking with us. A meter may be re-set for another gas, but one used on other gases must not be placed in oxygen service unless it is cleaned to the oxygen standard.',
      },
      {
        question: 'Can the meter measure humid or wet nitrogen?',
        answer:
          'Thermal sensors read falsely high when liquid droplets are present. Use dry nitrogen, or dry the gas before the meter.',
      },
      {
        question: 'What is the maximum pressure?',
        answer:
          'The Scirocco 2000 insertion meter is published for up to 16 bar. Contact us for higher pressure.',
      },
      {
        question: 'Can I use an air-calibrated meter on nitrogen?',
        answer:
          'Their thermal properties are close but not identical, so the meter should be set for the gas in use to hold the stated accuracy.',
      },
    ],
    references: [
      'CGA G-4.1: Cleaning equipment for oxygen service',
      'ASTM G93: Cleaning methods and cleanliness levels for material and equipment used in oxygen-enriched environments',
      'ISO 14511: Measurement of fluid flow in closed conduits, thermal mass flowmeters',
    ],
    related: [
      { label: 'Insertion type thermal mass flow meter', href: '/products/insertion-type-thermal-mass-flow-meter' },
      { label: 'Compressed air flow meters', href: '/gas-type/compressed-air-flow-meter' },
      { label: 'Contact our engineers', href: '/contact' },
    ],
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Gas types' },
      { label: 'Oxygen / Nitrogen' },
    ],
  },

  /* ================================================================ */
  /*  APPLICATION: compressed air audit                                */
  /* ================================================================ */
  'applications/compressed-air-audit': {
    path: '/applications/compressed-air-audit',
    title: 'Compressed Air Audit Flow Metering | Manas Microsystems',
    description:
      'How to run a compressed air audit with flow meters: baseline, peak demand, specific power and savings. A practical guide from Manas Microsystems, Pune.',
    keywords: [
      'compressed air audit',
      'compressed air energy audit',
      'compressed air consumption measurement',
      'air flow meter',
      'Manas Microsystems',
    ],
    kicker: 'Application guide',
    h1: 'Compressed Air Audit with Flow Meters',
    intro:
      'A compressed air audit answers three questions: how much air does the plant use, how much power does it take to make it, and how much is wasted. A flow meter is the instrument that makes the first answer a measurement and not an estimate.',
    heroImage: '/images/gas-flow-meter-calibration-test-bench.jpg',
    heroImageAlt: 'Flow meter calibration test bench used by Manas Microsystems',
    quickAnswer: {
      question: 'What do you need to measure for a compressed air audit?',
      answer:
        'Measure delivered air flow at the compressor outlet or main header, record compressor power, and log both for at least one full production cycle, usually one to two weeks. From these you calculate average and peak demand, specific power and the share of air used when nothing is producing.',
    },
    sections: [
      {
        id: 'steps',
        heading: 'A practical audit in five steps',
        bullets: [
          'Map the system: compressors, dryers, receivers, headers and major consumers.',
          'Fit a flow meter on the main header (and on large branches) and log flow with the compressor power.',
          'Run through at least one full production cycle, including a weekend or shutdown.',
          'Analyse average demand, peak demand, load profile and the flow when production stops.',
          'Decide actions: repair leaks, change set points, rebalance compressors, resize storage, then re-measure.',
        ],
      },
      {
        id: 'what-to-calculate',
        heading: 'Numbers worth calculating',
        table: {
          head: ['Metric', 'How it is found', 'What it tells you'],
          rows: [
            ['Average and peak demand', 'Flow log over the audit period', 'Right compressor size and sequencing'],
            ['Specific power', 'Compressor kW divided by delivered flow', 'How efficiently air is being made'],
            ['No-production flow', 'Flow when all machines are idle', 'Leakage and uncontrolled use'],
            ['Demand by area', 'Branch meters on departments', 'Cost allocation and targets'],
          ],
        },
      },
      {
        id: 'permanent-vs-temporary',
        heading: 'Permanent or temporary metering',
        paragraphs: [
          'Temporary metering is enough to find the first savings, but permanent meters keep the savings from drifting back. When a meter stays on the header, a rise in no-production flow shows a new leak within days, not at the next audit.',
          'Inline meters suit new or shut-down pipework. Insertion meters suit existing larger lines, where one probe style covers a range of pipe sizes. Both are available from Manas and are described on the product pages.',
        ],
      },
      {
        id: 'data',
        heading: 'Getting the data out',
        paragraphs: [
          'Pulse outputs feed a totaliser, mA outputs feed a PLC or recorder, and RS485 gives flow, total and status over a network. The air flow meter also offers wireless readings for points that are hard to cable.',
        ],
      },
    ],
    products: [AIR_METER, SCIROCCO_2000, SCIROCCO_1000],
    checklistHeading: 'Before you start the audit',
    checklist: [
      'Compressor list: rated capacity, power, control type',
      'Header pipe size and material at the proposed meter point',
      'Dryer and filter positions',
      'Production schedule, including shutdown periods',
      'Where the data should go: logger, PLC, SCADA or a wireless reader',
    ],
    faqs: [
      {
        question: 'How long should the measurement run?',
        answer:
          'At least one full production cycle, and ideally one to two weeks, so that shift patterns and shutdowns appear in the data.',
      },
      {
        question: 'Do I need to meter every machine?',
        answer:
          'No. Start with the main header and the largest branches, then add meters where the data shows a question.',
      },
      {
        question: 'How do I convert flow to cost?',
        answer:
          'Divide measured compressor power by delivered flow to get specific power, then multiply by your tariff. This gives a cost per unit of air that you can apply to any area or leak.',
      },
    ],
    references: [
      'ISO 11011: Compressed air, energy efficiency, assessment',
      'ISO 8573-1: Compressed air, contaminants and purity classes',
      'ISO 50001: Energy management systems',
    ],
    related: [
      { label: 'Leak detection', href: '/applications/leak-detection' },
      { label: 'Compressed air flow meters', href: '/gas-type/compressed-air-flow-meter' },
      { label: 'Air flow meter product page', href: '/products/air-flow-meter' },
    ],
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Applications', href: '/applications' },
      { label: 'Compressed air audit' },
    ],
  },

  /* ================================================================ */
  /*  APPLICATION: leak detection                                      */
  /* ================================================================ */
  'applications/leak-detection': {
    path: '/applications/leak-detection',
    title: 'Compressed Air Leak Detection | Manas Microsystems',
    description:
      'Quantify compressed air leakage with a flow meter: the no-production baseline method, leak rate, cost and repair priority. Guide by Manas Microsystems.',
    keywords: [
      'compressed air leak detection',
      'air leakage measurement',
      'leak rate calculation',
      'air flow meter',
      'Manas Microsystems',
    ],
    kicker: 'Application guide',
    h1: 'Leak Detection with a Flow Meter',
    intro:
      'Ultrasonic leak detectors help you find leaks. A flow meter tells you how much they cost and whether your repairs worked. Used together, they move leakage from a guess to a tracked number.',
    heroImage: '/images/thermal-mass-flow-meter-series-testing-manas.jpg',
    heroImageAlt: 'Thermal mass flow meters under test at Manas Microsystems',
    quickAnswer: {
      question: 'How do you measure compressed air leakage with a flow meter?',
      answer:
        'Stop all production consumers while the compressors keep the system at normal pressure, and read the flow at the main header. That flow is leakage. Divide it by the normal production flow to get the leak percentage, and repeat after repairs to confirm the saving.',
    },
    sections: [
      {
        id: 'baseline-method',
        heading: 'The no-production baseline method',
        bullets: [
          'Choose a time when no machine is using air, such as a night or weekend shutdown.',
          'Keep the system at its normal operating pressure.',
          'Close or isolate any consumers that run automatically, such as blow-off or drain valves, or note them.',
          'Read the header flow once it settles. This is the leakage rate.',
          'Divide by normal production flow and multiply by 100 for the leakage percentage.',
        ],
        callout: {
          title: 'Why this works',
          text: 'With nothing producing, the only air leaving the system is air escaping through leaks and open points. A thermal mass meter keeps a readable signal at these low flows, which is why it suits this method.',
        },
      },
      {
        id: 'what-to-expect',
        heading: 'How big is the problem usually?',
        paragraphs: [
          'Commonly cited industry estimates put leakage at around 20 to 30 percent of compressor output in poorly maintained systems, and well-managed plants hold it much lower. Your own number will differ, which is the reason to measure it.',
        ],
      },
      {
        id: 'repair-cycle',
        heading: 'A repair cycle that holds',
        bullets: [
          'Measure the baseline leak flow.',
          'Locate leaks with an ultrasonic detector and tag them.',
          'Repair the largest first, then re-measure the baseline.',
          'Record the saving in flow and in kW or currency.',
          'Keep the meter on the header and watch the no-production flow so that new leaks show up quickly.',
        ],
      },
      {
        id: 'meter-choice',
        heading: 'Meter selection for leak work',
        paragraphs: [
          'Choose a meter with good low-flow sensitivity and a clean display of total flow. Thermal mass meters fit this duty. An insertion meter is useful when the header is large and you do not want to cut the pipe. For dry compressed air, use the dedicated air flow meter or the Scirocco range.',
        ],
      },
    ],
    products: [AIR_METER, SCIROCCO_2000, SCIROCCO_1000],
    checklistHeading: 'Preparing for a leak test',
    checklist: [
      'Main header size and the best straight-run location for the meter',
      'Normal production flow, for the percentage calculation',
      'List of automatic consumers that must be isolated',
      'Shutdown window that allows the baseline reading',
      'Tariff or cost per unit of air, if you want a cost figure',
    ],
    faqs: [
      {
        question: 'Does the meter find where the leaks are?',
        answer:
          'No. It measures how much air is being lost. Use an ultrasonic leak detector to locate the leaks, then use the meter to confirm the effect of repairs.',
      },
      {
        question: 'How often should I run the baseline test?',
        answer:
          'Run it after every repair round and then monthly or quarterly. With a permanent meter, you can read the no-production flow after any shutdown.',
      },
      {
        question: 'Can I use the same meter for the audit and for leak monitoring?',
        answer:
          'Yes. A meter on the main header serves both the audit and continuous leakage tracking.',
      },
    ],
    references: [
      'ISO 11011: Compressed air, energy efficiency, assessment',
      'ISO 14511: Measurement of fluid flow in closed conduits, thermal mass flowmeters',
    ],
    related: [
      { label: 'Compressed air audit', href: '/applications/compressed-air-audit' },
      { label: 'Compressed air flow meters', href: '/gas-type/compressed-air-flow-meter' },
      { label: 'Air flow meter product page', href: '/products/air-flow-meter' },
    ],
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Applications', href: '/applications' },
      { label: 'Leak detection' },
    ],
  },

  /* ================================================================ */
  /*  APPLICATION: boiler steam monitoring                             */
  /* ================================================================ */
  'applications/boiler-steam-monitoring': {
    path: '/applications/boiler-steam-monitoring',
    title: 'Boiler Steam Flow Monitoring | Manas Microsystems',
    description:
      'Monitor boiler steam flow, steam-to-fuel ratio and cost by process line with density-compensated steam flow meters from Manas Microsystems, Pune.',
    keywords: [
      'boiler steam monitoring',
      'steam flow meter',
      'steam to fuel ratio',
      'saturated and superheated steam flow',
      'Manas Microsystems',
    ],
    kicker: 'Application guide',
    h1: 'Boiler Steam Flow Monitoring',
    intro:
      'Steam is bought as fuel and sold, internally, as heat. Without a flow meter you cannot tell how much steam a boiler produces, how much each process takes or how efficiently fuel becomes steam.',
    heroImage: '/products/compact-steam-flow-meter1.jpg',
    heroImageAlt: 'Compact steam flow meter for boiler steam monitoring',
    quickAnswer: {
      question: 'How do you measure steam flow from a boiler?',
      answer:
        'Use a differential-pressure flow element with online pressure and temperature compensation. Steam density changes with pressure and, in superheated steam, temperature, so the meter must compensate for it to report true mass flow. Fit it on the boiler outlet and on large process branches.',
    },
    sections: [
      {
        id: 'why',
        heading: 'What steam metering gives you',
        bullets: [
          'Boiler output, to compare against rated capacity',
          'Steam-to-fuel ratio, so that efficiency drift is visible',
          'Steam use per department or process, for cost allocation',
          'Early warning of leaks, trap failures and unplanned demand',
        ],
      },
      {
        id: 'technology',
        heading: 'Why steam uses a differential-pressure meter',
        paragraphs: [
          'Thermal mass meters are made for gases. Steam carries condensate and has different heat properties, so we use a differential-pressure system for it. The SFMc-150 reads the pressure drop across a flow element and combines it with online line pressure and temperature, so the compensated mass flow follows density changes. It supports saturated and superheated steam, and shows steam status.',
          'The system is designed to BS 1042 / ISO 5167, uses an SS 316 flow element, and reports through RS485 with MODBUS RTU. It includes data logging, and can also be applied to thermic fluid.',
        ],
      },
      {
        id: 'steam-to-fuel',
        heading: 'Calculating the steam-to-fuel ratio',
        paragraphs: [
          'Divide steam produced by fuel consumed over the same period. Plot it daily. A gradual fall points to fouled heat surfaces, poor combustion or blowdown losses. A sudden drop points to a leak or an operating change.',
          'To do this well, meter the fuel as well. The natural gas and biogas pages describe fuel meters, and the furnace and burner control guide covers combustion air.',
        ],
      },
      {
        id: 'installation',
        heading: 'Installation notes',
        bullets: [
          'Fit with the required straight run, as the orifice design needs a settled flow profile.',
          'Take the pressure and temperature tappings as specified so that compensation is right.',
          'Insulate impulse lines or follow the transmitter instructions to avoid condensate errors.',
          'Give pipe size, pressure and temperature range so that the orifice is sized for your flow.',
        ],
      },
    ],
    products: [STEAM_METER, COMPACT_GAS],
    checklistHeading: 'What we need to size a steam meter',
    checklist: [
      'Steam type: saturated or superheated, and operating pressure and temperature',
      'Pipe size (1 to 10 inch published range) and flange rating',
      'Minimum, normal and maximum steam flow',
      'Local display, logging and MODBUS RTU needs',
      'Straight pipe length available',
    ],
    faqs: [
      {
        question: 'Can a thermal mass flow meter measure steam?',
        answer:
          'We do not recommend it. Condensate and variable heat properties make thermal readings unreliable in steam, so we offer a density-compensated differential-pressure system.',
      },
      {
        question: 'Why does the meter need pressure and temperature inputs?',
        answer:
          'Steam density changes with pressure, and with temperature when it is superheated. The meter uses both to correct the differential-pressure signal into true mass flow.',
      },
      {
        question: 'What accuracy should I expect?',
        answer:
          'The published accuracy for the SFMc-150 is plus or minus 2.5 to 3 percent of actual reading. Final accuracy depends on installation and operating conditions.',
      },
    ],
    references: [
      'ISO 5167 series: Measurement of fluid flow by means of pressure differential devices',
      'BS 1042: Measurement of fluid flow in closed conduits',
      'IAPWS-IF97: Industrial formulation for the thermodynamic properties of water and steam',
    ],
    related: [
      { label: 'Steam flow meter product page', href: '/products/steam-flow-meter' },
      { label: 'Furnace and burner control', href: '/applications/furnace-burner-control' },
      { label: 'Natural gas flow meters', href: '/gas-type/natural-gas-flow-meter' },
    ],
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Applications', href: '/applications' },
      { label: 'Boiler steam monitoring' },
    ],
  },

  /* ================================================================ */
  /*  APPLICATION: furnace burner control                              */
  /* ================================================================ */
  'applications/furnace-burner-control': {
    path: '/applications/furnace-burner-control',
    title: 'Furnace & Burner Control Flow Meters | Manas Microsystems',
    description:
      'Measure combustion air and fuel gas flow for burner and furnace control. Thermal mass flow meters from Manas Microsystems, Pune, help hold the air-to-fuel ratio.',
    keywords: [
      'furnace burner control',
      'combustion air flow meter',
      'air to fuel ratio',
      'fuel gas flow meter',
      'Manas Microsystems',
    ],
    kicker: 'Application guide',
    h1: 'Flow Meters for Furnace and Burner Control',
    intro:
      'Burners run best at a set air-to-fuel ratio. Too little air wastes fuel and creates carbon monoxide and soot. Too much air carries heat up the stack. Measuring both air and fuel flow is the way to see which side of the ratio you are on.',
    heroImage: '/images/nabl-flow-calibration-facility-chambers.jpg',
    heroImageAlt: 'Flow calibration facility chambers at Manas Microsystems',
    quickAnswer: {
      question: 'Why measure air and fuel flow on a burner?',
      answer:
        'Mass flow of combustion air and fuel gas sets the real air-to-fuel ratio, regardless of changes in air temperature, pressure or gas supply. A thermal mass flow meter reads mass flow directly, so it follows the ratio without separate compensation.',
    },
    sections: [
      {
        id: 'ratio',
        heading: 'Why mass flow is the right measure',
        paragraphs: [
          'Combustion depends on the number of oxygen molecules reaching the fuel. Air is thinner on a hot afternoon than on a cold morning, so the same volume carries less oxygen. Mass flow accounts for this, volume flow does not.',
          'A thermal mass flow meter in the air duct and another in the fuel line gives a measured ratio that you can compare to your setpoint, trim, or log for efficiency reports.',
        ],
      },
      {
        id: 'where-to-fit',
        heading: 'Where to fit the meters',
        bullets: [
          'Combustion air duct, between the blower and the burner, where air is cool and clean',
          'Fuel gas line before the burner train, after the regulator and filters',
          'Atomising or enrichment gas lines, such as oxygen or nitrogen, where used',
        ],
        callout: {
          title: 'Temperature limit',
          text: 'The Scirocco 2000 is published for 0 to 100 °C. Preheated air and hot flue gas can exceed that, so measure on the cold side or ask us about your temperature before ordering.',
        },
      },
      {
        id: 'selection',
        heading: 'Choosing the meter',
        paragraphs: [
          'Combustion air ducts are often large and rectangular or round with low pressure. An insertion thermal mass meter fits them well, because the probe is traversed or installed at a representative point and one style serves many duct sizes. Fuel lines up to DN200 may take an inline Scirocco 1000 or, for steady gas, the compact gas flow meter.',
          'Where a flame monitor or an explosion hazard exists, specify the enclosure for the area classification at enquiry.',
        ],
      },
      {
        id: 'benefits',
        heading: 'What you gain',
        bullets: [
          'Lower fuel use by trimming excess air',
          'Fewer emissions problems from poor mixing',
          'Fuel-per-tonne records for each furnace or heat',
          'Evidence for audits and energy-management reporting',
        ],
      },
    ],
    products: [SCIROCCO_2000, SCIROCCO_1000, COMPACT_GAS],
    checklistHeading: 'What to send us for burner-line metering',
    checklist: [
      'Burner capacity and fuel (natural gas, LPG, biogas)',
      'Combustion air duct size, shape and air temperature',
      'Fuel line size, pressure and temperature',
      'Hazardous area zone and gas group',
      'Output needed for your burner controller or PLC',
    ],
    faqs: [
      {
        question: 'Can the meter control the burner directly?',
        answer:
          'The meter provides the signal. Your burner management or PLC uses it to control. Ask us about output options for your controller.',
      },
      {
        question: 'Can it measure hot flue gas?',
        answer:
          'The published range is 0 to 100 °C for the Scirocco 2000, so hot flue gas is outside it. Measure on the combustion air or fuel side, or contact us about your temperature.',
      },
      {
        question: 'Do I need straight pipe on an air duct?',
        answer:
          'Yes. The same guidance applies: at least 15 diameters upstream and 5 downstream where possible, or a flow conditioner if space is short.',
      },
    ],
    references: [
      'ISO 14511: Measurement of fluid flow in closed conduits, thermal mass flowmeters',
      'IEC 60079 series: Explosive atmospheres, equipment protection',
      'ISO 50001: Energy management systems',
    ],
    related: [
      { label: 'Natural gas flow meters', href: '/gas-type/natural-gas-flow-meter' },
      { label: 'Boiler steam monitoring', href: '/applications/boiler-steam-monitoring' },
      { label: 'Insertion type thermal mass flow meter', href: '/products/insertion-type-thermal-mass-flow-meter' },
    ],
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Applications', href: '/applications' },
      { label: 'Furnace and burner control' },
    ],
  },
};

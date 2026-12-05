export type EquipmentCategory = "all" | "portable" | "hydrant" | "suppression";

export interface EquipmentSpec {
  label: string;
  value: string;
}

export interface EquipmentItem {
  id: string;
  code: string;
  category: Exclude<EquipmentCategory, "all">;
  categoryLabel: string;
  standard: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  imageMode: "cover" | "contain";
  imageAlt: string;
  highlightMetric: string;
  specs: EquipmentSpec[];
  applications: string[];
}

export const COMPANY_INFO = {
  name: "Suryaraj Fire Safety Enterprises",
  shortName: "Suryaraj Fire Safety",
  tagline: "Protecting Lives & Property",
  subline: "Deals In All Kind Of Fire Safety Equipments",
  phoneDisplay: "+91 93022 48398",
  phoneHref: "tel:+919302248398",
  email: "info@suryarajfiresafety.com",
  gstin: "23QFTPS7027P1Z4",
  address: "544, Shop-1, MR-6, Mahalaxmi Nagar, Indore – 452010, MP, India",
  shortAddress: "544, Shop-1, MR-6, Mahalaxmi Nagar, Indore – 452010",
};

export const HERO_CAPTIONS = [
  {
    num: "01",
    line1: "Class A–D & electrical",
    line2: "rapid flame knockdown",
  },
  {
    num: "02",
    line1: "25 Bar factory proofed",
    line2: "zero-weeping valves",
  },
  {
    num: "03",
    line1: "BIS, NBC & NFPA aligned",
    line2: "first-time NOC clearance",
  },
  {
    num: "04",
    line1: "25+ years in Indore",
    line2: "24/7 field support",
  },
] as const;

export const EQUIPMENT_CATALOG: EquipmentItem[] = [
  {
    id: "abc-extinguishers",
    code: "EQ-01",
    category: "portable",
    categoryLabel: "Portable Suppression",
    standard: "BIS IS 15683 · NFPA 10",
    name: "ABC Dry Powder & Clean Agent Extinguishers",
    shortDesc:
      "Seamless deep-drawn steel cylinders with EPDM hoses and instant squeeze-grip valves for Class A, B, C & electrical fires.",
    fullDesc:
      "Engineered for immediate first-response knockdown across commercial corridors, server rooms, and manufacturing shop floors. Built with corrosion-resistant internal linings, brass valve assemblies, and high-purity monoammonium phosphate or clean gas agents.",
    image: "/images/fire_extinguisher_trans.png",
    imageMode: "contain",
    imageAlt: "Suryaraj ABC dry chemical portable fire extinguisher with pressure gauge",
    highlightMetric: "4–9 kg · 35 Bar Burst",
    specs: [
      { label: "Standard", value: "BIS IS 15683 / NFPA 10" },
      { label: "Working Pressure", value: "15 Bar (Nitrogen Pressurized)" },
      { label: "Hydrostatic Test", value: "35 Bar Factory Proofed" },
      { label: "Fire Classes", value: "Class A, B, C & Live Electrical" },
      { label: "Body Construction", value: "Deep-Drawn Seamless Mild Steel" },
      { label: "Discharge Nozzle", value: "EPDM Braided Hose & Jet Horn" },
    ],
    applications: [
      "Manufacturing & CNC Shop Floors",
      "Electrical Substations & Panels",
      "Warehouses & Commercial Offices",
    ],
  },
  {
    id: "hose-reels",
    code: "EQ-02",
    category: "hydrant",
    categoryLabel: "First-Aid Riser Systems",
    standard: "IS 884 · EN 671-1",
    name: "Automatic Swing Fire Hose Reels",
    shortDesc:
      "Wall-mounted heavy-duty drum reels with 30m thermoplastic braided hose and shut-off branch nozzles for continuous water flow.",
    fullDesc:
      "Designed for instant one-person deployment inside multi-storey plants, hospitals, and logistics hubs. Features a heavy powder-coated steel drum, axial brass swivel joint, and automatic inlet stop valve pressurized straight from the building wet riser.",
    image: "/images/1.jpg",
    imageMode: "cover",
    imageAlt: "Wall-mounted red automatic fire hose reel paired with portable extinguisher",
    highlightMetric: "30m Hose · 12 Bar",
    specs: [
      { label: "Standard", value: "IS 884 / EN 671-1 Compliant" },
      { label: "Hose Length & Bore", value: "30 m × 19 mm / 25 mm Braided" },
      { label: "Working Pressure", value: "12 Bar Continuous Flow" },
      { label: "Drum Finish", value: "UV-Resistant Signal Red Powder Coat" },
      { label: "Swing Angle", value: "180° Wall Bracket Pivot" },
      { label: "Nozzle Type", value: "Gunmetal Jet / Spray / Shut-Off" },
    ],
    applications: [
      "High-Rise Commercial Corridors",
      "Textile & Packaging Facilities",
      "Institutional & Hospital Risers",
    ],
  },
  {
    id: "hydrant-cabinets",
    code: "EQ-03",
    category: "suppression",
    categoryLabel: "Station & Signage",
    standard: "NBC 2016 Part 4",
    name: "Hydrant Cabinets & Twin Suppression Stations",
    shortDesc:
      "Recessed stainless steel hose cabinets, twin extinguisher mounts, and photoluminescent statutory signage for code-compliant bays.",
    fullDesc:
      "Complete wall-integrated fire point assemblies ready for municipal fire brigade and TAC insurance audits. Combines weather-sealed stainless or MS enclosures with reinforced glass inspection doors, twin portable units, and high-visibility ISO safety plates.",
    image: "/images/3.jpg",
    imageMode: "cover",
    imageAlt: "Recessed fire hose cabinet with twin portable extinguishers and safety signage",
    highlightMetric: "100% NOC Ready",
    specs: [
      { label: "Code Compliance", value: "NBC 2016 Part 4 & TAC Norms" },
      { label: "Cabinet Material", value: "SS 304 Brushed / 16G MS Sheet" },
      { label: "Locking Hardware", value: "Break-Glass Latch & Key Box" },
      { label: "Signage Included", value: "Photoluminescent Extinguisher & Hose" },
      { label: "Configuration", value: "Single / Double Door Hose + Branch" },
      { label: "Mounting", value: "Flush Recessed or Surface Wall" },
    ],
    applications: [
      "Cleanrooms & Pharma Parks",
      "IT Campuses & Shopping Plazas",
      "Industrial Assembly Corridors",
    ],
  },
  {
    id: "landing-valves-deluge",
    code: "EQ-04",
    category: "hydrant",
    categoryLabel: "Hydrant & Deluge Hardware",
    standard: "BIS IS 908 · BS 336",
    name: "Landing Valves, Deluge Nozzles & SCBA Gear",
    shortDesc:
      "Forged gunmetal Grade LTB-2 landing valves, BS 336 instantaneous couplings, 1,200+ GPM deluge monitors, and SCBA kits.",
    fullDesc:
      "Heavy industrial perimeter defense engineered to survive monsoon corrosion and high-vibration turbine halls. Includes dual-outlet hydrant standposts, master stream deluge monitors, RRL delivery hoses, and positive-pressure breathing apparatus for emergency teams.",
    image: "/images/4.jpg",
    imageMode: "cover",
    imageAlt: "Industrial fire brigade bay with hoses, BS 336 couplings, nozzles, and SCBA units",
    highlightMetric: "1,200+ GPM · 25 Bar",
    specs: [
      { label: "Standards", value: "BIS IS 908 / IS 5290 / BS 336" },
      { label: "Valve Metallurgy", value: "Leaded Tin Bronze (Grade LTB-2)" },
      { label: "Proof Pressure", value: "25 Bar Hydraulic Factory Tested" },
      { label: "Deluge Capacity", value: "1,200+ GPM Master Stream" },
      { label: "Coupling Size", value: "63 mm Female Instantaneous BS 336" },
      { label: "Accessories", value: "RRL Hoses, Branch Pipes & SCBA Sets" },
    ],
    applications: [
      "Petrochemical & Fuel Terminals",
      "Steel Plants & Power Substations",
      "Logistics Parks & Ring Mains",
    ],
  },
];

export const TRACK_RECORD_METRICS = [
  { num: "1,200", unit: "+", desc: "Industrial Sites Equipped" },
  { num: "99.98", unit: "%", desc: "Zero-Leakage Valve Record" },
  { num: "25", unit: "+", desc: "Years in Fire Defense" },
  { num: "100", unit: "%", desc: "First-Time NOC Clearance" },
] as const;

export const STATUTORY_STANDARDS = [
  "BIS IS 908 Hydrants",
  "IS 15683 Extinguishers",
  "NBC 2016 Part 4",
  "NFPA 10, 14 & 24",
  "ISO 9001:2015",
] as const;

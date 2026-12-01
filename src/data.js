// Site content, written to the Oren voice guide: precise, calm, no superlatives,
// British spelling, numerals for numbers, no em dashes.
// Items marked PLACEHOLDER must be replaced with confirmed details before launch.

// "Marine fuels" -> "marine-fuels" (used for dropdown links)
export const slug = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export const company = {
  name: 'Oren Energy Service',
  tagline: 'Supply you can plan around.',
  shortLine: 'Energy, delivered as agreed.',
  phone: '+971 4 000 0000', // PLACEHOLDER
  whatsapp: '+971 50 000 0000', // PLACEHOLDER
  email: 'enquiries@orenenergy.example', // PLACEHOLDER
  address: 'Office 000, Business Bay, Dubai, United Arab Emirates', // PLACEHOLDER
  hours: 'Sunday to Thursday, 09:00 to 18:00 GST',
}

// Icons: see components/Icon.jsx
// group: 'products' (what we supply) or 'solutions' (trading services around the cargo)
export const services = [
  {
    group: 'products',
    icon: 'truck',
    title: 'Diesel and gasoline',
    short: 'Bulk road fuel delivered to site, on an agreed window.',
    long: 'Bulk supply of diesel and gasoline to industrial, construction and commercial sites. Each order has an agreed delivery window, and your account lead confirms dispatch and arrival.',
    specs: ['EN 590', 'Gasoil', 'Gasoline'],
  },
  {
    group: 'products',
    icon: 'ship',
    title: 'Marine fuels',
    short: 'Bunker supply to vessels at UAE ports and anchorages.',
    long: 'Supply of marine fuels to vessel operators and ship managers. Product is tested before delivery, and the bunker delivery note and sample are issued on every stem.',
    specs: ['VLSFO', 'MGO', 'HSFO'],
  },
  {
    group: 'products',
    icon: 'plane',
    title: 'Aviation fuel',
    short: 'Jet A-1 for operators and fuel distributors.',
    long: 'Supply of Jet A-1 for aviation operators and distributors, handled to aviation quality-control standards with full batch documentation.',
    specs: ['Jet A-1'],
  },
  {
    group: 'products',
    icon: 'gauge',
    title: 'LPG',
    short: 'Bulk LPG for industrial and commercial users.',
    long: 'Bulk LPG supply for industrial and commercial users, with delivery schedules set around your consumption so storage never runs short.',
    specs: ['Propane', 'Butane', 'LPG mix'],
  },
  {
    group: 'products',
    icon: 'flask',
    title: 'Naphtha',
    short: 'Light, heavy and full-range naphtha for petrochemical and blending use.',
    long: 'Supply of naphtha to petrochemical plants, refiners and blenders. Each cargo is inspected at loading, with a certificate of quality covering density, distillation range and PONA.',
    specs: ['Light naphtha', 'Heavy naphtha', 'Full-range naphtha'],
  },
  {
    group: 'products',
    icon: 'drop',
    title: 'Lubricants and base oils',
    short: 'Base oils and finished lubricants, supplied to specification.',
    long: 'Supply of base oils to blenders and finished lubricants to fleet and plant operators, each shipment with a certificate of analysis.',
    specs: ['Group I base oil', 'Group II base oil', 'Finished lubricants'],
  },
  {
    group: 'products',
    icon: 'crystal',
    title: 'Sulphur',
    short: 'Granular and lump sulphur in bulk, for fertiliser and industrial use.',
    long: 'Bulk supply of refinery-grade sulphur to fertiliser producers, acid plants and industrial users. Purity, moisture and ash content are tested and certified on every shipment.',
    specs: ['Granular', 'Lump', '99.5% min purity'],
  },
  {
    group: 'products',
    icon: 'sprout',
    title: 'Urea',
    short: 'Granular and prilled urea for agriculture and industry.',
    long: 'Supply of fertiliser-grade and technical-grade urea, bagged or in bulk, to distributors, blenders and industrial users. Nitrogen and biuret content are certified per shipment.',
    specs: ['46% N', 'Granular', 'Prilled'],
  },
  {
    group: 'solutions',
    icon: 'anchor',
    title: 'Shipping and chartering',
    short: 'Vessel chartering and freight for liquid and dry bulk cargoes.',
    long: 'We charter tankers and bulk carriers through our network of owners and operators, and manage the voyage from nomination to discharge. You get 1 schedule and 1 contact for the whole movement.',
    specs: ['Voyage charter', 'Time charter', 'FOB', 'CFR', 'CIF', 'DAP'],
  },
  {
    group: 'solutions',
    icon: 'tank',
    title: 'Storage',
    short: 'Tank storage at hub terminals in the Middle East and Asia.',
    long: 'Storage capacity arranged at terminals in the main trading hubs, for holding, blending and staging cargoes. Stock positions and inspection reports are shared with you on an agreed schedule.',
    specs: ['Holding', 'Blending', 'Transhipment'],
  },
  {
    group: 'solutions',
    icon: 'shield',
    title: 'Compliance and risk management',
    short: 'Sanctions, KYC and counterparty checks, with price and quality risk managed.',
    long: 'Every counterparty is screened for sanctions and checked for KYC and anti-money laundering before the first trade. We also help clients manage price exposure through hedging, and quality risk through independent inspection and testing.',
    specs: ['Sanctions screening', 'KYC and AML', 'Price hedging', 'Quality testing'],
  },
]

export const serviceGroups = [
  { id: 'products', label: 'Products', items: services.filter((s) => s.group === 'products') },
  { id: 'solutions', label: 'Trading solutions', items: services.filter((s) => s.group === 'solutions') },
]

// Core messages and the proof behind each one (from the brand kit)
export const promises = [
  { icon: 'clock', title: 'Supply you can plan around', proof: 'Agreed delivery windows, met and reported.' },
  { icon: 'document', title: 'Specification you can trust', proof: 'Third-party inspection and a certificate of quality on every delivery.' },
  { icon: 'gauge', title: 'One accountable contact', proof: 'A named account lead from enquiry to discharge.' },
  { icon: 'shield', title: 'Compliance built in', proof: 'KYC and sanctions screening on every counterparty.' },
]

export const sectors = ['Industrial', 'Construction', 'Marine', 'Aviation', 'Power', 'Petrochemicals', 'Agriculture', 'Distributors', 'Trading houses']

export const products = ['EN 590', 'Jet A-1', 'VLSFO', 'MGO', 'LPG', 'Naphtha', 'Sulphur', 'Urea', 'Base oils']

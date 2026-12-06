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
  },
  {
    group: 'products',
    icon: 'ship',
    title: 'Marine fuels',
    short: 'Bunker supply to vessels at UAE ports and anchorages.',
    long: 'Supply of marine fuels to vessel operators and ship managers. Product is tested before delivery, and the bunker delivery note and sample are issued on every stem.',
  },
  {
    group: 'products',
    icon: 'plane',
    title: 'Aviation fuel',
    short: 'Jet A-1 for operators and fuel distributors.',
    long: 'Supply of Jet A-1 for aviation operators and distributors, handled to aviation quality-control standards with full batch documentation.',
  },
  {
    group: 'products',
    icon: 'gauge',
    title: 'LPG',
    short: 'Bulk LPG for industrial and commercial users.',
    long: 'Bulk LPG supply for industrial and commercial users, with delivery schedules set around your consumption so storage never runs short.',
  },
  {
    group: 'products',
    icon: 'flask',
    title: 'Naphtha',
    short: 'Light, heavy and full-range naphtha for petrochemical and blending use.',
    long: 'Supply of naphtha to petrochemical plants, refiners and gasoline blenders, by full cargo or part parcel.',
  },
  {
    group: 'products',
    icon: 'drop',
    title: 'Lubricants and base oils',
    short: 'Base oils and finished lubricants, supplied to specification.',
    long: 'Supply of base oils to blenders and finished lubricants to fleet and plant operators, each shipment with a certificate of analysis.',
  },
  {
    group: 'products',
    icon: 'crystal',
    title: 'Sulphur',
    short: 'Granular and lump sulphur in bulk, for industrial and fertiliser production.',
    long: 'Bulk supply of refinery-grade sulphur, a by-product of oil and gas processing, to acid plants, fertiliser producers and industrial users.',
  },
  {
    group: 'solutions',
    icon: 'anchor',
    title: 'Shipping and chartering',
    short: 'Vessel chartering and freight for liquid and dry bulk cargoes.',
    long: 'We charter tankers and bulk carriers through our network of owners and operators, and manage the voyage from nomination to discharge. You get 1 schedule and 1 contact for the whole movement.',
  },
  {
    group: 'solutions',
    icon: 'shield',
    title: 'Compliance and risk management',
    short: 'Compliance and trade documentation handled, with price risk managed.',
    long: 'Every trade runs under our written compliance policy, with contracts and shipping documents handled before the cargo moves. We also help clients manage price exposure on oil and gas products through hedging.',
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
  { icon: 'shield', title: 'Compliance built in', proof: 'A written compliance policy applied to every trade.' },
]


export const products = ['EN 590', 'Jet A-1', 'VLSFO', 'MGO', 'LPG', 'Naphtha', 'Sulphur', 'Base oils']

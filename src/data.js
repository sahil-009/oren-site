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
export const services = [
  {
    icon: 'truck',
    title: 'Diesel and gasoline',
    short: 'Bulk road fuel delivered to site, on an agreed window.',
    long: 'Bulk supply of diesel and gasoline to industrial, construction and commercial sites. Each order has an agreed delivery window, and your account lead confirms dispatch and arrival.',
    specs: ['EN 590', 'Gasoil', 'Gasoline'],
  },
  {
    icon: 'ship',
    title: 'Marine fuels',
    short: 'Bunker supply to vessels at UAE ports and anchorages.',
    long: 'Supply of marine fuels to vessel operators and ship managers. Product is tested before delivery, and the bunker delivery note and sample are issued on every stem.',
    specs: ['VLSFO', 'MGO', 'HSFO'],
  },
  {
    icon: 'plane',
    title: 'Aviation fuel',
    short: 'Jet A-1 for operators and fuel distributors.',
    long: 'Supply of Jet A-1 for aviation operators and distributors, handled to aviation quality-control standards with full batch documentation.',
    specs: ['Jet A-1'],
  },
  {
    icon: 'gauge',
    title: 'LPG',
    short: 'Bulk LPG for industrial and commercial users.',
    long: 'Bulk LPG supply for industrial and commercial users, with delivery schedules set around your consumption so storage never runs short.',
    specs: ['Propane', 'Butane', 'LPG mix'],
  },
  {
    icon: 'drop',
    title: 'Lubricants and base oils',
    short: 'Base oils and finished lubricants, supplied to specification.',
    long: 'Supply of base oils to blenders and finished lubricants to fleet and plant operators, each shipment with a certificate of analysis.',
    specs: ['Group I base oil', 'Group II base oil', 'Finished lubricants'],
  },
  {
    icon: 'pipeline',
    title: 'Trading and logistics',
    short: 'Sourcing, storage and shipping for trading clients.',
    long: 'Physical sourcing and sale of petroleum products for trading clients, with storage, inspection and shipping arranged and documented end to end.',
    specs: ['FOB', 'CFR', 'CIF', 'DAP'],
  },
]

// Core messages and the proof behind each one (from the brand kit)
export const promises = [
  { icon: 'clock', title: 'Supply you can plan around', proof: 'Agreed delivery windows, met and reported.' },
  { icon: 'document', title: 'Specification you can trust', proof: 'Third-party inspection and a certificate of quality on every delivery.' },
  { icon: 'gauge', title: 'One accountable contact', proof: 'A named account lead from enquiry to discharge.' },
  { icon: 'shield', title: 'Compliance built in', proof: 'KYC and sanctions screening on every counterparty.' },
]

export const sectors = ['Industrial', 'Construction', 'Marine', 'Aviation', 'Power', 'Distributors', 'Trading houses']

export const products = ['EN 590', 'Jet A-1', 'VLSFO', 'MGO', 'LPG', 'Group II base oil']

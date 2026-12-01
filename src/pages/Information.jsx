import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import Icon from '../components/Icon.jsx'
import PhotoBand from '../components/PhotoBand.jsx'
import { promises } from '../data.js'

const facts = [
  { label: 'Headquarters', value: 'Dubai, UAE' },
  { label: 'Category', value: 'Energy trading, supply and logistics' },
  { label: 'Region', value: 'GCC and beyond' },
  { label: 'Contact model', value: '1 named account lead per client' },
]

const beliefs = [
  { title: 'Reliability is a number, not an adjective.', text: 'On time, on specification, on quantity. If we cannot measure it, we do not claim it.' },
  { title: 'The best supplier is the one you never have to chase.', text: 'Proactive updates beat apologetic ones. You hear about a change before you have to ask.' },
  { title: 'Clarity is a competitive advantage.', text: 'Plain language and full specifications build trust faster than any slogan.' },
]

const compliance = [
  { icon: 'shield', title: 'Sanctions, KYC and AML', text: 'Screening and anti-money laundering checks on every counterparty before the first trade.' },
  { icon: 'document', title: 'Documentation standards', text: 'Certificates of quality, delivery notes and invoices that clear first time.' },
  { icon: 'gauge', title: 'Risk management', text: 'Price exposure managed through hedging, credit risk through counterparty review, and quality risk through independent testing.' },
  { icon: 'clock', title: 'Licences', text: 'Trade licence and permits held in the UAE. Details available on request.' },
]

const faqs = [
  { q: 'Which products do you supply?', a: 'Diesel (EN 590), gasoline, marine fuels (VLSFO, MGO), Jet A-1, LPG, naphtha, base oils and finished lubricants, plus sulphur and urea in bulk.' },
  { q: 'Where do you deliver?', a: 'Across the UAE, and to other GCC markets by agreement. Tell us the location and we will confirm.' },
  { q: 'What documents come with a delivery?', a: 'A certificate of quality, a delivery note and an invoice. Inspection reports are available on request.' },
  { q: 'Can you handle shipping, storage and compliance for us?', a: 'Yes. We charter vessels, arrange tank storage at hub terminals, and run sanctions, KYC and AML checks. These can be taken with a cargo or on their own.' },
  { q: 'Can you share prices online?', a: 'Pricing depends on grade, quantity and location. Happy to discuss that directly. Message us or email the team.' },
  { q: 'How do I open an account?', a: 'Send us your requirement. Your account lead will guide you through onboarding and KYC.' },
]

export default function Information() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <>
      <PageHeader
        eyebrow="Information"
        image="sea.jpg"
        title="About Oren Energy Service"
        subtitle="Who we are, how we work and what you can hold us to."
      />

      <section className="section" data-theme="light">
        <div className="container intro">
          <div>
            <span className="eyebrow">Who we are</span>
            <span className="rule" aria-hidden="true" />
            <h2>A UAE energy company that makes reliability visible.</h2>
          </div>
          <div>
            <p className="lead">
              Oren Energy Service sources, trades and delivers petroleum products
              and energy services for industrial, commercial and trading clients
              across the Gulf and beyond.
            </p>
            <p>
              We publish clear specifications, honest delivery windows and one
              accountable contact from enquiry to discharge. What we commit to,
              we deliver. What we cannot commit to, we say early.
            </p>
          </div>
        </div>
        <div className="container">
          <dl className="facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">What we believe</span>
              <span className="rule" aria-hidden="true" />
              <h2>Our point of view</h2>
            </div>
          </div>
          <ol className="beliefs">
            {beliefs.map((b, i) => (
              <li key={b.title}>
                <span className="mono step-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PhotoBand image="cta.jpg" eyebrow="Our standard">
        What we commit to, we deliver. What we cannot commit to, we say early.
      </PhotoBand>

      <section className="section" data-theme="light" style={{ background: 'var(--surface-raised)' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Our promises</span>
              <span className="rule" aria-hidden="true" />
              <h2>What we commit to, and the proof</h2>
            </div>
          </div>
          <div className="promise-grid">
            {promises.map((p) => (
              <div key={p.title} className="promise">
                <Icon name={p.icon} size={28} />
                <h3>{p.title}</h3>
                <p>{p.proof}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Compliance</span>
              <span className="rule" aria-hidden="true" />
              <h2>Built into every trade</h2>
            </div>
          </div>
          <div className="promise-grid">
            {compliance.map((c) => (
              <div key={c.title} className="promise">
                <Icon name={c.icon} size={28} />
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" data-theme="light">
        <div className="container faq-wrap">
          <div>
            <span className="eyebrow">Questions</span>
            <span className="rule" aria-hidden="true" />
            <h2>Frequently asked</h2>
          </div>
          <div>
            {faqs.map((f, i) => (
              <div key={f.q} className="faq">
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>
                  {f.q}
                  <span aria-hidden="true">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <p>{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

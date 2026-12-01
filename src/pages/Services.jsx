import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import Icon from '../components/Icon.jsx'
import PhotoBand from '../components/PhotoBand.jsx'
import { serviceGroups, slug } from '../data.js'

const steps = [
  { title: 'Requirement', text: 'You share the product, grade, quantity, location and date.' },
  { title: 'Offer', text: 'Your account lead confirms availability and sends a firm offer.' },
  { title: 'Delivery', text: 'Product is inspected and delivered within the agreed window.' },
  { title: 'Documentation', text: 'Certificate of quality, delivery note and invoice, issued first time.' },
]

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        image="pipes.jpg"
        title="Energy products and trading solutions"
        subtitle="8 product lines and 3 trading solutions for industrial, commercial and trading clients. Every one with a specification, an agreed window and a named contact."
      />

      {serviceGroups.map((g, gi) => (
      <Fragment key={g.id}>
      {gi > 0 && (
        <PhotoBand image="about.jpg" eyebrow="Around the cargo">
          Shipping, storage and compliance, arranged around your product and run by the same named contact.
        </PhotoBand>
      )}
      <section className="section" data-theme="light"
        style={gi ? { background: 'var(--surface-raised)' } : undefined}>
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">{String(gi + 1).padStart(2, '0')}</span>
              <span className="rule" aria-hidden="true" />
              <h2>{g.label}</h2>
            </div>
          </div>
        </div>
        <div className="container service-list">
          {g.items.map((s, i) => (
            <article key={s.title} id={slug(s.title)} className="service-row">
              <span className="row-num mono">{String(i + 1).padStart(2, '0')}</span>
              <div className="row-title">
                <Icon name={s.icon} size={28} />
                <h3>{s.title}</h3>
              </div>
              <p>{s.long}</p>
              <span className="specs">
                {s.specs.map((x) => (
                  <span key={x} className="spec">{x}</span>
                ))}
              </span>
            </article>
          ))}
        </div>
      </section>
      </Fragment>
      ))}

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Process</span>
              <span className="rule" aria-hidden="true" />
              <h2>From requirement to discharge</h2>
            </div>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="mono step-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cta photo-bg" style={{ '--photo': 'url(/images/cta.jpg)' }}>
        <div className="container cta-inner">
          <div>
            <span className="rule" aria-hidden="true" />
            <h2>Need a product not listed here?</h2>
            <p>Send the grade and specification. We will tell you plainly whether we can supply it.</p>
          </div>
          <Link to="/contact" className="btn btn-gold">Send us your requirement</Link>
        </div>
      </section>
    </>
  )
}

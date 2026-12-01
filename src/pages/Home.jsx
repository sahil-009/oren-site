import { Link } from 'react-router-dom'
import { company, serviceGroups, promises, sectors, products, slug } from '../data.js'
import Icon from '../components/Icon.jsx'

export default function Home() {
  return (
    <>
      {/* The hero photo's gold curve is this page's arc device, so <Arc /> is not used here. */}
      <section className="hero photo-bg" style={{ '--photo': 'url(/images/hero.jpg)' }}>
        <div className="container hero-inner">
          <span className="eyebrow">Energy supply · United Arab Emirates</span>
          <span className="rule" aria-hidden="true" />
          <h1>{company.tagline}</h1>
          <p className="lead">
            Oren Energy Service sources, trades and delivers petroleum products,
            petrochemicals and fertilisers for industrial, commercial and trading clients across the Gulf and
            beyond.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-gold">Send us your requirement</Link>
            <Link to="/services" className="btn btn-line">View services</Link>
          </div>
        </div>
        <div className="container hero-products">
          <span className="label">Products</span>
          <ul>
            {products.map((p) => (
              <li key={p} className="mono">{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" data-theme="light">
        <div className="container intro intro-photo">
          <div className="photo-panel" style={{ '--photo': 'url(/images/about.jpg)' }} aria-hidden="true" />
          <div>
            <span className="eyebrow">How we work</span>
            <span className="rule" aria-hidden="true" />
            <h2>Reliability is a number, not an adjective.</h2>
            <p className="lead">
              On time, on specification, on quantity. Every order has an agreed
              delivery window, a certificate of quality and one named contact who
              answers for it.
            </p>
            <p>
              If a delivery is going to move, you hear it from us first, with the
              reason and the time of the next update.
            </p>
            <Link to="/information" className="link-line">About Oren</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Services</span>
              <span className="rule" aria-hidden="true" />
              <h2>What we supply and arrange</h2>
            </div>
            <Link to="/services" className="link-line">All services</Link>
          </div>
          {serviceGroups.map((g) => (
            <div key={g.id} className="tile-group">
              <span className="label">{g.label}</span>
              <div className={`tile-grid tile-grid-${g.id}`}>
                {g.items.map((s) => (
                  <Link key={s.title} to={`/services#${slug(s.title)}`} className="tile">
                    <Icon name={s.icon} size={28} />
                    <h3>{s.title}</h3>
                    <p>{s.short}</p>
                    <span className="specs">
                      {s.specs.map((x) => (
                        <span key={x} className="spec">{x}</span>
                      ))}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" data-theme="light" style={{ background: 'var(--surface-raised)' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">What we commit to</span>
              <span className="rule" aria-hidden="true" />
              <h2>Four promises, each one checkable</h2>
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

      <section className="strip">
        <div className="container strip-inner">
          <span className="label">Clients we supply</span>
          <ul>
            {sectors.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cta photo-bg" style={{ '--photo': 'url(/images/cta.jpg)' }}>
        <div className="container cta-inner">
          <div>
            <span className="rule" aria-hidden="true" />
            <h2>Planning your next delivery?</h2>
            <p>Share the product, quantity and location. Your account lead will reply with a firm offer.</p>
          </div>
          <Link to="/contact" className="btn btn-gold">Send us your requirement</Link>
        </div>
      </section>
    </>
  )
}

import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import Icon from '../components/Icon.jsx'
import { company, serviceGroups } from '../data.js'

const empty = {
  name: '', company: '', email: '', phone: '',
  product: '', quantity: '', unit: 'MT', location: '', date: '', message: '',
}

const tel = (n) => `tel:${n.replace(/\s/g, '')}`

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [sent, setSent] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    // Sample only: connect this to an email service or backend later.
    setSent(true)
    setForm(empty)
  }

  const details = [
    { label: 'Office', value: company.address },
    { label: 'Phone', value: company.phone, href: tel(company.phone), mono: true },
    { label: 'WhatsApp Business', value: company.whatsapp, href: `https://wa.me/${company.whatsapp.replace(/\D/g, '')}`, mono: true },
    { label: 'Email', value: company.email, href: `mailto:${company.email}` },
    { label: 'Hours', value: company.hours },
  ]

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        image="hero.jpg"
        title="Send us your requirement"
        subtitle="Tell us the product, quantity, location and date. A named account lead will reply within 1 business day."
      />

      <section className="section" data-theme="light">
        <div className="container contact-grid">
          <div>
            <h2>Dubai office</h2>
            <dl className="details">
              {details.map((d) => (
                <div key={d.label}>
                  <dt>{d.label}</dt>
                  <dd className={d.mono ? 'mono' : ''}>
                    {d.href ? <a href={d.href}>{d.value}</a> : d.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="note">
              <Icon name="shield" size={20} />
              Pricing, volumes and counterparties are discussed directly, never in public channels.
            </p>
          </div>

          <form className="contact-form" onSubmit={submit}>
            {sent && (
              <div className="success" role="status">
                Requirement received. Your account lead will reply within 1 business day.
              </div>
            )}
            <fieldset>
              <legend>Your details</legend>
              <div className="form-row">
                <label>
                  Full name *
                  <input name="name" value={form.name} onChange={update} required autoComplete="name" />
                </label>
                <label>
                  Company *
                  <input name="company" value={form.company} onChange={update} required autoComplete="organization" />
                </label>
              </div>
              <div className="form-row">
                <label>
                  Email *
                  <input type="email" name="email" value={form.email} onChange={update} required autoComplete="email" />
                </label>
                <label>
                  Phone
                  <input type="tel" name="phone" value={form.phone} onChange={update} autoComplete="tel" />
                </label>
              </div>
            </fieldset>

            <fieldset>
              <legend>Requirement</legend>
              <div className="form-row">
                <label>
                  Product
                  <select name="product" value={form.product} onChange={update}>
                    <option value="">Select a product</option>
                    {serviceGroups.map((g) => (
                      <optgroup key={g.id} label={g.label}>
                        {g.items.map((s) => (
                          <option key={s.title}>{s.title}</option>
                        ))}
                      </optgroup>
                    ))}
                    <option>Other</option>
                  </select>
                </label>
                <div className="qty">
                  <label>
                    Quantity
                    <input name="quantity" inputMode="decimal" className="mono" value={form.quantity} onChange={update} />
                  </label>
                  <label>
                    Unit
                    <select name="unit" value={form.unit} onChange={update} className="mono">
                      <option>MT</option>
                      <option>m³</option>
                      <option>bbl</option>
                      <option>litres</option>
                    </select>
                  </label>
                </div>
              </div>
              <div className="form-row">
                <label>
                  Delivery location or port
                  <input name="location" value={form.location} onChange={update} />
                </label>
                <label>
                  Required by
                  <input type="date" name="date" className="mono" value={form.date} onChange={update} />
                </label>
              </div>
              <label>
                Specification and notes *
                <textarea name="message" rows="4" value={form.message} onChange={update} required />
              </label>
            </fieldset>

            <button type="submit" className="btn btn-dark">Send requirement</button>
          </form>
        </div>
      </section>

      <section className="map">
        <iframe
          title="Office location"
          src="https://www.google.com/maps?q=Business+Bay+Dubai&output=embed"
          loading="lazy"
        />
      </section>
    </>
  )
}

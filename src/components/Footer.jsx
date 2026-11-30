import { Link } from 'react-router-dom'
import { company, services, slug } from '../data.js'

const tel = (n) => `tel:${n.replace(/\s/g, '')}`

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src="/brand/oren-lockup-white.svg" alt="Oren Energy Service" width="160" height="60" />
          <p>{company.shortLine}</p>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/information">Information</Link></li>
            <li><Link to="/contact">Contact us</Link></li>
          </ul>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            {services.map((s) => (
              <li key={s.title}>
                <Link to={`/services#${slug(s.title)}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>{company.address}</li>
            <li><a className="mono" href={tel(company.phone)}>{company.phone}</a></li>
            <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span>
        <span>Dubai, United Arab Emirates</span>
      </div>
    </footer>
  )
}

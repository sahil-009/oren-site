import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { serviceGroups, slug } from '../data.js'
import Icon from './Icon.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [subOpen, setSubOpen] = useState(false)

  const close = () => {
    setOpen(false)
    setSubOpen(false)
    document.activeElement?.blur() // lets the hover dropdown close after a click
  }

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" onClick={close} className="nav-logo">
          <img src="/brand/oren-logo-white.svg" alt="Oren Energy Service" width="99" height="28" />
        </Link>

        <button
          className="menu-btn"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/" end onClick={close}>Home</NavLink>

          <div className={`dropdown ${subOpen ? 'sub-open' : ''}`}>
            <div className="dropdown-head">
              <NavLink to="/services" onClick={close}>
                Services <span className="caret" aria-hidden="true" />
              </NavLink>
              <button
                className="sub-toggle"
                aria-label="Show services"
                aria-expanded={subOpen}
                onClick={() => setSubOpen((s) => !s)}
              >
                {subOpen ? '−' : '+'}
              </button>
            </div>
            <div className="dropdown-menu">
              {serviceGroups.map((g) => (
                <div key={g.id} className="dropdown-group">
                  <span className="label">{g.label}</span>
                  {g.items.map((s) => (
                    <Link key={s.title} to={`/services#${slug(s.title)}`} onClick={close}>
                      <Icon name={s.icon} size={20} />
                      <strong>{s.title}</strong>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <NavLink to="/information" onClick={close}>Information</NavLink>
          <NavLink to="/contact" onClick={close}>Contact us</NavLink>
          <Link to="/contact" className="btn btn-gold nav-cta" onClick={close}>
            Send a requirement
          </Link>
        </nav>
      </div>
    </header>
  )
}

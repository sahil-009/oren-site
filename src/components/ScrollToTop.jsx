import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Scrolls to the top on page change, or to #section when the link has one
// (e.g. /services#lpg from the Services dropdown).
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    // Wait a moment so the new page and the closing menu have settled.
    const t = setTimeout(() => {
      const el = document.getElementById(hash.slice(1))
      if (!el) return
      const header = document.querySelector('.navbar')?.offsetHeight || 0
      const top = el.getBoundingClientRect().top + window.scrollY - header - 20
      window.scrollTo({ top, behavior: 'smooth' })
      el.classList.add('highlight')
      setTimeout(() => el.classList.remove('highlight'), 2000)
    }, 100)
    return () => clearTimeout(t)
  }, [pathname, hash])

  return null
}

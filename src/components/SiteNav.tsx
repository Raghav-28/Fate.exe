import { NavLink } from 'react-router-dom'

export function SiteNav() {
  return (
    <nav className="site-nav" aria-label="Experience">
      <NavLink to="/tarot" className={({ isActive }) => `site-nav-link${isActive ? ' is-active' : ''}`}>
        Tarot
      </NavLink>
      <span className="site-nav-sep" aria-hidden="true">/</span>
      <NavLink to="/numerology" className={({ isActive }) => `site-nav-link${isActive ? ' is-active' : ''}`}>
        Numerology
      </NavLink>
    </nav>
  )
}

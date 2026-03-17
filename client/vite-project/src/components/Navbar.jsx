import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => {
    setMenuOpen(false)
  }

  const getNavClass = ({ isActive }) => {
    return `modern-nav-link${isActive ? ' modern-nav-link-active' : ''}`
  }

  return (
    <header className="modern-nav-wrap">
      <nav className="modern-nav" aria-label="Main navigation">
        <NavLink className="modern-brand" to="/" onClick={closeMenu}>
          <span className="modern-brand-dot" aria-hidden="true"></span>
          Kunal
        </NavLink>

        <button
          className="modern-menu-button"
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="modern-nav-links"
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div id="modern-nav-links" className={`modern-nav-links${menuOpen ? ' open' : ''}`}>
          <NavLink className={getNavClass} to="/" onClick={closeMenu} end>Home</NavLink>
          <NavLink className={getNavClass} to="/projects" onClick={closeMenu}>Projects</NavLink>
          <NavLink className={getNavClass} to="/concepts" onClick={closeMenu}>Learned Concepts</NavLink>
        </div>
      </nav>
    </header>
  )
}

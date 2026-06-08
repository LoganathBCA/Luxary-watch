import { useState, useEffect, useCallback } from 'react'
import './Navbar.css'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // --- Part B: Scroll listener → toggle .scrolled class ---
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    // Run once on mount in case page loads already scrolled
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // --- Part B: Close mobile menu on resize to desktop ---
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMobileMenuOpen(false)
      }
    }
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // --- Part B: Smooth scroll to section anchors on link click ---
  const handleNavLinkClick = useCallback((e, targetId) => {
    e.preventDefault()
    setIsMobileMenuOpen(false)

    const target = document.querySelector(targetId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  // Lock/unlock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  return (
    <nav
      className={`navbar${isScrolled ? ' scrolled' : ''}`}
      aria-label="Main navigation"
    >
      <div className="navbar-container">

        {/* Logo — scrolls to top on click */}
        <a
          href="#hero"
          className="navbar-logo"
          onClick={(e) => handleNavLinkClick(e, '#hero')}
          aria-label="Aether Chrono — back to top"
        >
          Aether Chrono
        </a>

        {/* Mobile hamburger toggle */}
        <button
          className={`navbar-toggle${isMobileMenuOpen ? ' active' : ''}`}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="navbar-links"
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>

        {/* Nav links */}
        <ul
          id="navbar-links"
          className={`navbar-links${isMobileMenuOpen ? ' active' : ''}`}
          role="list"
        >
          {[
            { label: 'Collections', href: '#collections' },
            { label: 'Technology',  href: '#technology'  },
            { label: 'Craftsmanship', href: '#craftsmanship' },
            { label: 'Contact',    href: '#contact'     },
          ].map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="navbar-link"
                onClick={(e) => handleNavLinkClick(e, href)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

      </div>
    </nav>
  )
}

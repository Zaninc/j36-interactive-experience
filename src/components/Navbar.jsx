import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const LINKS = [
  ['overview', 'Overview'],
  ['engineering', 'Engineering'],
  ['performance', 'Performance'],
  ['gallery', 'Gallery'],
  ['timeline', 'Timeline'],
]

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      className={`nav ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 2.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="nav-inner">
        <button className="nav-logo" onClick={() => onNavigate('hero')} aria-label="J-36 home">
          <svg viewBox="0 0 32 32" fill="none">
            <path
              d="M16 2 L26 20 L27.5 24 L18 21.5 L20 26 L16 24.5 L12 26 L14 21.5 L4.5 24 L6 20 Z"
              fill="#F8FAFC"
            />
          </svg>
          J-36
        </button>

        <div className="nav-links">
          {LINKS.map(([id, name]) => (
            <button key={id} onClick={() => onNavigate(id)}>
              {name}
            </button>
          ))}
        </div>

        <a
          className="nav-contact"
          href="#contact"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('contact')
          }}
        >
          Contact
        </a>
      </div>
    </motion.nav>
  )
}

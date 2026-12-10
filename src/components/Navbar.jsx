import { useState } from 'react'
import Button from './Button.jsx'
import { Link } from './RouteLink.jsx'
import profile from '../data/profile.js'
import profilePhoto from '../assets/yohannes.jpg'

const navigation = [
  { label: 'About', href: '/#about' },
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" href="/" aria-label={`${profile.name}, home`}>
          <img className="brand-mark" src={profilePhoto} alt="" />
          <span>{profile.name}<span className="brand-dot">.</span></span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <nav className={`main-nav ${menuOpen ? 'main-nav--open' : ''}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>
          ))}
          <Link href="/projects" onClick={() => setMenuOpen(false)}>All projects</Link>
          <Button href="/#contact" variant="small" onClick={() => setMenuOpen(false)}>Contact <span aria-hidden="true">↗</span></Button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar

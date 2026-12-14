import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
const links = [['Home', '#home'], ['About Us', '#about'], ['Products', '#products'], ['Brands', '#brands'], ['Gallery', '#gallery'], ['Contact', '#contact']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 30)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])
  return (
    <header className={`nav ${solid || open ? 'solid' : ''}`}>
      <div className="wrap nav-in">
        <a href="#home" className="nav-logo" onClick={() => setOpen(false)}><Logo /></a>
        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main">
          {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
          <a href="#enquiry" className="btn btn-red nav-cta-m" onClick={() => setOpen(false)}>Wholesale Enquiry</a>
        </nav>
        <a href="#enquiry" className="btn btn-red nav-cta">Wholesale Enquiry</a>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  )
}

import { Instagram, Phone, Mail } from 'lucide-react'
import Logo from './Logo.jsx'
import { categories } from '../data/categories.js'
import { PHONE, EMAIL, INSTAGRAM, ADDRESS } from '../utils/whatsapp.js'
export default function Footer() {
  return (
    <footer className="foot">
      <div className="spectrum" aria-hidden="true" />
      <div className="wrap foot-grid">
        <div><Logo /><p className="foot-about">Wholesale LED TVs, audio systems and home appliances for retailers, dealers and bulk buyers in Nellore, Andhra Pradesh.</p>
          <div className="social"><a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={20} /></a><a href="tel:+918187098693" aria-label="Call"><Phone size={20} /></a><a href={`mailto:${EMAIL}`} aria-label="Email"><Mail size={20} /></a></div></div>
        <div><h4>Quick Links</h4>{[['Home', '#home'], ['About Us', '#about'], ['Products', '#products'], ['Brands', '#brands'], ['Gallery', '#gallery'], ['Contact', '#contact']].map(([l, h]) => <a key={h} href={h}>{l}</a>)}</div>
        <div><h4>Categories</h4>{categories.map(c => <a key={c.id} href="#products">{c.title}</a>)}</div>
        <div><h4>Visit Us</h4><address>{ADDRESS.map(l => <span key={l}>{l}</span>)}</address><a href="tel:+918187098693">{PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
      </div>
      <p className="copy wrap">© {new Date().getFullYear()} Tayyaba Electronics &amp; Electricals. All rights reserved.</p>
    </footer>
  )
}

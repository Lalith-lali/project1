import { useState } from 'react'
import { Phone, Mail, Instagram, MapPin, MessageCircle, Globe } from 'lucide-react'
import { PHONE, EMAIL, INSTAGRAM, ADDRESS, waLink } from '../utils/whatsapp.js'
const cats = ['LED & Smart TVs', 'Android & 4K TVs', 'Speakers & Audio Systems', 'Soundbars & Home Theatre', 'Refrigerators', 'Washing Machines', 'Home Appliances', 'Electronics Accessories']
const empty = { name: '', shop: '', phone: '', category: '', qty: '', message: '' }
function check(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your full name.'
  if (v.shop.trim().length < 2) e.shop = 'Enter your business or shop name.'
  if (!/^[6-9]\d{9}$/.test(v.phone.replace(/[\s-]/g, '').replace(/^(\+91|91|0)/, ''))) e.phone = 'Enter a valid 10-digit Indian mobile number.'
  if (!v.category) e.category = 'Choose a product category.'
  if (!/^\d+$/.test(v.qty.trim()) || Number(v.qty) < 1) e.qty = 'Enter the quantity as a number.'
  return e
}
export default function Contact() {
  const [v, setV] = useState(empty)
  const [err, setErr] = useState({})
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: undefined }) }
  const submit = (e) => {
    e.preventDefault()
    const er = check(v); setErr(er)
    if (Object.keys(er).length) return
    const msg = `*New Wholesale Enquiry*\n\nName: ${v.name}\nBusiness / Shop: ${v.shop}\nPhone: ${v.phone}\nProduct Category: ${v.category}\nQuantity Required: ${v.qty}\nMessage: ${v.message || '-'}`
    window.open(waLink(msg), '_blank', 'noopener')
  }
  const F = ({ id, label, children }) => (<div className="field"><label htmlFor={id}>{label}</label>{children}{err[id] && <span className="err" role="alert">{err[id]}</span>}</div>)
  return (
    <section id="contact" className="sec light">
      <div className="wrap">
        <div className="sec-head reveal"><h2>Let's Connect</h2><p>Visit the shop, call us or send an enquiry on WhatsApp.</p></div>
        <div className="contact-grid">
          <div className="contact-info reveal">
            <h3>Tayyaba Electronics &amp; Electricals</h3>
            <ul>
              <li><Phone size={20} /><a href="tel:+918187098693">{PHONE}</a></li>
              <li><MessageCircle size={20} /><a href={waLink('Hello Tayyaba Electronics')} target="_blank" rel="noreferrer">Chat on WhatsApp</a></li>
              <li><Mail size={20} /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><Globe size={20} /><span>www.tayyaba.com</span></li>
              <li><Instagram size={20} /><a href={INSTAGRAM} target="_blank" rel="noreferrer">TAYYABA_LED_TV</a></li>
              <li><MapPin size={20} /><address>{ADDRESS.map(l => <span key={l}>{l}</span>)}</address></li>
            </ul>
            <iframe title="Tayyaba Electronics location on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent('Tayyaba Electronics, Annam Vari Street, Trunk Road, Nellore 524001, Andhra Pradesh')}&output=embed`} />
          </div>
          <form id="contact-form" className="form reveal" onSubmit={submit} noValidate>
            <h3>Wholesale Enquiry</h3>
            <div className="row2">
              <F id="name" label="Full Name"><input id="name" value={v.name} onChange={set('name')} autoComplete="name" /></F>
              <F id="shop" label="Business / Shop Name"><input id="shop" value={v.shop} onChange={set('shop')} autoComplete="organization" /></F>
            </div>
            <div className="row2">
              <F id="phone" label="Phone Number"><input id="phone" type="tel" inputMode="tel" value={v.phone} onChange={set('phone')} autoComplete="tel" /></F>
              <F id="category" label="Product Category">
                <select id="category" value={v.category} onChange={set('category')}><option value="">Select a category</option>{cats.map(c => <option key={c}>{c}</option>)}</select>
              </F>
            </div>
            <F id="qty" label="Quantity Required"><input id="qty" inputMode="numeric" value={v.qty} onChange={set('qty')} /></F>
            <F id="message" label="Message"><textarea id="message" rows="4" value={v.message} onChange={set('message')} /></F>
            <button className="btn btn-red" type="submit"><MessageCircle size={18} /> Send Enquiry on WhatsApp</button>
          </form>
        </div>
      </div>
    </section>
  )
}

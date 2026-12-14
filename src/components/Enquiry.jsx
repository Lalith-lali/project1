import { MessageCircle } from 'lucide-react'
import { waLink } from '../utils/whatsapp.js'
export default function Enquiry() {
  return (
    <section id="enquiry" className="cta">
      <div className="wrap cta-in reveal">
        <h2>Let's Build Better Business Together.</h2>
        <p>Looking for a reliable source for wholesale TVs and electronics? Connect with Tayyaba Electronics &amp; Electricals for product enquiries and bulk purchasing.</p>
        <div className="btn-row center">
          <a href="#contact-form" className="btn btn-red">Get Wholesale Quote</a>
          <a href={waLink('Hello Tayyaba Electronics, I would like to know more about your wholesale products.')} className="btn btn-ghost" target="_blank" rel="noreferrer"><MessageCircle size={18} /> Contact Us on WhatsApp</a>
        </div>
      </div>
    </section>
  )
}

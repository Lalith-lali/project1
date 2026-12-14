import { Store, Layers, BadgeIndianRupee, Handshake, PhoneCall, Boxes } from 'lucide-react'
const items = [
  [Store, 'Wholesale-Focused Business', 'Built around the needs of retailers, dealers and bulk buyers.'],
  [Layers, 'Multiple Electronics Categories', 'TVs, audio, refrigerators, washing machines and more in one place.'],
  [BadgeIndianRupee, 'Competitive Wholesale Enquiries', 'Send your requirement and get a wholesale quote.'],
  [Handshake, 'Retailer and Dealer Support', 'Help for shop owners and resellers stocking electronics.'],
  [PhoneCall, 'Direct Business Communication', 'Talk to us directly by phone or WhatsApp.'],
  [Boxes, 'Wide Product Selection', 'A broad mix of brands and product types to choose from.'],
]
export default function WhyChooseUs() {
  return (
    <section className="sec light">
      <div className="wrap why">
        <div className="why-head reveal"><h2>Your Wholesale Electronics Partner.</h2><p>Straightforward service for businesses that buy electronics in volume.</p></div>
        <ul className="why-list">
          {items.map(([I, t, d]) => (
            <li key={t} className="reveal"><I size={26} strokeWidth={1.5} /><div><h3>{t}</h3><p>{d}</p></div></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

import { MapPin } from 'lucide-react'
export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-in">
        <div className="hero-copy">
          <p className="hero-badge"><MapPin size={15} /> Wholesale LED TVs &amp; Home Electronics | Nellore, Andhra Pradesh</p>
          <h1>Powering Businesses With Quality Electronics.</h1>
          <p className="hero-sub">Your trusted wholesale destination for LED TVs, smart entertainment and essential home appliances. Connecting retailers and bulk buyers with quality products and dependable service.</p>
          <div className="btn-row">
            <a href="#products" className="btn btn-red">Explore Our Products</a>
            <a href="#enquiry" className="btn btn-ghost">Become a Business Partner</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="tv-frame"><img src="/images/tv-wall.jpg" alt="Wall of LED and smart televisions on display at Tayyaba Electronics" fetchpriority="high" /></div>
          <div className="tv-stand" />
          <img className="hero-inset" src="/images/soundbar-boat.jpg" alt="boAt soundbars stocked at the shop" />
        </div>
      </div>
      <div className="spectrum" aria-hidden="true" />
    </section>
  )
}

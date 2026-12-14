import { MessageCircle, Refrigerator, WashingMachine } from 'lucide-react'
import { products } from '../data/products.js'
import { enquireProduct } from '../utils/whatsapp.js'
export default function FeaturedProducts() {
  return (
    <section id="featured" className="sec">
      <div className="wrap">
        <div className="sec-head reveal"><h2>Featured Electronics</h2><p>Photos show products from our shop floor. Models, stock and prices change, so enquire for current availability.</p></div>
        <div className="prod-grid">
          {products.map((p, i) => (
            <article key={p.name} className="prod reveal">
              <div className="prod-img">
                {p.image ? <img src={p.image} alt={p.name} loading="lazy" /> : <div className="cat-ph light">{i === 6 ? <Refrigerator size={48} strokeWidth={1.2} /> : <WashingMachine size={48} strokeWidth={1.2} />}</div>}
              </div>
              <div className="prod-body">
                <span className="prod-tag">{p.tag}</span>
                <h3>{p.name}</h3>
                <p className="prod-brand">{p.brand}</p>
                <p>{p.text}</p>
                <a className="btn btn-dark" href={enquireProduct(p.name)} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Enquire Now</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

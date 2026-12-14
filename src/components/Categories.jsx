import { ArrowUpRight, Refrigerator, WashingMachine } from 'lucide-react'
import { categories } from '../data/categories.js'
import { waLink } from '../utils/whatsapp.js'
const icons = { fridge: Refrigerator, wash: WashingMachine }
export default function Categories() {
  return (
    <section id="products" className="sec dark">
      <div className="wrap">
        <div className="sec-head reveal"><h2>Explore Our Product Range</h2><p>Discover electronics and home appliances for modern businesses and households.</p></div>
        <div className="cat-grid">
          {categories.map(c => {
            const Icon = icons[c.id]
            return (
              <a key={c.id} className={`cat cat-${c.size} reveal`} href={waLink(`Hello Tayyaba Electronics, I am interested in your ${c.title} range. Please share wholesale details.`)} target="_blank" rel="noreferrer">
                {c.image ? <img src={c.image} alt={c.title} loading="lazy" /> : <div className="cat-ph">{Icon && <Icon size={56} strokeWidth={1.2} />}</div>}
                <div className="cat-info">
                  <h3>{c.title}</h3><p>{c.text}</p>
                  <span className="cat-link">Explore Category <ArrowUpRight size={16} /></span>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

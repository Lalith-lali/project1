const brands = ['BOSCON', 'BPL', 'Zebronics', 'boAt', 'Portronics', 'Crompton', 'Clarion', 'Sony']
export default function Brands() {
  return (
    <section id="brands" className="sec brands">
      <div className="wrap">
        <div className="sec-head reveal"><h2>Brands &amp; Products</h2><p>Brands you can see on our shelves. We list them for reference only.</p></div>
        <ul className="brand-grid reveal">{brands.map(b => <li key={b}>{b}</li>)}</ul>
        <p className="fine">Brand names belong to their respective owners. Tayyaba Electronics &amp; Electricals does not claim official partnership or authorised dealership unless stated.</p>
      </div>
    </section>
  )
}

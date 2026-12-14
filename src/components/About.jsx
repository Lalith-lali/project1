export default function About() {
  return (
    <section id="about" className="sec about">
      <div className="wrap about-grid">
        <figure className="about-photo reveal">
          <img src="/images/shop-exterior.jpg" alt="Tayyaba Electronics & Electricals shop front in Nellore" loading="lazy" />
        </figure>
        <div className="about-copy reveal">
          <h2>More Than Electronics. A Business Built on Trust.</h2>
          <p>Tayyaba Electronics &amp; Electricals is a wholesale electronics and home appliances business based in Nellore, Andhra Pradesh.</p>
          <p>With a focus on LED televisions and a wide selection of electronic products, we aim to serve retailers, dealers and bulk buyers looking for quality electronics and convenient business communication.</p>
          <p>Explore our product range and connect with us for wholesale enquiries.</p>
          <ul className="chips">{['LED & Smart TVs', 'Speakers & Soundbars', 'Refrigerators', 'Washing Machines', 'Home Appliances'].map(c => <li key={c}>{c}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}

import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Categories from './components/Categories.jsx'
import FeaturedProducts from './components/FeaturedProducts.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import Brands from './components/Brands.jsx'
import Gallery from './components/Gallery.jsx'
import Enquiry from './components/Enquiry.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
export default function App() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.12 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (<><Navbar /><main><Hero /><About /><Categories /><FeaturedProducts /><WhyChooseUs /><Brands /><Gallery /><Enquiry /><Contact /></main><Footer /></>)
}

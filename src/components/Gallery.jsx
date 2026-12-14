import { useEffect, useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
const shots = [
  ['/images/shop-exterior.jpg', 'Shop exterior on Trunk Road, Nellore', 'g-a'],
  ['/images/tv-wall.jpg', 'Television display wall', 'g-b'],
  ['/images/audio-shelves.jpg', 'Speakers and soundbars stocked on shelves', 'g-c'],
  ['/images/shop-interior.jpg', 'Shop interior with stock and TV showroom', 'g-d'],
  ['/images/signboard.jpg', 'Tayyaba signboard', 'g-e'],
  ['/images/soundbar-boat.jpg', 'boAt soundbars in stock', 'g-f'],
]
export default function Gallery() {
  const [i, setI] = useState(null)
  const n = shots.length
  useEffect(() => {
    if (i === null) return
    const k = (e) => { if (e.key === 'Escape') setI(null); if (e.key === 'ArrowRight') setI(v => (v + 1) % n); if (e.key === 'ArrowLeft') setI(v => (v - 1 + n) % n) }
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [i, n])
  return (
    <section id="gallery" className="sec dark">
      <div className="wrap">
        <div className="sec-head reveal"><h2>Inside Tayyaba Electronics</h2><p>Real photographs from our shop in Nellore.</p></div>
        <div className="gal">
          {shots.map(([src, alt, cls], k) => (
            <button key={src} className={`gal-item ${cls} reveal`} onClick={() => setI(k)} aria-label={`Open photo: ${alt}`}>
              <img src={src} alt={alt} loading="lazy" />
            </button>
          ))}
        </div>
      </div>
      {i !== null && (
        <div className="lb" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setI(null)}>
          <button className="lb-x" aria-label="Close" onClick={() => setI(null)}><X /></button>
          <button className="lb-n lb-prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); setI((i - 1 + n) % n) }}><ChevronLeft /></button>
          <img src={shots[i][0]} alt={shots[i][1]} onClick={(e) => e.stopPropagation()} />
          <button className="lb-n lb-next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); setI((i + 1) % n) }}><ChevronRight /></button>
        </div>
      )}
    </section>
  )
}

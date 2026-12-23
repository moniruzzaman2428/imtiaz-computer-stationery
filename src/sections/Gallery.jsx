import { useEffect, useState } from 'react'
import SectionTitle from '../components/SectionTitle.jsx'
import shopFront from '../assets/images/shop-front.jpg'
import counter from '../assets/images/shop-counter.jpg'
import printer from '../assets/images/printer.jpg'
import font from '../assets/images/3.jpg'
import font1 from '../assets/images/00.jfif'

const placeholder = (label) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#F8FAFC"/><text x="400" y="310" font-size="30" text-anchor="middle" fill="#94A3B8" font-family="sans-serif">${label}</text></svg>`
  )

const photos = [
  { src: shopFront, alt: 'দোকানের বাইরের অংশ ও সাইনবোর্ড' },
  { src: counter, alt: 'কম্পিউটার ও প্রিন্টিং সেটআপসহ কাউন্টার' },
  { src: printer, alt: 'প্রিন্টার ও কম্পিউটার সেটআপ' },
  { src: font, alt: 'দোকানের ভিতরের ছবি (শীঘ্রই)' },
  { src: font1, alt: 'কাজের নমুনার ছবি (শীঘ্রই)' },
]

export default function Gallery() {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (active === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((i) => (i + 1) % photos.length)
      if (e.key === 'ArrowLeft') setActive((i) => (i - 1 + photos.length) % photos.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <section id="gallery" className="bg-white py-12 sm:py-16">
      <div className="container-x mx-auto">
        <SectionTitle title="গ্যালারি" subtitle="আমাদের দোকান ও কাজের কিছু মুহূর্ত। ছবিতে ক্লিক করে বড় করে দেখুন।" />
        
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
          {photos.map((p, i) => (
            <li key={i} className="group relative overflow-hidden rounded-2xl bg-slate-200">
              <button type="button" onClick={() => setActive(i)} className="block h-full w-full" aria-label={`বড় করে দেখুন: ${p.alt}`}>
                <img src={p.src} alt={p.alt} loading="lazy" width="800" height="600" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-900 shadow-xl backdrop-blur-sm">দেখুন</span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {active !== null && (
        <div role="dialog" aria-modal="true" aria-label="ছবি প্রিভিউ" className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm" onClick={() => setActive(null)}>
          <button type="button" className="absolute right-6 top-6 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20" onClick={() => setActive(null)}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img src={photos[active].src} alt={photos[active].alt} className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  )
}
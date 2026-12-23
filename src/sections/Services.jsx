import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { categories } from '../data/services.js'

export default function Services() {
  const [active, setActive] = useState(categories[0].id)
  const cat = categories.find((c) => c.id === active)
  
  return (
    <section id="services" className="bg-slate-50 py-12 sm:py-16">
      <div className="container-x mx-auto">
        <SectionTitle title="আমাদের সেবাসমূহ" subtitle="প্রয়োজন অনুযায়ী ক্যাটাগরি বেছে নিন।" />
        
        <div role="tablist" aria-label="সেবার ক্যাটাগরি" className="mx-auto mb-8 flex max-w-4xl flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c.id} role="tab" type="button" id={`tab-${c.id}`} aria-selected={active === c.id} aria-controls="service-panel"
              onClick={() => setActive(c.id)}
              className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all duration-300 sm:text-sm ${
                active === c.id 
                  ? 'bg-slate-900 text-white shadow-md shadow-slate-900/20 scale-105' 
                  : 'bg-white text-slate-600 shadow-sm ring-1 ring-slate-200 hover:bg-orange-50 hover:text-orange-600 hover:ring-orange-200'
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={cat.id} id="service-panel" role="tabpanel" aria-labelledby={`tab-${cat.id}`}
            initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {cat.items.map((s) => (<ServiceCard key={s.title} {...s} />))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
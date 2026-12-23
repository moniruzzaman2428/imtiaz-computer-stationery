import { useState, useEffect } from 'react'
import { FaBars, FaTimes, FaPhoneAlt } from 'react-icons/fa'
import business from '../data/businessInfo.js'

export const navLinks = [
  { href: '#home', label: 'হোম' },
  { href: '#services', label: 'সেবাসমূহ' },
  { href: '#products', label: 'পণ্য' },
  { href: '#about', label: 'আমাদের সম্পর্কে' },
  { href: '#why', label: 'কেন আমরা' },
  { href: '#gallery', label: 'গ্যালারি' },
  { href: '#contact', label: 'যোগাযোগ' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  // স্ক্রল অনুযায়ী active section ট্র্যাক করা
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 120 // navbar height + offset

      // পেজের একেবারে নিচে থাকলে শেষ লিংক active
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 5) {
        setActive(navLinks[navLinks.length - 1].href)
        return
      }

      let current = navLinks[0].href
      for (const link of navLinks) {
        const section = document.querySelector(link.href)
        if (section && section.offsetTop <= scrollPos) {
          current = link.href
        }
      }
      setActive(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 transition-transform hover:scale-105" aria-label={business.name}>
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 text-xl font-bold text-white shadow-lg shadow-orange-500/30" aria-hidden="true">
            ই
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
            {business.name}
          </span>
        </a>

        {/* Desktop Menu */}
        <nav aria-label="প্রধান মেনু" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((l) => {
              const isActive = active === l.href
              return (
                <li key={l.href}>
                  <a 
                    href={l.href} 
                    aria-current={isActive ? 'page' : undefined}
                    className={`group relative text-sm font-semibold transition-colors ${
                      isActive ? 'text-orange-500' : 'text-slate-600 hover:text-orange-500'
                    }`}
                  >
                    {l.label}
                    {/* Active / Hover Underline Effect */}
                    <span 
                      className={`absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-orange-500 transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`} 
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Call Button (Desktop) */}
        <a 
          href={`tel:${business.phoneTel}`} 
          className="hidden items-center gap-2 rounded-full bg-slate-900 px-6 py-2.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-500 hover:shadow-orange-500/30 lg:inline-flex"
        >
          <FaPhoneAlt className="text-xs" /> কল করুন
        </a>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button" 
          className="rounded-xl p-2.5 text-2xl text-slate-700 transition-colors hover:bg-slate-100 lg:hidden" 
          aria-expanded={open} 
          aria-controls="mobile-menu"
          aria-label={open ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'} 
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes className="text-orange-500" /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        id="mobile-menu" 
        className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 ease-in-out lg:hidden ${
          open ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav aria-label="মোবাইল মেনু">
          <ul className="flex flex-col space-y-1 px-4 py-4">
            {navLinks.map((l) => {
              const isActive = active === l.href
              return (
                <li key={l.href}>
                  <a 
                    href={l.href} 
                    onClick={() => setOpen(false)} 
                    aria-current={isActive ? 'page' : undefined}
                    className={`block rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-orange-50 text-orange-600'
                        : 'text-slate-700 hover:bg-orange-50 hover:text-orange-600'
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              )
            })}
            <li className="pt-2">
              <a 
                href={`tel:${business.phoneTel}`} 
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-orange-500"
              >
                <FaPhoneAlt /> {business.phoneDisplay}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
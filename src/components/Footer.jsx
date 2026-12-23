import { FaFacebook, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa'
import business from '../data/businessInfo.js'
import { navLinks } from './Navbar.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4 lg:grid-cols-5">
          
          {/* Brand Section */}
          <div className="md:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-xl font-bold text-white shadow-md shadow-orange-500/20" aria-hidden="true">
                ই
              </span>
              <span className="text-xl font-bold text-slate-900">{business.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
              {business.tagline}
            </p>
            
            {/* Social Links */}
            <div className="mt-6 flex gap-3">
              <a 
                href={`https://wa.me/${business.whatsappNumber}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="WhatsApp" 
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-600 transition-colors hover:bg-[#25D366] hover:text-white"
              >
                <FaWhatsapp className="text-lg" />
              </a>
              {business.facebookUrl && (
                <a 
                  href={business.facebookUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="Facebook" 
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-600 transition-colors hover:bg-[#1877F2] hover:text-white"
                >
                  <FaFacebook className="text-lg" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="ফুটার মেনু">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900">দ্রুত লিংক</h3>
            <ul className="space-y-3 text-sm font-medium">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-orange-500">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900">যোগাযোগ</h3>
            <address className="space-y-4 not-italic text-sm">
              <p className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-0.5 shrink-0 text-orange-500" />
                <span>{business.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <FaPhoneAlt className="shrink-0 text-orange-500" />
                <a href={`tel:${business.phoneTel}`} className="transition-colors hover:text-orange-500">
                  {business.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <FaEnvelope className="shrink-0 text-orange-500" />
                <a href={`mailto:${business.email}`} className="transition-colors hover:text-orange-500">
                  {business.email}
                </a>
              </p>
            </address>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-100 bg-slate-50 py-5 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} {business.name}। সর্বস্বত্ব সংরক্ষিত।</p>
      </div>
    </footer>
  )
}
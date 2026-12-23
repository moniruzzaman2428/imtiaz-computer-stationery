import { useState } from 'react'
import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt, FaPaperPlane, FaFacebookF, FaEnvelope } from 'react-icons/fa'
import SectionTitle from '../components/SectionTitle.jsx'
import business from '../data/businessInfo.js'
import { serviceOptions } from '../data/services.js'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', category: serviceOptions[0], message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const text = `আসসালামু আলাইকুম,\nনাম: ${form.name}\nফোন: ${form.phone}\nসেবার ধরন: ${form.category}\nবার্তা: ${form.message}`
    window.open(`https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  const field = 'mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-800 transition-colors focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-200'

  return (
    <section id="contact" className="relative overflow-hidden bg-slate-50 py-12 sm:py-16">
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-orange-50/60 blur-3xl" />
      
      <div className="container-x relative mx-auto">
        <SectionTitle title="যোগাযোগ" subtitle="সরাসরি কল করুন অথবা ফর্ম পূরণ করে WhatsApp-এ মেসেজ পাঠান।" />
        
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-4">
            <div className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100">
              <h3 className="text-lg font-bold text-slate-900">{business.name}</h3>
              <p className="mt-1 text-sm text-slate-500">প্রোপ্রাইটর: {business.proprietor}</p>
              
              <div className="mt-5 space-y-3">
                <p className="flex items-start gap-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
                  <FaMapMarkerAlt className="mt-0.5 shrink-0 text-orange-500" />
                  <span>{business.address}</span>
                </p>
                <p className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
                  <FaPhoneAlt className="shrink-0 text-orange-500" />
                  <span>{business.phoneDisplay}</span>
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2"> 
                <a 
                  href={`tel:${business.phoneTel}`} 
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 hover:-translate-y-0.5"
                > 
                  <FaPhoneAlt /> কল করুন 
                </a> 
                <a 
                  href={`https://wa.me/${business.whatsappNumber}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1DA851] hover:-translate-y-0.5"
                > 
                  <FaWhatsapp className="text-base" /> WhatsApp 
                </a> 
                <a 
                  href="https://www.facebook.com/nl.imtiaz" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1877F2] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#166FE5] hover:-translate-y-0.5"
                > 
                  <FaFacebookF className="text-base" /> Facebook 
                </a> 
                <a 
                  href="mailto:sheikhimtiazahmed132@gmail.com" 
                  className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-rose-500 hover:-translate-y-0.5"
                > 
                  <FaEnvelope className="text-base" /> ইমেইল 
                </a>
              </div>
            </div>

            {business.mapEmbedUrl && (
              <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-slate-100">
                <iframe title="ইমতিয়াজ কম্পিউটার এন্ড স্টেশনারির অবস্থান" src={business.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-56 w-full border-0" />
              </div>
            )}
          </div>

          <form onSubmit={submit} className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100">
            <h3 className="text-xl font-bold text-slate-900">সেবার অনুরোধ</h3>
            <p className="mt-1 text-xs text-slate-500">নিচের ফর্মটি পূরণ করুন, আমরা আপনার সাথে যোগাযোগ করব।</p>
            
            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="name" className="text-xs font-semibold text-slate-700">আপনার নাম</label>
                <input id="name" required value={form.name} onChange={set('name')} className={field} autoComplete="name" placeholder="আপনার নাম লিখুন" />
              </div>
              <div>
                <label htmlFor="phone" className="text-xs font-semibold text-slate-700">ফোন নম্বর</label>
                <input id="phone" type="tel" required value={form.phone} onChange={set('phone')} className={field} autoComplete="tel" placeholder="01XXXXXXXXX" />
              </div>
              <div>
                <label htmlFor="category" className="text-xs font-semibold text-slate-700">সেবার ধরন</label>
                <select id="category" value={form.category} onChange={set('category')} className={field}>
                  {serviceOptions.map((o) => (<option key={o}>{o}</option>))}
                </select>
              </div>
              <div>
                <label htmlFor="message" className="text-xs font-semibold text-slate-700">বার্তা</label>
                <textarea id="message" rows="3" required value={form.message} onChange={set('message')} className={field} placeholder="আপনার প্রয়োজন সম্পর্কে বিস্তারিত লিখুন..." />
              </div>
            </div>

            <button type="submit" className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-500 hover:shadow-lg hover:shadow-orange-500/30">
              <FaPaperPlane /> WhatsApp-এ পাঠান
            </button>
            <p className="mt-3 text-center text-[10px] text-slate-400">এই ফর্মের তথ্য সংরক্ষণ করা হয় না। বাটনে ক্লিক করলে WhatsApp-এ আপনার মেসেজটি তৈরি হয়ে খুলবে।</p>
          </form>
        </div>
      </div>
    </section>
  )
}

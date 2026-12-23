import { motion } from 'framer-motion'
import { FaPhoneAlt, FaPassport, FaPrint, FaFileAlt, FaArrowRight, FaMapMarkerAlt } from 'react-icons/fa'
import business from '../data/businessInfo.js'
import shopFront from '../assets/images/shop-front.jpg'

const chips = [
  { icon: FaPassport, text: 'পাসপোর্ট আবেদন', pos: '-left-4 top-12 sm:-left-8 sm:top-16' },
  { icon: FaPrint, text: 'কালার প্রিন্ট', pos: '-right-4 top-1/2 sm:-right-8' },
  { icon: FaFileAlt, text: 'CV তৈরি', pos: 'bottom-12 -left-4 sm:-left-10' },
]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#f8fafc] py-16 md:py-24">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Top Right Orange Blob */}
        <div className="absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-orange-200/40 to-yellow-100/20 blur-3xl" />
        
        {/* Bottom Left Blue Blob */}
        <div className="absolute -bottom-32 -left-20 h-[350px] w-[350px] rounded-full bg-gradient-to-tr from-blue-100/50 to-cyan-50/20 blur-3xl" />
        
        {/* Subtle Dot Pattern */}
        <div className="absolute left-10 top-20 hidden grid-cols-5 gap-3 opacity-20 lg:grid">
          {Array.from({ length: 25 }).map((_, i) => (
            <span key={i} className="h-2 w-2 rounded-full bg-slate-400" />
          ))}
        </div>
      </div>

      <div className="container-x relative mx-auto grid items-center gap-14 md:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        
        {/* LEFT CONTENT */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative z-10"
        >
          {/* Location Badge */}
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
            <FaMapMarkerAlt className="text-orange-500" />
            কোর্ট রোড, কেন্দুয়া, নেত্রকোণা
          </p>

          {/* Main Heading */}
          <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-[#101828] sm:text-5xl lg:text-[56px]">
            আপনার সকল ডিজিটাল সেবার <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">
              বিশ্বস্ত ঠিকানা
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            অনলাইন আবেদন, প্রিন্টিং, কম্পিউটার সার্ভিস এবং সকল ধরনের স্টেশনারি সামগ্রী—সবকিছু এখন এক ঠিকানায়। দ্রুত এবং নির্ভরযোগ্য সেবার জন্য আমরা আছি আপনার পাশে।
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a 
              href="#services" 
              className="inline-flex items-center gap-2 rounded-full bg-[#101828] px-8 py-3.5 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-orange-500/30"
            >
              আমাদের সেবাসমূহ
              <FaArrowRight />
            </a>
            <a 
              href={`tel:${business.phoneTel}`} 
              className="inline-flex items-center gap-2 rounded-full border-2 border-slate-300 bg-white px-8 py-3.5 text-sm font-bold text-slate-800 transition duration-300 hover:-translate-y-1 hover:border-[#101828] hover:bg-[#101828] hover:text-white"
            >
              <FaPhoneAlt />
              সরাসরি কল করুন
            </a>
          </div>
        </motion.div>

        {/* RIGHT IMAGE AREA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }} 
          animate={{ opacity: 1, scale: 1, y: 0 }} 
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }} 
          className="relative mx-auto w-full max-w-sm px-4 lg:max-w-md"
        >
          {/* Decorative Outline Background */}
          <div 
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[10rem] rounded-b-3xl border-2 border-orange-400/40 bg-orange-50/30" 
            aria-hidden="true" 
          />
          
          {/* Main Image */}
          <div className="relative overflow-hidden rounded-t-[10rem] rounded-b-3xl shadow-2xl shadow-slate-300/60">
            <img 
              src={shopFront} 
              width="1400" 
              height="1867" 
              alt="কেন্দুয়ায় ইমতিয়াজ কম্পিউটার এন্ড স্টেশনারির দোকানের সামনের অংশ" 
              className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 hover:scale-105" 
            />
            {/* Subtle Gradient Overlay at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100" />
          </div>

          {/* Floating Feature Chips */}
          {chips.map(({ icon: Icon, text, pos }) => (
            <motion.div 
              key={text} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className={`absolute ${pos} flex items-center gap-2 rounded-2xl border border-slate-100 bg-white/90 px-4 py-3 text-sm font-bold text-slate-800 shadow-xl backdrop-blur-sm z-20`}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-500">
                <Icon aria-hidden="true" /> 
              </div>
              {text}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
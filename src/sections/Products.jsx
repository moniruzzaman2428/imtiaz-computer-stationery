import SectionTitle from '../components/SectionTitle.jsx'
import wallItems from '../assets/images/staker.jfif'
import shelfToys from '../assets/images/shelf-toys.jpg'
import rackets from '../assets/images/bat.png'
import shelfTop from '../assets/images/pen.png'
import pens from '../assets/images/pens.jpg'

const products = [
  { src: shelfToys, title: 'শিক্ষা উপকরণ ও খেলনা', alt: 'তাকে সাজানো শিক্ষা উপকরণ, পাজল ও স্টেশনারি সামগ্রী', cls: 'col-span-2 row-span-2' },
  { src: wallItems, title: 'কলম, স্টিকার ও অন্যান্য সামগ্রী', alt: 'দেয়ালে ঝোলানো কলম, স্টিকার ও ছোট স্টেশনারি সামগ্রী', cls: 'row-span-2' },
  { src: rackets, title: 'ব্যাডমিন্টন র‍্যাকেট', alt: 'ঝোলানো ব্যাডমিন্টন র‍্যাকেট ও অন্যান্য সামগ্রী', cls: 'row-span-2' },
  { src: shelfTop, title: 'শো-কেস তাক', alt: 'দোকানের তাকে সাজানো বিভিন্ন পণ্য', cls: 'col-span-2 md:col-span-3' },
  { src: pens, title: 'কলম ও শাটলকক', alt: 'কাউন্টারে রাখা কলম ও ব্যাডমিন্টন শাটলকক', cls: 'hidden md:block' },
]

export default function Products() {
  return (
    <section id="products" className="bg-slate-50 py-12 sm:py-16">
      <div className="container-x mx-auto">
        <SectionTitle title="আমাদের স্টেশনারি ও লাইব্রেরি সামগ্রী" subtitle="দোকানে যা যা পাওয়া যায়, তার কিছু নমুনা। বিস্তারিত জানতে সরাসরি যোগাযোগ করুন।" />
        
        <ul className="mt-8 grid auto-rows-[140px] grid-cols-2 gap-3 sm:auto-rows-[180px] md:grid-cols-4">
          {products.map((p) => (
            <li key={p.title} className={`group relative overflow-hidden rounded-2xl bg-slate-100 shadow-sm transition-shadow hover:shadow-xl ${p.cls}`}>
              <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="text-sm font-bold text-white sm:text-base">{p.title}</h3>
                <div className="mt-1.5 h-1 w-8 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-16" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
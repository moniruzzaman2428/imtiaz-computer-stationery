import { FaShieldAlt, FaBolt, FaLaptopCode, FaHeadset, FaMapMarkerAlt, FaStar } from 'react-icons/fa'
import SectionTitle from '../components/SectionTitle.jsx'

const features = [
  { icon: FaShieldAlt, title: 'নির্ভরযোগ্য সেবা', desc: 'আপনার কাজ যত্ন ও দায়িত্বের সঙ্গে সম্পন্ন করা হয়।' },
  { icon: FaBolt, title: 'দ্রুত প্রসেসিং', desc: 'অযথা সময় নষ্ট না করে দ্রুত কাজ সম্পন্ন করার চেষ্টা।' },
  { icon: FaLaptopCode, title: 'আধুনিক প্রযুক্তি', desc: 'কম্পিউটার, প্রিন্টার ও স্ক্যানারসহ প্রয়োজনীয় সরঞ্জাম।' },
  { icon: FaHeadset, title: 'গ্রাহকবান্ধব সহায়তা', desc: 'কাজ বুঝিয়ে দিয়ে সহজভাবে সহযোগিতা করা হয়।' },
  { icon: FaMapMarkerAlt, title: 'সুবিধাজনক অবস্থান', desc: 'কোর্ট রোডে সোনালী ব্যাংকের পাশে।' },
  { icon: FaStar, title: 'মানসম্মত স্টেশনারি', desc: 'শিক্ষা ও অফিসের প্রয়োজনীয় স্টেশনারি সামগ্রী।' },
]

export default function WhyChooseUs() {
  return (
    <section id="why" className="relative overflow-hidden bg-white py-12 sm:py-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] opacity-40" />
        <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-orange-100/50 blur-3xl" />
      </div>

      <div className="container-x relative mx-auto">
        <SectionTitle title="কেন আমাদের বেছে নেবেন" subtitle="আমরা শুধু সেবা দিই না, আমরা আপনার বিশ্বাস অর্জন করি।" />
        
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <li key={title} className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-orange-200">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50/0 to-orange-50/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-xl text-white shadow-md transition-colors duration-300 group-hover:bg-orange-500 group-hover:shadow-orange-500/30">
                  <Icon aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
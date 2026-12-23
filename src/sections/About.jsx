import SectionTitle from '../components/SectionTitle.jsx'
import business from '../data/businessInfo.js'
import counter from '../assets/images/shop-counter.jpg'
import { FaCheckCircle, FaUserTie, FaStore } from 'react-icons/fa'

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-12 sm:py-16">
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-orange-50/50 blur-3xl" />
      
      <div className="container-x relative mx-auto grid items-center gap-10 md:grid-cols-2 lg:gap-16">
        {/* Image Section */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-3 rounded-[2.5rem] border-2 border-orange-200/60 transition-transform duration-500 hover:rotate-2" />
          <img 
            src={counter} 
            width="1000" 
            height="1333" 
            loading="lazy" 
            alt="দোকানের কাউন্টারে কম্পিউটারে কাজ করছেন প্রতিষ্ঠানের কর্মী" 
            className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-2xl shadow-slate-300/50" 
          />
          <div className="absolute -bottom-4 -right-4 flex items-center gap-3 rounded-2xl bg-white p-3 shadow-xl">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-500">
              <FaCheckCircle className="text-xl" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">বিশ্বস্ত সেবা</p>
              <p className="text-[10px] text-slate-500">১০০% গ্রাহক সন্তুষ্টি</p>
            </div>
          </div>
        </div>

        {/* Text Section */}
        <div>
          <SectionTitle align="left" title="আমাদের সম্পর্কে" />
          <p className="mt-3 text-lg leading-relaxed text-slate-700">
            <span className="font-bold text-slate-900">{business.name}</span> কেন্দুয়া, নেত্রকোণায় অবস্থিত একটি ডিজিটাল সার্ভিস ও স্টেশনারি প্রতিষ্ঠান।
          </p>
          <p className="mt-3 leading-relaxed text-slate-600 text-sm sm:text-base">
            আমরা গ্রাহকদের প্রয়োজন অনুযায়ী বিভিন্ন ধরনের অনলাইন আবেদন, প্রিন্টিং, স্ক্যানিং, কম্পিউটার-সম্পর্কিত সেবা এবং শিক্ষা ও অফিসের প্রয়োজনীয় স্টেশনারি সামগ্রী সরবরাহের মাধ্যমে সহযোগিতা করতে প্রতিশ্রুতিবদ্ধ।
          </p>
          <div className="mt-5 flex items-start gap-3 rounded-2xl bg-orange-50/50 p-4 border border-orange-100">
            <FaCheckCircle className="mt-1 shrink-0 text-orange-500" />
            <p className="font-semibold text-slate-800 text-sm sm:text-base">আমাদের লক্ষ্য হলো সহজ, দ্রুত ও নির্ভরযোগ্য সেবা প্রদান করা।</p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600"><FaStore /></div>
              <div>
                <dt className="text-[11px] font-medium text-slate-500">প্রতিষ্ঠান</dt>
                <dd className="text-sm font-bold text-slate-900">{business.name}</dd>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600"><FaUserTie /></div>
              <div>
                <dt className="text-[11px] font-medium text-slate-500">প্রোপ্রাইটর</dt>
                <dd className="text-sm font-bold text-slate-900">{business.proprietor}</dd>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
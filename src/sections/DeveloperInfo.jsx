import { motion } from 'framer-motion'
import {
  FaEnvelope,
  FaPhoneAlt,
  FaGlobe,
  FaMapMarkerAlt,
  FaCode,
  FaReact,
  FaNodeJs,
  FaArrowRight,
} from 'react-icons/fa'
import {
  SiTailwindcss,
  SiJavascript,
  SiFirebase,
} from 'react-icons/si'

const developer = {
  name: 'Md Moniruzzaman Tonoy',
  role: 'Full-Stack Web Developer',
  subtitle: '& AI Enthusiast',
  website: 'https://md-moniruzzaman-tonoy.web.app/',
  location: 'Kendua, Netrokona, Bangladesh',
  phone: '+880 1618 160869',
  phoneTel: '+8801618160869',
  email: 'moniruzzaman2428@gmail.com',
  bio: 'আধুনিক ও রেসপনসিভ ওয়েব অ্যাপ্লিকেশন তৈরিতে বিশেষজ্ঞ। React, Node.js ও Tailwind CSS দিয়ে দ্রুতগতির, ইউজার-ফ্রেন্ডলি ও স্কেলযোগ্য সলিউশন তৈরি করি।',
  photo: 'https://i.ibb.co.com/MDZBXJFd/Professional-Plaid-Shirt-Portrait-removebg-preview.png',
  skills: [
    { icon: FaReact, label: 'React' },
    { icon: SiJavascript, label: 'JavaScript' },
    { icon: SiTailwindcss, label: 'Tailwind CSS' },
    { icon: FaNodeJs, label: 'Node.js' },
    { icon: SiFirebase, label: 'Firebase' },
    { icon: FaCode, label: 'REST API' },
  ],
}

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function DeveloperInfo() {
  return (
    <section
      id="developer"
      className="relative w-full overflow-hidden bg-white py-12 sm:py-16" 
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Top Left Dots */}
        <div className="absolute left-6 top-6 grid grid-cols-6 gap-2 opacity-30 lg:left-12 lg:top-8">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-slate-400" />
          ))}
        </div>

        {/* Bottom Left Orange Blob */}
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-gradient-to-tr from-orange-400/30 to-orange-200/10 blur-2xl" />

        {/* Bottom Right Orange Blob */}
        <div className="absolute -bottom-20 right-0 h-56 w-56 rounded-full bg-gradient-to-tl from-orange-400/40 to-yellow-200/20 blur-xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Section Title Added Here */}
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">ডেভেলপার ইনফো</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-orange-500"></div>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-6">

          {/* LEFT CONTENT */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="relative z-20"
          >
            {/* Intro */}
            <p className="mb-1 text-lg font-medium text-slate-700 sm:text-xl">
              Hi, I'm <span className="font-bold text-slate-900">{developer.name}</span>
            </p>

            {/* Heading */}
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight text-[#101828] sm:text-4xl lg:text-[46px]">
              {developer.role}
            </h2>

            <h3
              className="mt-0.5 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[46px]"
              style={{
                WebkitTextStroke: '1.5px #101828',
                textShadow: '2px 2px 0px rgba(0,0,0,0.1)'
              }}
            >
              {developer.subtitle}
            </h3>

            {/* Bio */}
            <p className="mt-3 max-w-xl border-l-[3px] border-[#f59e0b] pl-3 text-sm leading-relaxed text-slate-800 sm:text-base">
              {developer.bio}
            </p>

            {/* Skills */}
            <div className="mt-4 flex max-w-2xl flex-wrap gap-2">
              {developer.skills.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 shadow-sm transition-transform hover:-translate-y-0.5 sm:text-sm"
                >
                  <Icon className="text-base text-orange-500" />
                  {label}
                </span>
              ))}
            </div>

            {/* Contact Details */}
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-slate-700 sm:text-sm">
              <a
                href={`mailto:${developer.email}`}
                className="inline-flex items-center gap-1.5 transition hover:text-orange-600"
              >
                <FaEnvelope className="text-sm text-slate-800" />
                {developer.email}
              </a>

              <span className="hidden text-slate-300 sm:inline">|</span>

              <a
                href={`tel:${developer.phoneTel}`}
                className="inline-flex items-center gap-1.5 transition hover:text-orange-600"
              >
                <FaPhoneAlt className="text-sm text-slate-800" />
                {developer.phone}
              </a>

              <span className="hidden text-slate-300 sm:inline">|</span>

              <span className="inline-flex items-center gap-1.5">
                <FaMapMarkerAlt className="text-sm text-slate-800" />
                {developer.location}
              </span>
            </div>

            {/* Buttons */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${developer.email}?subject=Project%20Inquiry`}
                className="inline-flex items-center gap-2 rounded-full bg-[#101828] px-6 py-2.5 text-xs font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-orange-500 sm:text-sm"
              >
                Start a Project
                <FaArrowRight />
              </a>

              <a
                href={developer.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#101828] bg-transparent px-6 py-2.5 text-xs font-bold text-[#101828] transition duration-300 hover:-translate-y-0.5 hover:bg-[#101828] hover:text-white sm:text-sm"
              >
                See My Work
                <FaGlobe />
              </a>
            </div>
          </motion.div>

          {/* RIGHT PROFILE AREA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex h-[320px] w-full max-w-[320px] items-center justify-center lg:h-[380px] lg:max-w-[380px]"
          >
            {/* Main Orange Gradient Circle */}
            <div className="absolute inset-0 m-auto h-[250px] w-[250px] rounded-full bg-gradient-to-br from-[#ffb347] via-[#ff9a00] to-[#e67e22] sm:h-[300px] sm:w-[300px] lg:h-[340px] lg:w-[340px]" />

            {/* Inner White Border (subtle) */}
            <div className="absolute inset-0 m-auto h-[260px] w-[260px] rounded-full border-[6px] border-white/20 sm:h-[310px] sm:w-[310px] lg:h-[350px] lg:w-[350px]" />

            {/* Top Right Diagonal Lines */}
            <div
              className="absolute -top-2 right-0 z-0 h-24 w-24 opacity-80"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(135deg, #101828 0px, #101828 2px, transparent 2px, transparent 8px)',
              }}
            />

            {/* Bottom Left Diagonal Lines */}
            <div
              className="absolute bottom-6 -left-2 z-0 h-16 w-16 opacity-60"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(135deg, #101828 0px, #101828 2px, transparent 2px, transparent 8px)',
              }}
            />

            {/* Right Side Yellow Dots */}
            <div className="absolute right-0 top-1/2 grid grid-cols-3 gap-1.5 opacity-60">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="h-1 w-1 rounded-full bg-yellow-400" />
              ))}
            </div>

            {/* Decorative Stars */}
            <span className="absolute left-2 top-6 z-10 text-2xl text-yellow-400 drop-shadow-md">✦</span>
            <span className="absolute -bottom-2 right-6 z-10 text-3xl text-yellow-500 drop-shadow-md">✦</span>

            {/* Profile Image */}
            <div className="relative z-10 flex h-full w-full items-end justify-center">
              <img
                src={developer.photo}
                alt={developer.name}
                loading="lazy"
                className="h-[105%] w-auto rounded-full max-w-none object-contain object-bottom transition-all duration-500 hover:scale-105"
                style={{
                  mixBlendMode: 'multiply',
                  filter: 'contrast(1.05) brightness(1.02)'
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
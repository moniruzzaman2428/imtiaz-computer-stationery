import { motion } from 'framer-motion'

export default function ServiceCard({ icon: Icon, title, desc }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="group rounded-3xl border border-navy/5 bg-white p-6 shadow-card transition-colors hover:border-cyan/50"
    >
      <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-royal to-cyan text-2xl text-white shadow-lg shadow-royal/20">
        <Icon aria-hidden="true" />
      </span>
      <h4 className="text-lg font-bold text-navy">{title}</h4>
      <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink/75">{desc}</p>
    </motion.article>
  )
}

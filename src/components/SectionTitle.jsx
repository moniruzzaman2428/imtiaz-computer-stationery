export default function SectionTitle({ title, subtitle, align = 'center', dark = false }) {
  return (
    <div className={`mb-10 max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <h2 className={`font-display text-3xl font-extrabold tracking-tight sm:text-5xl ${dark ? 'text-white' : 'text-navy'}`}>{title}</h2>
      <div className={`mt-3 h-1 w-16 rounded-full bg-cyan ${align === 'center' ? 'mx-auto' : ''}`} aria-hidden="true" />
      {subtitle && <p className={`mt-4 text-lg ${dark ? 'text-white/75' : 'text-ink/75'}`}>{subtitle}</p>}
    </div>
  )
}

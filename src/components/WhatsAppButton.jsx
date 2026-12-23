import { FaWhatsapp } from 'react-icons/fa'
import business from '../data/businessInfo.js'

export default function WhatsAppButton() {
  const href = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent('আসসালামু আলাইকুম, আমি আপনাদের সেবা সম্পর্কে জানতে চাই।')}`
  return (
    <a
      href={href} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp-এ মেসেজ করুন"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#128C4A] text-3xl text-white shadow-lg transition-transform hover:scale-105"
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  )
}

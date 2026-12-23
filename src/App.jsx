import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import Hero from './sections/Hero.jsx'
import Services from './sections/Services.jsx'
import Products from './sections/Products.jsx'
import About from './sections/About.jsx'
import WhyChooseUs from './sections/WhyChooseUs.jsx'
import Gallery from './sections/Gallery.jsx'
import Contact from './sections/Contact.jsx'
import DeveloperInfo from './sections/DeveloperInfo.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2">
        মূল কন্টেন্টে যান
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Services />
        <Products />
        <About />
        <WhyChooseUs />
        <Gallery />
        <Contact />
        <DeveloperInfo />
      </main>
      <Footer />
      <WhatsAppButton />
    </MotionConfig>
  )
}

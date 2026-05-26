import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Stats from '@/components/Stats'
import Pricing from '@/components/Pricing'
import Process from '@/components/Process'
import Industries from '@/components/Industries'
import Testimonials from '@/components/Testimonials'
import Payment from '@/components/Payment'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Services />
      <Process />
      <Pricing />
      <Industries />
      <Testimonials />
      <Payment />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}

import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import WhatsIncluded from './components/WhatsIncluded'
import Reviews from './components/Reviews'
import HowToBook from './components/HowToBook'
import QRCodes from './components/QRCodes'
import FAQ from './components/FAQ'
import BookingCTA from './components/BookingCTA'
import Footer from './components/Footer'

export default function Home() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <WhatsIncluded />
        <Reviews />
        <HowToBook />
        <QRCodes />
        <FAQ />
        <BookingCTA />
      </main>
      <Footer />
    </>
  )
}

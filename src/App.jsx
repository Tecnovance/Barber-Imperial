import { LanguageProvider } from './i18n/LanguageContext.jsx'
import SeoJsonLd from './components/SeoJsonLd.jsx'
import AnnouncementBar from './components/AnnouncementBar.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Experience from './components/Experience.jsx'
import Services from './components/Services.jsx'
import Pricing from './components/Pricing.jsx'
import Gallery from './components/Gallery.jsx'
import Team from './components/Team.jsx'
import Testimonials from './components/Testimonials.jsx'
import Locations from './components/Locations.jsx'
import Booking from './components/Booking.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <LanguageProvider>
      <SeoJsonLd />
      <div className="page">
        <AnnouncementBar />
        <Header />
        <main>
          <Hero />
          <Experience />
          <Services />
          <Pricing />
          <Gallery />
          <Team />
          <Testimonials />
          <Locations />
          <Booking />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}

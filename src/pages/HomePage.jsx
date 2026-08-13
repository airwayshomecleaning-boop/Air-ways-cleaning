import Hero from '../components/sections/Hero'
import TrustIntro from '../components/sections/TrustIntro'
import ServicesSection from '../components/sections/ServicesSection'
import AboutTeam from '../components/sections/AboutTeam'
import PromiseSection from '../components/sections/PromiseSection'
import ReviewsSection from '../components/sections/ReviewsSection'
import TrackRecord from '../components/sections/TrackRecord'
import ContactSection from '../components/sections/ContactSection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustIntro />
      <ServicesSection />
      <AboutTeam />
      <PromiseSection />
      <ReviewsSection />
      <TrackRecord />
      <ContactSection />
    </>
  )
}

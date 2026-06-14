import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Discovery from '@/components/Discovery'
import RestaurantDetail from '@/components/RestaurantDetail'
import GpsSection from '@/components/GpsSection'
import AiSection from '@/components/AiSection'
import TrustSection from '@/components/TrustSection'
import AuthSection from '@/components/AuthSection'
import SubmitSection from '@/components/SubmitSection'
import CtaSection from '@/components/CtaSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Discovery />
      <RestaurantDetail />
      <GpsSection />
      <AiSection />
      <TrustSection />
      <AuthSection />
      <SubmitSection />
      <CtaSection />
      <Footer />
    </>
  )
}

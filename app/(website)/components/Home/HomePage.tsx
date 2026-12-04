// Components
import Hero from "@/app/(website)/components/Home/Hero/Hero"
import FeatureWork from "@/app/(website)/components/Home/FeatureWork/FeatureWork"
import AboutPage from "@/app/(website)/components/about/page"
import ServicePage from "@/app/(website)/components/services/page"
import TestimonialsPage from "@/app/(website)/components/Testimonials/page"
import CaontactCTA from "@/app/(website)/components/contact/page"


function HomePage() {
  return (
    <main>
      <Hero />
      <FeatureWork />
      <AboutPage />
      <ServicePage />
      <TestimonialsPage />
      <CaontactCTA />
    </main>
  )
}
export default HomePage
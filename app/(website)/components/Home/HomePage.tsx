// Components
import Hero from "@/app/(website)/components/Home/Hero/Hero"
import FeaturedWork from "@/app/(website)/components/Home/FeatureWork/FeatureWork"
import AboutPage from "@/app/(website)/components/about/page"
import ServicePage from "@/app/(website)/components/services/page"
import TestimonialsPage from "@/app/(website)/components/Testimonials/page"
import ContactCTA from "@/app/(website)/components/contact/page"


function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedWork />
      <AboutPage />
      <ServicePage />
      <TestimonialsPage />
      <ContactCTA />
    </main>
  )
}
export default HomePage
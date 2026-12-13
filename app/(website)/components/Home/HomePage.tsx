// Components
import Hero from "@/app/(website)/components/Home/Hero/Hero"
import FeaturedWork from "@/app/(website)/components/Home/FeatureWork/FeatureWork"
import ServicePage from "@/app/(website)/components/services/page"
import TestimonialsPage from "@/app/(website)/components/Testimonials/page"
import ContactCTA from "@/app/(website)/components/contact/page"
import AboutPage from "@/app/(website)/components/Home/About/AboutPage"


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
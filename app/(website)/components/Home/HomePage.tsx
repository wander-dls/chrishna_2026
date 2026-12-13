// Components
import Hero from "@/app/(website)/components/Home/Hero/Hero"
import FeaturedWork from "@/app/(website)/components/Home/FeatureWork/FeatureWork"
import AboutPage from "@/app/(website)/components/Home/About/AboutPage"
import HomeCTA from "@/app/(website)/components/Home/CTA/HomeCTA"


function HomePage() {
  return (
    <main>
      <Hero />
      <AboutPage />
      <FeaturedWork />
      <HomeCTA />
    </main>
  )
}
export default HomePage
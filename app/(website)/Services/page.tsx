import ServicesHero from "./ServiceHero/ServicesHero"
import ServicesIntroduction from "./ServiceIntroduction/ServicesIntroduction"
import ServicesGrid from "./ServicesGrid/ServicesGrid"
import ServicesPackages from "./ServicesPackages/ServicesPackages"
import ServicesProcess from "./ServicesProcess/ServicesProcess"
import ServicesCTA from "./ServicesCTA/ServicesCTA"

export default function page() {

  return (
    <div>
      <ServicesHero />
      <ServicesIntroduction />
      <ServicesGrid />
      <ServicesPackages />
      <ServicesProcess />
      <ServicesCTA />
    </div>
  )
}
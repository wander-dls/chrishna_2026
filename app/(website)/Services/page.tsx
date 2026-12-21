import ServicesHero from "@/app/(website)/components/Services/ServiceHero/ServicesHero"
import ServicesIntroduction from "@/app/(website)/components/Services/ServiceIntroduction/ServicesIntroduction"
import ServicesGrid from "@/app/(website)/components/Services/ServicesGrid/ServicesGrid"
import ServicesPackages from "@/app/(website)/components/Services/ServicesPackages/ServicesPackages"
import ServicesProcess from "@/app/(website)/components/Services/ServicesProcess/ServicesProcess"
import ServicesCTA from "@/app/(website)/components/Services/ServicesCTA/ServicesCTA"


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
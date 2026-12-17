import ContactSection from "../components/Contact/ContactSection"
import ContactHero from "../components/Contact/ContactHero"


export default async function ContactPage() {

  return (
    <main className="min-h-screen bg-background">
        {/* Hero Section */}
           <ContactHero />
        {/* Contact Form */}
        <section className="bg-card px-6 py-24 md:px-12 md:py-32">
          <ContactSection />
        </section>
    </main>
  )
}
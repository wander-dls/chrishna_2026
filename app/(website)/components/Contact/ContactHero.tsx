import { CONTACT_CONTENT } from "@/constants/website/contact"
import SectionHeading from "../Share/SectionHeading"

export default function ContactHero() {

    const { hero } = CONTACT_CONTENT

    return (
        <section className="px-6 pb-16 pt-32 md:px-12 md:pb-24 md:pt-40">
            <div className="mx-auto mb-16 max-w-6xl text-center">
                <SectionHeading 
                    eyebrow={hero.eyebrow}
                    title={hero.heading}
                    description={hero.description}
                />
            </div>
        </section>
    )
}
import { SERVICES_PAGE } from "@/constants/website/services"

import SectionHeading from "../../Share/SectionHeading"

export default function ServicesIntroduction() {

    const { introduction } = SERVICES_PAGE

    return (
        <section className="bg-card px-6 py-24 md:px-12 md:py-32">
            <div className="mx-auto max-w-6xl text-center">
                <SectionHeading 
                    eyebrow={introduction.eyebrow}
                    eyebrowClassName="font-medium"
                    title={introduction.heading}
                    titleClassName="font-serif leading-tight tracking-tight text-foreground md:text-6xl lg:text-8xl"
                    description={introduction.description}
                    descriptionClassName=""
                />
            </div>
        </section>
    )
}
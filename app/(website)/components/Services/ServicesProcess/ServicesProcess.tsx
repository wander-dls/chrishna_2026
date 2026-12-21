import { SERVICES_PAGE } from "@/constants/website/services"

import SectionHeading from "../../Share/SectionHeading"


export default function ServicesProcess() {

    const { process } = SERVICES_PAGE

    return (
        <section className="bg-background px-6 py-24 md:px-12 md:py-32">
            <div className="mx-auto max-w-7xl">
                {/* Section Heading */}
                <div className="mx-auto mb-20 max-w-6xl text-center">
                   <SectionHeading 
                        eyebrow={process.eyebrow}
                        title={process.heading}
                   />
                </div>
                {/* Process steps */}
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    {
                        process.steps.map((step, index) => (
                            <article
                                key={step.number}
                                className="relative text-center">
                                    <span className="font-serif text-5xl text-accent/60">
                                        {step.number}
                                    </span>
                                    <div className="mx-auto h-px w-12 bg-accent"/>
                                    <h3 className="font-serif text-3xl text-foreground">
                                        {step.title}
                                    </h3>
                                    <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-muted-foreground">
                                        {step.description}
                                    </p>
                                    {
                                        index !== process.steps.length - 1 && (
                                            <div className="absolute right-0 top-6 hidden h-px w-8 translate-x-1/2 bg-border lg:block"/>
                                        )
                                    }
                            </article>
                        ))
                    }
                </div>
            </div>
        </section>
    )
} 

//  <p className="mb-5 text-xs font-medium tracking-[0.3em] text-accent">
//                         {process.eyebrow}
//                     </p>
//                     <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
//                         {process.heading}
//                     </h2>
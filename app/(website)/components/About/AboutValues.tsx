import { ABOUT_PAGE } from "@/constants/website/about"

import SectionHeading from "../Share/SectionHeading"
import ScrollDownBtn from "../Share/ScrollDownBtn"


export default function AboutValues() {

    const { values } = ABOUT_PAGE

    return (
        <section id="values" className="bg-background px-6 py-24 md:px-12 md:py-32">
            <div className="mx-auto max-w-4xl">
                {/* Section Heading */}
                <div className="mx-auto mb-16 max-w-6xl text-center">
                    <SectionHeading 
                        linesClassName="hidden"
                        eyebrow={values.eyebrow}
                        title={values.heading}
                        description={values.description}
                    />
                </div>
                {/* Values Grid */}
                <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                    {
                        values.items.map(item => (
                            <article
                                key={item.id}
                                className="group border-t border-border pt-7 transition-colors duration-300 hover:border-accent"
                            >
                                <span className="font-serif text-4xl text-accent/70 transition-colors duration-300 group-hover:text-accent">
                                    {item.number}
                                </span>
                                <SectionHeading 
                                    linesClassName="hidden"
                                    title={item.title}
                                    titleClassName="text-2xl! mt-7"
                                />
                                <div className="my-5 h-px w-10 bg-accent/70 transition-all duration-300 group-hover:w-16"/>
                                <SectionHeading 
                                    linesClassName="hidden"
                                    description={item.description}
                                />
                            </article>
                        ))
                    }
                </div>
            </div>
            <div className="flex items-center justify-center mt-20">
                <ScrollDownBtn targetId="cta"/>
            </div>
        </section>
    )
}
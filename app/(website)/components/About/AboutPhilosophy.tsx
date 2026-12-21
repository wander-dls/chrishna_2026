import Image from "next/image"
import SectionHeading from "../Share/SectionHeading"
import ScrollDownBtn from "../Share/ScrollDownBtn"

import { ABOUT_PAGE } from "@/constants/website/about"

export default function AboutPhilosophy() {

    const { philosophy } = ABOUT_PAGE

    return (
        <section id="philosophy" className="relative overflow-hidden bg-background px-6 py-24 md:px-12 md:py-32">
            <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-24">
                {/* Philosophy Image */}
                <div className="relative mx-auto w-full max-w-lg lg:order-1">
                    <div className="absolute -bottom-5 -left-5 h-full w-full border border-accent/60"/>
                    <div className="relative aspect-4/5 overflow-hidden">
                        <Image 
                            src={philosophy.image}
                            alt={philosophy.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                </div>
                {/* Philosophy Content */}
                <div>
                    <SectionHeading 
                        eyebrow={philosophy.eyebrow}
                        eyebrowClassName="justify-start"
                        title={philosophy.heading}
                    />
                    <div className="my-8 h-px w-63 bg-accent"/>
                    <SectionHeading
                        linesClassName="hidden"
                        description={philosophy.description}
                        secondDescription={philosophy.secondaryDescription}
                    />
                </div>
            </div>
            <div className="flex items-center justify-center mt-20">
                <ScrollDownBtn targetId="behind"/>
            </div>
        </section>
    )
}
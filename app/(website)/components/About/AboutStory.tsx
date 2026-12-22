import Image from "next/image"
import SectionHeading from "../Share/SectionHeading"
import ScrollDownBtn from "../Share/ScrollDownBtn"

import { ABOUT_PAGE } from "@/constants/website/about"

export default function AboutStory() {

    const { story } = ABOUT_PAGE

    return (
        <section id="ourStory" className="relative overflow-hidden bg-card px-6 py-24 md:px-12 md:py-32">
            <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-24">
                {/* Story Image */}
                <div className="relative mx-auto w-full max-w-lg">
                    <div className="absolute -left-5 -top-5 h-full w-full border border-accent/60" />
                    <div className="relative aspect-4/5 overflow-hidden">
                        <Image 
                            src={story.image}
                            alt={story.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"    
                        />
                    </div>
                    <div className="absolute -bottom-5 -right-5 bg-background px-6 py-4 shadow-sm">
                        <p className="font-serif text-lg italic text-foreground">
                            {story.imageCaption}
                        </p>
                    </div>
                </div>
                {/* Story Content */}
                <div className="max-w-lx lg:py-10">
                    <SectionHeading 
                        eyebrow={story.eyebrow}
                        eyebrowClassName="justify-start"
                        title={story.heading}
                        titleClassName="text-7xl!"
                    />
                <div className="my-8 h-px w-50 bg-accent"/>
                <div>
                    <SectionHeading 
                        description={story.description}
                        secondDescription={story.secondaryDescription}
                        linesClassName="hidden"
                        quote={story.closingStatement}
                    />
                </div>
                </div>
            </div>
            <div className="flex items-center justify-center mt-20">
                <ScrollDownBtn targetId="philosophy"/>
            </div>
        </section>
    )
}
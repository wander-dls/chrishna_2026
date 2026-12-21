import Image from "next/image"
import Link from "next/link"
import ScrollDownBtn from "../../Share/ScrollDownBtn"
import SectionHeading from "../../Share/SectionHeading"

import { HOME_ABOUT } from "@/constants/home/about"

export default function AboutPage() {
    return (
        <>
        <section id="about" className="overflow-hidden bg-background px-6 py-24 md:px-12 lg:py-32 -scroll-mt-25">
            <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24 gap-y-4">
                {/* Section Heading */}
                <div className="relative">
                    <SectionHeading 
                        eyebrow={HOME_ABOUT.eyebrow}
                        eyebrowClassName="items-center justify-start text-left mb-10"
                        title={HOME_ABOUT.heading}
                        description={HOME_ABOUT.description}
                        secondDescription={HOME_ABOUT.secondaryDescription}
                        quote={HOME_ABOUT.quote}
                        className="mb-4"
                        
                    />
                
                    {/* CTA */}
                    <div className="mt-15">
                        <Link
                        href={HOME_ABOUT.cta.href}
                        className="group inline-flex items-center gap-4 border-b border-foreground/30 pb-3 text-md tracking-[0.2em] text-foreground transition-colors hover:border-accent hover:text-accent">
                                {HOME_ABOUT.cta.label}
                                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2">
                                    →
                                </span>
                        </Link>
                    </div>
                </div>
                {/* Image composition */}
                <div className="relative mx-auto w-full max-w-140 lg:mx-0">
                    {/* decorative frame */}
                    <div aria-hidden="true" className="absolute -right-4 -top-4 h-full w-full border border-accent/60 md:-right-6 md:-top-6"/>
                    {/* Main Image */}
                    <div className="relative aspect-4/5 overflow-hidden bg-muted">
                        <Image 
                            src={HOME_ABOUT.image}
                            alt={HOME_ABOUT.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover transition-transform duration-700 hover:scale-[1.03]"/>
                    </div>
                    {/* Image label */}
                    <div className="absolute -bottom-7 -left-3 bg-card px-5 py-4 shadow-sm md:-left-6 md:px-7">
                        <span className="block text-[10px] tracking-[0.25em] text-accent">
                            CHRISHNA PHOTOGRAPHY
                        </span>
                        <span className="mt-1 block font-serif text-lg text-foreground">
                            Every moment, a story.
                        </span>
                    </div>
                    {/* Decorative Number */}
                    <span className="absolute -right-3 bottom-12 hidden font-serif text-6xl text-white/90 drop-shadow-md md:block">
                        01
                    </span>
                </div>
                {/* Editorial content */}
                
            </div>
        </section>
        <section className="flex items-center justify-center">
            <div className="z-20">
                <ScrollDownBtn targetId="featured"/>
            </div>
        </section>
        </>
    )
}

{/* <div className="mb-7 flex items-center gap-4">
                        <span className="h-px w-10 bg-accent" />
                        <span className="text-[11px] tracking-[0.3em]">
                            {HOME_ABOUT.eyebrow}
                        </span>
                    </div>
                    <h2 className="max-w-xl font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                        {HOME_ABOUT.heading}
                    </h2>
                    <div className="my-8 h-px w-16 bg-accent/70" />
                    <p className="mb-6 max-w-lg text-base leading-8 text-muted-foreground">
                        {HOME_ABOUT.description}
                    </p>
                    <p className="max-w-lg text-base leading-8 text-muted-foreground">
                        {HOME_ABOUT.secondaryDescription}
                    </p> */}
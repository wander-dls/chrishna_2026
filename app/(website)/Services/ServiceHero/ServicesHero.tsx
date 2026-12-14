import Image from "next/image"

import { SERVICES_PAGE } from "@/constants/website/services"

export default function ServicesHero() {

    const { hero } = SERVICES_PAGE

    return (
        <section className="bg-background px-6 pb-20 pt-32 md:px-12 md:pb-28 md:pt-40">
            <div className="mx-auto max-w-7xl">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                    {/* Content */}
                    <div className="max-w-xl">
                        <p className="mb-6 text-xs font-medium tracking-[0.3em] text-accent">
                            {hero.eyebrow}
                        </p>
                        <h2 className="font-serif text-5xl leading-[1.15] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                            {hero.heading}
                        </h2>
                        <p className="mt-7 max-w-lg text-base leading-8 text-muted-foreground md:text-lg">
                            {hero.description}
                        </p>
                        <div className="mt-10">
                            <a 
                                href="/contact"
                                className="inline-flex items-center justify-center border border-primary bg-primary px-8 py-4 text-xs font-medium tracking-[0.2em] text-primary-foreground transition-colors hover:bg-primary/90">
                                LET&apos;S CONNECT 
                            </a>
                        </div>
                    </div>
                    {/* Image */}
                    <div className="relative">
                        <div className="relative aspect-4/5 w-full overflow-hidden">
                            <Image 
                                src={hero.image}
                                alt={hero.imageAlt}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover z-10"/>
                        </div>
                        <div className="pointer-events-none absolute -bottom-2 -left-2 z-8 h-full w-full border border-accent md:-bottom-6 md:-left-6"/>
                    </div>
                </div>
            </div>
        </section>
    )
}
import Image from "next/image"
import SectionHeading from "../../Share/SectionHeading"

import { SERVICES_PAGE } from "@/constants/website/services"

export default function ServicesHero() {

    const { hero } = SERVICES_PAGE

    return (
        <section className="bg-background px-6 pb-20 pt-32 md:px-12 md:pb-28 md:pt-40">
            <div className="mx-auto max-w-7xl">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                    {/* Content */}
                    <div className="max-w-xl">
                        <SectionHeading 
                            eyebrow={hero.eyebrow}
                            eyebrowClassName="justify-start"
                            title={hero.heading}
                            description={hero.description}
                            alignment="left"
                        />
                        <div className="mt-10">
                            <a 
                                href="/Contact"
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
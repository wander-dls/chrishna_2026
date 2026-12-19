import Image from "next/image"
import SectionHeading from "@/app/(website)/components/Share/SectionHeading"

import { ABOUT_PAGE } from "@/constants/website/about"

export default function AboutHero() {

    const { hero } = ABOUT_PAGE

    return (
        <section className="px-6 pb-20pt-32 md:px-12 mb-28 md:mt-40">
            <div className="mx-auto max-w-7xl">
                {/* Hero Introduction */}
                <div className="mx-auto mb-16 max-w-5xl text-center">
                    <SectionHeading 
                        eyebrow={hero.eyebrow}
                        title={hero.heading}
                        description={hero.description}
                    />
                </div>
                {/* Hero Image */}
                <div className="relative h-87.5 overflow-hidden md:h-125 lg:h-162.5">
                    <Image 
                        src={hero.image}
                        alt={hero.imageAlt}
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw, 120px"
                        className="object-cover"
                    />
                </div>
                     <p className="mb-6 text-sm tracking-[0.3em] text-accent text-center mt-6">
                        {hero.imageCaption}
                    </p>

            </div>
        </section>
    )
}
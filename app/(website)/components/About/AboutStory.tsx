import Image from "next/image"

import { ABOUT_PAGE } from "@/constants/website/about"

export default function AboutStory() {

    const { story } = ABOUT_PAGE

    return (
        <section className="bg-card px-6 py-24 md:px-12 md:py-32">
            <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-24">
                {/* Story Image */}
                <div className="relative h-112.5 overflow-hidden md:h-150">
                    <Image 
                        src={story.image}
                        alt={story.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"/>
                </div>
                {/* Story Content */}
                <div className="max-w-7xl">
                    <p className="mb-5 text-xs tracking-[0.3em] text-accent">
                        {story.eyebrow}
                    </p>
                    <h2>
                        {story.heading}
                    </h2>
                    <p>
                        {story.description}
                    </p>
                    <p>
                        {story.secondaryDescription}
                    </p>
                    <p>
                        {story.closingStatement}
                    </p>
                </div>
            </div>
        </section>
    )
}
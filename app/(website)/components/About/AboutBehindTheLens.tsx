import Image from "next/image"
import SectionHeading from "../Share/SectionHeading"
import ScrollDownBtn from "../Share/ScrollDownBtn"

import { ABOUT_PAGE, IMAGE_LAYOUT } from "@/constants/website/about"

export default function AboutBehindTheLens() {

    const { behindTheLens } = ABOUT_PAGE

    return (
        <section id="behind" className="bg-card px-6 py-24 md:px-12 md:py-32 -scroll-mt-50
        ">
            <div className="mx-auto max-w-7xl">
                {/* Section Heading */}
                <div className="mx-auto mb-16 max-w-6xl text-center">
                    <SectionHeading 
                        linesClassName="hidden"
                        eyebrow={behindTheLens.eyebrow}
                        title={behindTheLens.heading}
                        description={behindTheLens.description}
                    />
                </div>
                {/* Photography Collage */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
                    {
                        behindTheLens.images.map(image => (
                            <div
                                key={image.id}
                                className={`relative overflow-hidden ${IMAGE_LAYOUT[image.layout]}`}    
                            >
                                <Image 
                                    src={image.src}
                                    alt={image.alt}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 560vw"
                                    className="object-cover transition-transform duration-700 hover:scale-105"
                                />
                            </div>
                        ))
                    }
                </div>
            </div>
            <div className="flex items-center justify-center mt-20">
                <ScrollDownBtn targetId="values"/>
            </div>
        </section>
    )
}
import Link from "next/link"
import Image from "next/image"

// Components
import  SectionHeading  from "@/app/(website)/components/Share/SectionHeading"
import ScrollDownBtn from "@/app/(website)/components/Share/ScrollDownBtn"

import { FEATURED_WORK } from "@/constants/home/featured"

export default function FeaturedWork() {
    return (
        <>
            <section id="featured" className="mx-auto text-center bg-background px-6 py-24 md:px-12 lg:px-20 -scroll-mt-15">
                <div className="mx-auto max-w-7xl space-y-14">
                    {/* Section Heading */}
                    <SectionHeading
                        eyebrow={FEATURED_WORK.eyebrow}
                        eyebrowClassName="flex items-center justify-center"
                        title={FEATURED_WORK.heading}
                        description={FEATURED_WORK.description}
                        descriptionClassName="text-2xl"

                    />
                
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {
                            FEATURED_WORK.categories.map((category, index) => (
                                <div key={index}>
                                    <Link 
                                        key={index}
                                        href={category.href}
                                        className="group block rounded-md">
                                        <div className="relative aspect-4/5 overflow-hidden">
                                            <Image
                                                src={category.image}
                                                alt={category.title}
                                                fill
                                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                loading="eager"
                                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                            />
                                        </div>
                                        <div className="mt-5 space-y-2">
                                            <h3 className="font-serif text-2xl text-foreground">{category.title}</h3>
                                            <p className="text-sm leading-relaxed text-muted-foreground mt-2">{category.description}</p>
                                        </div>
                                    </Link>
                                </div>
                            )) 
                        }
                    </div>
                </div>
            </section>
            <section className="flex items-center justify-center -mt-15 mb-10">
                <div className="z-20">
                    <ScrollDownBtn targetId="cta" />
                </div>
            </section>
        </>
    )
}
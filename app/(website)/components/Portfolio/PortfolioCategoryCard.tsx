import Image from "next/image"
import Link from "next/link"
import SectionHeading from "../Share/SectionHeading"

import type { PortfolioCategoryCardProps } from "@/types/website"

export default function PortfolioCategoryCard({
    title,
    description,
    image,
    imageAlt,
    href,
    linkLabel = "EXPLORE COLLECTION"
}: PortfolioCategoryCardProps){

    return (
        <Link href={href} className="group block">
            <div className="relative aspect-4/5 overflow-hidden bg-muted">
                <Image 
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* image overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"/>
                {/* Category Content */}
                <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
                    <SectionHeading 
                        linesClassName="hidden"
                        title={title}
                        titleClassName="text-3xl! md:text-4xl! text-primary-foreground! -mb-7!"
                        description={description}
                        descriptionClassName="leading-5! -mb-6"
                    />
                    <span className="-mt-8 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.2em]">
                        {linkLabel}
                        <span>
                            →
                        </span>
                    </span>
                </div>
            </div>
        </Link>
    )
}
export const instant = false

import Image from "next/image"
import Link from "next/link"
import SectionHeading from "../Share/SectionHeading"

import type { PortfolioGalleryCardProps } from "@/types/website"

export default function PortfolioGalleryCard ({ title, coverImage, href }: PortfolioGalleryCardProps) {
    return (
        <Link 
            href={href}
            className="group block">
                <div className="relative aspect-4/5 overflow-hidden bg-muted">
                    <Image 
                        src={coverImage}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    /> 
                    <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
                    <span className="absolute bottom-5 right-5 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full border border-primary-foreground text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <span>↗</span>
                    </span>
                </div>
                <div className="mt-4">
                    <h3>
                        <SectionHeading 
                            linesClassName="hidden"
                            title={title}
                            titleClassName="font-serif text-5xl! text-foreground transition-colors group-hover:text-accent! text-center"
                        />
                    </h3>
                </div>
            </Link>
    )
}
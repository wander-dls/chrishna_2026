import Image from "next/image"
import Link from "next/link"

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
                        className=" object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                </div>

                <div className="mt-4">
                    <h3 className="font-serif text-xl text-foreground transition-colors group-hover:text-accent">
                        {title}
                    </h3>
                </div>
            </Link>
    )
}
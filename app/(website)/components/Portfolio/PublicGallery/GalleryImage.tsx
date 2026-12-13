import { useState } from "react"
import { Skeleton } from "@/components/ui/skeleton"

import Image from "next/image"

import type { GalleryImageProps } from "@/types/website"

export default function GalleryImage({
    src,
    alt,
    sizes,
    className
}: GalleryImageProps) {
    const [isLoaded, setIsLoaded] = useState(false)
    const [hasError, setHasError] = useState(false)

    return (
        <div className="relative w-full h-full">
            {
                !isLoaded && !hasError && (
                    <Skeleton className="absolute inset-0 w-full h-full rounded-none" />
                )
            }

            {
                !hasError && (
                    <Image 
                        src={src}
                        alt={alt}
                        sizes={sizes}
                        onLoad={() => setIsLoaded(true)}
                        onError={() => setHasError(true)}
                        className={`${className ?? ""} transition-opacity duration-500 ${isLoaded ? "opacity-100" : "opacity-0"}`}
                        fill
                    />
                )
            }

            {
                hasError && (
                    <div
                        role="img"
                        aria-label={`Unable to load ${alt}`}
                        className="absolute inset-0 flex items-center justify-center bg-muted text-sm text-muted-foreground"
                        >
                            Image unavailable
                        </div>
                )
            }
        </div>
    )
}
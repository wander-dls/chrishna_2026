"use client"

import Image from "next/image"
import PhotoGalleryGrid from "./PhotogalleryGrid"
import PhotoLightbox from "./PhotoLightbox"

// types
import type { PhotoGalleryProps } from "@/types/website"

// hook
import  useLightbox  from "@/hooks/useLightbox"

export default function PhotoGallery({ photos, galleryTitle }: PhotoGalleryProps) {
    const {
        activeIndex,
        openLightbox,
        closeLightbox,
        showPrevious,
        showNext
    } = useLightbox(photos.length)

    const activePhoto = activeIndex !== null ? photos[activeIndex] : null

    return (
        <>
            <PhotoGalleryGrid 
                photos={photos}
                galleryTitle={galleryTitle}
                onPhotoClick={openLightbox}
            />

            {
                activePhoto && (
                    <PhotoLightbox
                        photo={activePhoto}
                        galleryTitle={galleryTitle}
                        onClose={closeLightbox}
                        onPrevious={showPrevious}
                        onNext={showNext}
                        currentIndex={activeIndex}
                        totalPhotos={photos.length}
                    />
                )
            }
        </>
    )
}
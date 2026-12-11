"use client"

import PhotoGalleryGrid from "./PhotoGalleryGrid"
import PhotoLightbox from "./PhotoLightbox"

// types
import type { PhotoGalleryProps } from "@/types/website"

// hook
import  useLightbox  from "@/hooks/useLightbox"
import useLightboxFocus from "@/hooks/useLightboxFocus"

export default function PhotoGallery({ photos, galleryTitle }: PhotoGalleryProps) {

    const {
        activeIndex,
        openLightbox,
        closeLightbox,
        showPrevious,
        showNext
    } = useLightbox(photos.length)

    const activePhoto = activeIndex !== null ? photos[activeIndex] : null

    const {
        rememberTrigger,
        restoreFocus,
        closeButtonRef
    } = useLightboxFocus(activePhoto !== null)

    return (
        <>
            <PhotoGalleryGrid 
                photos={photos}
                galleryTitle={galleryTitle}
                onPhotoClick={(index, button) => {
                    rememberTrigger(button)
                    openLightbox(index)
                }}
            />

            {
                activePhoto && (
                    <PhotoLightbox
                        photo={activePhoto}
                        galleryTitle={galleryTitle}
                        onClose={() => {
                            closeLightbox()
                            restoreFocus()
                        }}
                        onPrevious={showPrevious}
                        onNext={showNext}
                        currentIndex={activeIndex}
                        totalPhotos={photos.length}
                        closeButtonRef={closeButtonRef}
                    />
                )
            }
        </>
    )
}
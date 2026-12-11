"use client"

import { useEffect } from "react"
import { GALLERY_CONSTANTS } from "@/constants/gallery"

import Image from "next/image"

// types
import type { PhotoLighboxProps } from "@/types/website"
import { X, ArrowLeft, ArrowRight } from "lucide-react"



export default function PhotoLightbox({
  photo,
  galleryTitle,
  onClose,
  onPrevious,
  onNext,
  currentIndex,
  totalPhotos,
  closeButtonRef
}: PhotoLighboxProps) {

  useEffect(() => {
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = "hidden"

    const handleKeyDown =(event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
      if (event.key === "ArrowLeft") onPrevious()
      if (event.key === "ArrowRight") onNext()
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [onClose, onPrevious, onNext])

  if(!photo.imageUrl) return null

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-label="photo viwer"
      className={GALLERY_CONSTANTS.lightbox.overlay}
      onClick={onClose}>
        {/* close button */}
        <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="close photo viwer"
            className="absolute right-5 top-5 z-20 text-4xl text-white transition-opacity hover:opacity-70">
            <X width={24} height={24}/>
        </button>
        {/* previous button */}
        {
          totalPhotos > 1 && (
            <button
                type="button"
                onClick={e => {
                  e.stopPropagation()
                  onPrevious()
                }}
                aria-label="previous photo"
                className="absolute left-3 z-20 rounded-full bg-white/10 px-4 py-3 text-2xl text-white transition-colors hover:bg-white/20 md:left-8">
              <ArrowLeft />
            </button>
          )}
          {/* Enlarged image */}
          <div 
            className={GALLERY_CONSTANTS.lightbox.imageContainer}
            onClick={e => e.stopPropagation()}
          >
            <Image
              src={photo.imageUrl}
              alt={photo.altText || photo.caption || galleryTitle}
              fill
              priority
              loading="eager"
              sizes={GALLERY_CONSTANTS.lightbox.imageSizes}
              className={GALLERY_CONSTANTS.lightbox.imageClass} />
              {
                photo.caption && (
                  <p className="absolute -bottom-8 left-0 right-0 text-center text-sm text-white/80">{photo.caption}</p>
                )
              }
          </div>
          {/* Next button */}
          {
            totalPhotos > 1 && (
              <button 
                  type="button"
                  onClick={e => {
                    e.stopPropagation()
                    onNext()
                  }}
                  aria-label="next photo"
                  className="absolute right-3 z-20 rounded-full bg-white/10 px-4 py-3 text-2xl text-white transition-colors hover:bg-white/20 md:right-8">
                    <ArrowRight />
                  </button>
            )}
            {/* photo counter */}
            {
              totalPhotos > 1 && (
                <p className="absolute bottom-5 right-6 text-sm text-white/70">
                  {(currentIndex ?? 0) + 1} / {totalPhotos}
                </p>
              )
            }
      </div>
  )
}
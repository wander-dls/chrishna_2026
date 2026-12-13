"use client"

import GalleryImage from "./GalleryImage"

import type { PhotoGalleryGridProps } from "@/types/website"
import { GALLERY_CONSTANTS } from "@/constants/gallery"

function PhotoGalleryGrid({
    photos,
    galleryTitle,
    onPhotoClick
}: PhotoGalleryGridProps) {
  return (
    <div className={GALLERY_CONSTANTS.grid.columns}>
      {
        photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            disabled={!photo.imageUrl}
            onClick={e => onPhotoClick(index, e.currentTarget)}
            aria-label={`view ${photo.caption || galleryTitle}`}
            className={`group relative ${GALLERY_CONSTANTS.grid.imageAspectRatio} overflow-hidden bg-muted disabled:cursor-default`}
          >
              {
                photo.imageUrl && (
                  <GalleryImage 
                      src={photo.imageUrl}
                      alt={photo.altText || photo.caption || galleryTitle}
                      sizes={GALLERY_CONSTANTS.grid.imageSizes}
                      className={GALLERY_CONSTANTS.grid.imageTransition}
                      />
                )
              }
          </button>
        ))
      }
    </div>
  )
}
export default PhotoGalleryGrid
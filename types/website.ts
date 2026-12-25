export const instant = false

export interface SectionHeadingProps {
    eyebrow?: string
    title?: string
    description?: string
    secondDescription?: string
    alignment?: "left" | "center" | "right"
    className?: string
    eyebrowClassName?: string
    titleClassName?: string
    descriptionClassName?: string
    secondaryDescriptionClassName?: string
    linesClassName?: string
    // for about section on home
    quote?: string
}

export interface PortfolioCategoryPageProps {
    params: Promise<{ category: string }>
}

export interface PortfolioGalleryCardProps {
    title: string
    coverImage: string
    href: string
}

export interface PublicGalleryPageProps {
    params: Promise<{ 
        category: string
        slug: string
    }>
}

export interface PortfolioCategoryCardProps {
    title: string
    description: string
    image: string
    imageAlt: string
    href: string
    linkLabel?: string
}

export interface PublicGalleryPhoto {
    id: string
    imageUrl: string | null
    caption: string | null
    altText: string | null
}

export interface PhotoGalleryProps {
    photos: PublicGalleryPhoto[]
    galleryTitle: string
}

export interface PhotoGalleryGridProps {
    photos: PublicGalleryPhoto[]
    galleryTitle: string
    onPhotoClick: (
        index: number,
        button: HTMLButtonElement
    ) => void
}

export interface PhotoLighboxProps {
    photo: PublicGalleryPhoto
    galleryTitle: string
    onClose: () => void
    onPrevious: () => void
    onNext: () => void
    currentIndex: number | null
    totalPhotos: number
    closeButtonRef: React.RefObject<HTMLButtonElement | null>
}

export interface GalleryImageProps {
    src: string
    alt: string
    sizes: string
    className?: string
}

export interface ScrollDownBtnProps {
    targetId: string
}

export type BehindTheLensImageLayout = "featured" | "wide" | "square"


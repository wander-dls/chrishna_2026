import { useState, useCallback } from "react"

export default function useLightbox(totalPhotos: number) {
    const [activeIndex, setActiveIndex] = useState<number | null>(null)

    const openLightbox = useCallback((index: number) => {
            setActiveIndex(index)
    }, [])

    const closeLightbox = useCallback(() => {
        setActiveIndex(null)
    }, [])

    const showPrevious = useCallback(() => {
        setActiveIndex(current => {
            if (current === null || totalPhotos === 0) return current

            return (current - 1 + totalPhotos) % totalPhotos
        })
    }, [totalPhotos])

    const showNext = useCallback(() => {
        setActiveIndex(current => {
            if(current === null || totalPhotos === 0) return current

            return (current + 1) % totalPhotos
        })
    }, [totalPhotos])

    return {
        activeIndex,
        openLightbox,
        closeLightbox,
        showPrevious,
        showNext   
    }
}
"use client"

import { useCallback } from "react"

export default function useChrishnaPhoto() {

    const scrollToTop = useCallback(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }, [])
    return {
        scrollToTop
    }
}
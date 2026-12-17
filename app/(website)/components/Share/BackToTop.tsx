"use client"

import { useEffect, useState } from 'react'
import { ChevronUp } from 'lucide-react'

const BackToTop = () => {

    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsVisible(window.scrollY > 100)
        }

        handleScroll()

        window.addEventListener('scroll', handleScroll, {
            passive: true
        })

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    const scroillToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    if (!isVisible) return null


  return (
    <button  
        type="button"
        onClick={scroillToTop}
        aria-label="back to Top"
        title="Back to Top"
        className='fixed bottom-6 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-all duration-200 hover:translate-y-1 hover:bg-muted-foreground focus-visible:outline-2 focus-visible:outline-valmaids-color-primary sm:bottom-8 sm:right-8 cursor-pointer'>
        <ChevronUp className='h-9 w-9' />
    </button>
  )
}

export default BackToTop
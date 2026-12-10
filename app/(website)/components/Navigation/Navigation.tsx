"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

import Link from "next/link"
import Image from "next/image"

// Logo
import Logo from "@/public/images/logos/chrishna-logo-horizontal.svg"

// data
import { PUBLIC_NAVIGATION } from "@/constants/navigation"

export default function Navigation() {
    const [ isMenuOpen, setIsMenuOpen ] = useState(false)

    return (
       <header className="relative z-50 border-b border-border bg-background">
            <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12">
                <Link 
                    href="/" 
                    onClick={() => setIsMenuOpen(false)}
                >
                    <Image src={Logo} alt="Chrishna Logo" width={300} height={300} className="pointer-events-none h-auto w-80 md:w-65"/>
                </Link>
        
                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    {
                        PUBLIC_NAVIGATION.map(({label, href}) => (
                            <Link 
                                key={href} 
                                href={href} 
                                className="text-sm tracking-wide text-foreground transition-colors hover:text-accent"
                            >
                                {label}
                            </Link>
                        ))
                    }
                     <Link 
                        href="/client/login" 
                        className="border border-foreground px-5 py-2.5 text-xs tracking-widest text-foreground transition-colors hover:bg-foreground hover:text-background"
                        onClick={() => setIsMenuOpen(false)}>
                        Client Login
                    </Link>
                </div>
                {/* Mobile Menu Button */}
                <div className="bg-red-500 z-50 md:hidden">
                    <button
                        type="button"
                        onClick={() => {
                            console.log("Click detected")
                            setIsMenuOpen(prev => !prev)
                        }}
                        className="relative cursor-pointer min-h-12 min-w-12">
                        {isMenuOpen ? <X size={24} className="pointer-events-none items-center" /> : <Menu size={24} className="pointer-events-none items-center"/>}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div 
                        id="mobile-navigation" 
                        className="absolute left-0 right-0 top-full border-b border-border bg-background px-6 py-6 shadow-lg md:hidden">
                        <div className="flex flex-col gap-6">
                            {
                                PUBLIC_NAVIGATION.map(({label, href}) => (
                                    <Link 
                                        key={href} 
                                        href={href} 
                                        className="text-sm tracking-wide text-foreground transition-colors hover:text-accent"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {label}
                                    </Link>
                                ))
                            }
                            <Link 
                                href="/client/login" 
                                className="border border-foreground px-5 py-2.5 text-xs tracking-widest text-foreground transition-colors hover:bg-foreground hover:text-background text-center"
                                onClick={() => setIsMenuOpen(false)}>
                                Client Login
                            </Link>
                        </div>
                    </div>
                )}
            </nav>
       </header> 
    )
}

    //   <button 
    //     type="button"
    //     aria-label={isMenuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
    //     aria-expanded={isMenuOpen}
    //     aria-controls="mobile-navigation"
    //     onClick={() => {
    //         setIsMenuOpen(prev => !prev)
    //     }}
    //     className="relative touch-manipulation pointer-events inline-flex items-center justify-center text-foreground md:hidden p-3">
    //     {
    //         isMenuOpen ? <X size={24} /> : <Menu size={24} />
    //     }
    // </button>
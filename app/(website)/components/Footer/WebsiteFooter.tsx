"use client"

import Link from "next/link"
import useChrishnaPhoto from "@/hooks/useChrishnaPhoto"
import BackToTop from "../Share/BackToTop"

import { FOOTER_CONTENT } from "@/constants/website/footer"

export default function WebsiteFooter() {

    const { scrollToTop } = useChrishnaPhoto()
    const { brand } = FOOTER_CONTENT
    const currentYear = new Date().getFullYear()

    return (
        <footer className="border-t border-border bg-background text-center" >
            <div className="mx-auto max-w-7xl px-6 py-16 md:px-12">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link
                        href="/" 
                            onClick={scrollToTop}
                            className="font-serif text-2xl tracking-wide text-foreground">
                                {brand.name}
                        </Link>
                        <p className="mt-3 text-xs tracking-[0.2em] text-accent">
                            {brand.tagline}
                        </p>
                        <p className="mx-auto mt-5 max-w-xs text-sm leading-7 text-muted-foreground md:mx-0">
                            {brand.description}
                        </p>
                    </div>
                    {/* Explore */}
                    <div>
                        <h2 className="mb-5 text-xs font-semibold trancking-[0.2em] text-foreground">
                            EXPLORE
                        </h2>
                        <ul className="space-y-3">
                            {
                                FOOTER_CONTENT.navigation.map(item => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className="text-sm text-muted-foreground transition-colors hover:text-accent">
                                                {item.label}
                                        </Link>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                    {/* Portfolio */}
                    <div>
                        <h2 className="mb-5 text-xs font-semibold tracking-[0.2em] text-foreground">
                            PORTFOLIO
                        </h2>
                        <ul className="space-y-3">
                            {
                                FOOTER_CONTENT.portfolio.map(item => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className="text-sm text-muted-foreground transition-colors hover:text-accent">
                                                {item.label}
                                        </Link>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                    {/* Connect */}
                    <div>
                        <h2 className="mb-5 text-xs font-semibold trancking-[0.2em] text-foreground">
                            CONNECT
                        </h2>
                        <ul className="space-y-3">
                            {
                                FOOTER_CONTENT.social.map(item => (
                                    <li key={item.href}>
                                        <a 
                                            href={item.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-muted-foreground transition-colors hover:text-accent">
                                            {item.label}
                                        </a>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                </div>
                {/* copyright */}
                <div className="mt-16 border-t border-border pt-6">
                    <p className="text-center text-xs tracking-wide text-muted-foreground">
                        &copy;{" "}{currentYear} {FOOTER_CONTENT.brand.name}.{" "}
                        {FOOTER_CONTENT.copyright}
                    </p>
                </div>
            </div>
            <BackToTop />
        </footer>
    )
}
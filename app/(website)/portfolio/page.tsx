import Link from "next/link"
import Image from "next/image"
import SectionHeading from "@/app/(website)/components/Share/SectionHeading"
// import BackToTop from "../components/Share/BackToTop"

import { PORTFOLIO_CATEGORIES, PORTFOLIO_HEADING } from "@/constants/portfolio/categories"

export default function PortfolioPage() {
    return (
        <main className="bg-background px-6 py-24 md:px-12 md:py-32">
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <header className="mx-auto mb-16 max-w-4xl text-center">
                    <SectionHeading
                        eyebrow={PORTFOLIO_HEADING.eyebrow}
                        title={PORTFOLIO_HEADING.heading}
                        description={PORTFOLIO_HEADING.description}
                        alignment="center"
                    />
                </header>
                {/* Portfolio Categories */}
                <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                    {
                        Object.entries(PORTFOLIO_CATEGORIES.categories).map(([slug, category]) => (
                    
                                <Link
                                    key={slug}
                                    href={category.href}
                                    className="group"
                                >
                                    <div className="relative aspect-4/5 overflow-hidden bg-muted">
                                        <Image 
                                            src={category.image}
                                            alt={category.imageAlt}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            className="object-cover transition-transform duration-700 hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/40"/>
                                        <div className="absolute insent-x-0 -bottom-4 p-8 text-white">
                                            <h3 className="font-serif text-4xl">
                                                {category.title}
                                            </h3>
                                            <p className="text-sm text-white/80 leading-7">
                                                {category.description}
                                            </p>
                                            <span className="inline-block text-xs tracking-[0.2em] font-semibold">
                                                {category.linkLabel} <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2"> → </span>
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                        ))
                    }
                </div>
            </div>
            {/* <BackToTop /> */}
        </main>
    )
}
import Link from "next/link"
import Image from "next/image"
import SectionHeading from "@/app/(website)/components/Share/SectionHeading"
import PortfolioCategoryCard from "../components/Portfolio/PortfilioCategoryCard"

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
                        PORTFOLIO_CATEGORIES.categories.map(category => (
                            <PortfolioCategoryCard
                                key={category.href}
                                title={category.title}
                                description={category.description}
                                image={category.image}
                                imageAlt={category.imageAlt}
                                href={category.href}
                                linkLabel={category.linkLabel}
                            />
                        ))
                    }
                </div>
            </div>
            {/* <BackToTop /> */}
        </main>
    )
}
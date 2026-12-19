import Link from "next/link"
import Image from "next/image"
import SectionHeading from "@/app/(website)/components/Share/SectionHeading"

import { PORTFOLIO_CATEGORIES, PORTFOLIO_HEADING } from "@/constants/portfolio/categories"

export default function PortfolioPage() {
    return (
        <section className="bg-background px-6 py-24 md:px-12 md:py-32">
            <div className="mx-auto max-w-7xl space-y-14">
                <SectionHeading
                    eyebrow={PORTFOLIO_HEADING.eyebrow}
                    title={PORTFOLIO_HEADING.heading}
                    description={PORTFOLIO_HEADING.description}
                    alignment="center"
                />
            </div>
            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                    {
                        PORTFOLIO_CATEGORIES.categories.map(category => (
                            <article
                                key={category.title}
                                className="group"
                            >
                                <Link
                                    href={category.href}
                                    className="block"
                                >
                                    <div className="relative aspect-4/5 overflow-hidden bg-muted">
                                        <Image 
                                            src={category.image}
                                            alt={category.imageAlt}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            className="object-cover transition-transform duration-700 hover:scale-105"
                                        />
                                    </div>
                                    <div>
                                        <h3>
                                            {category.title}
                                        </h3>
                                        <p>
                                            {category.description}
                                        </p>
                                        <span>
                                            Learn More
                                        </span>
                                    </div>
                                </Link>
                            </article>
                        ))
                    }
                </div>
            </div>
        </section>
    )
}
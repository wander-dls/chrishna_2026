import Link from "next/link"

import { SERVICES_PAGE } from "@/constants/website/services"


export default function ServicesPackages() {

    const { packages } = SERVICES_PAGE

    return (
        <section className="bg-card px-6 py-24 md:px-12 md:py-32">
            <div className="mx-auto max-w-7xl">
                {/* Section heading */}
                <div className="mx-auto mb-16 max-w-2xl text-center">
                    <p className="mb-5 text-xs font-medium tracking-[0.3em] text-accent">
                        {packages.eyebrow}
                    </p>
                    <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
                        {packages.heading}
                    </h2>
                    <p className="mt-6 text-base leading-8 text-muted-foreground">
                        {packages.description}
                    </p>
                </div>
                {/* Package cards */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:items-center">
                    {
                        packages.items.map(item => (
                            <article 
                                key={item.id}
                                className={`relative flex h-full flex-col border p-8 transition-shadow duration-300 hover:shadow-lg md:p-10 ${item.featured ? "border-accent bg-background lg:scale-105" : "border-border bg-background"}`}>
                                    {
                                        item.featured && (
                                            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent px-5 py-2 text-[10px] font-medium tracking-[0.2em] text-white">
                                                MOST POPULAR
                                            </span>
                                        )
                                    }
                                    <div>
                                        <h3 className="font-serif text-2xl text-foreground">
                                            {item.name}
                                        </h3>
                                        <p className="mt-3 min-h-12 text-sm leading-6 text-muted-foreground">
                                            {item.description}
                                        </p>
                                        <p className="mt-8 font-serif text-3xl text-foreground">
                                            {item.price}
                                        </p>
                                    </div>
                                    <div className="my-8 h-px bg-border"/>
                                    <ul className="flex-1 space-y-4">
                                        {
                                            item.features.map(feature => (
                                                <li 
                                                    key={feature}
                                                    className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
                                                        <span className="my-1 text-accent">✓</span>
                                                        {feature}
                                                </li>
                                            ))
                                        }
                                    </ul>
                                    <Link
                                        href="/Contact"
                                        className={`mt-10 flex w-full items-center justify-center px-6 py-4 text-xs font-medium tracking-[0.2em] transition-colors ${item.featured ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-primary text-primary hover:bg-primary hover:text-primary-foreground"}`}>
                                            {item.cta}
                                    </Link>
                            </article>
                        ))
                    }
                </div>
                <p className="mt-12 text-center text-xs leading-6 text-muted-foreground">
                    Package pricing and inclusions are examples and will be updated.
                    Custom photography experiences may also be available.
                </p>
            </div>
        </section>
    )
}
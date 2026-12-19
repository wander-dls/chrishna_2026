import Image from "next/image"
import Link from "next/link"

import { SERVICES_PAGE } from "@/constants/website/services"

export default function ServicesGrid() {

    return (
        <section className="bg-background px-6 py-24 md:px-12 md:py-32">
            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                    {
                        SERVICES_PAGE.services.map(service => (
                            <article
                                key={service.id}
                                className="group">
                                    <Link 
                                        href={service.href}
                                        className="block">
                                            <div className="relative aspect-4/5 overflow-hidden bg-muted">
                                                <Image 
                                                    src={service.image}
                                                    alt={service.imageAlt}
                                                    fill
                                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                    className="object-cover transition-transform duration-700 group-hover:scale-105"/>
                                            </div>
                                            <div className="mt-6">
                                                <h3 className="font-serif text-2xl text-foreground transition-colors group-hover:text-accent">
                                                    {service.title}
                                                </h3>
                                                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                                    {service.description}
                                                </p>
                                                <span className="mt-5 inline-block border-b border-accent pb-1 text-xs font-medium tracking-[0.2em] text-foreground  transition-colors group-hover:text-accent">
                                                    EXPLORE SERVICES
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
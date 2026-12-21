import Link from "next/link"
import SectionHeading from "../../Share/SectionHeading"

import { SERVICES_PAGE } from "@/constants/website/services"

export default function ServicesCTA() {

    const { cta } = SERVICES_PAGE

    return (
        <section className="relative overflow-hidden bg-primary px-6 py-24 md:px-12 md:py-32">
            {/* Decorative background text */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
                <span className="whitespace-nowrap font-serif text-[20vw] text-primary-foreground/[0.035]">
                    CHRISHNA
                </span>
            </div>
            <div className="relative mx-auto max-w-6xl text-center">
                <SectionHeading 
                    eyebrow={cta.eyebrow}
                    eyebrowClassName="mb-6 text-xs font-medium tracking-[0.3em] text-accent"
                    title={cta.heading}
                    titleClassName="text-primary-foreground md:text-5xl"
                    description={cta.description}
                />
                <Link
                    href={cta.href}
                    className="mt-10 inline-flex items-center justify-center border border-accent bg-accent px-9 py-4 text-xs font-medium tracking-[0.2em] text-primary transition-colors hover:bg-transparent hover:text-accent">
                        {cta.buttonLabel}
                </Link>
            </div>
        </section>
    )
}
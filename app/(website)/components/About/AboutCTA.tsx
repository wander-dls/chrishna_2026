import Link from "next/link"
import SectionHeading from "../Share/SectionHeading"

import { ABOUT_PAGE } from "@/constants/website/about"

export default function AboutCTA() {

    const { cta } = ABOUT_PAGE

    return (
        <section id="cta" className="relative isolate overflow-hidden bg-primary px-6 py-28 md:px-12 md:py-36">
            {/* Decorative Background Text */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
            >
                <span className="whitespace-nowrap font-serif text-[clamp(5rem,15vw,14rem)] text-primary-foreground/4">
                    YOUR STORY
                </span>
            </div>
            {/* Heading */}
            <div className="relative mx-auto max-w-6xl text-center">
                <SectionHeading 
                    eyebrow={cta.eyebrow}
                    title={cta.heading}
                    titleClassName="text-white!"
                    description={cta.description}
                />
                <Link
                    href={cta.href}
                    className="mt-10 inliune-flex items-center justify-center border border-accent px-9 py-4 text-xs font-medium tracking-[0.2em] text-primary-foreground transition-colors duration-300 hover:bg-transparent hover:text-accent"
                >
                    {cta.buttonLabel}
                </Link>
            </div>
        </section>
    )
}
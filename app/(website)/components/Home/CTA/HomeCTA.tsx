import Link from "next/link"
import SectionHeading from "../../Share/SectionHeading"

import { HOME_CTA } from "@/constants/home/cta"


export default function HomeCTA() {

    return (
        <section id="cta" className="relative overflow-hidden bg-primary px-6 py-24 md:px-12 lg:py-32 h-150 -scroll-mt-20">
            {/* Decorative background detail */}
            <span aria-hidden="true" className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 select-none font-serif text-[15rem] font-bold tracking-tighter text-white/3 md:text-[22rem] text-center">
                {HOME_CTA.backgroundText}
            </span>
            <div className="relative z-10 mx-auto max-w-4xl text-center">
                <SectionHeading
                    eyebrow={HOME_CTA.eyebrow}
                    title={HOME_CTA.heading}
                    description={HOME_CTA.description}
                    // eyebrowClassName="text-[10px] tracking-[0.3em] text-accent"
                    titleClassName="mx-auto max-w-3xl font-serif text-4xl leading-tight text-primary-foreground sm:text-5xl lg:text-7xl max-w-7xl"/>
                <Link
                    href={HOME_CTA.cta.href}
                    className="group mt-10 inline-flex items-center gap-4 border border-accent px-8 py-4 text-xs tracking-[0.2em] text-primary-foreground transition-all duration-300 hover:bg-accent hover:text-primary">
                        {HOME_CTA.cta.label}
                        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2">
                            →
                        </span>
                </Link>
            </div>
        </section>
    )
}
import Link from "next/link"
import ScrollDownBtn from "../../Share/ScrollDownBtn"
import SectionHeading from "../../Share/SectionHeading"

import { HOME_HERO } from "@/constants/home/home"

export default function Hero() {

    return (
        <>
        <section className="relalative flex min-h-[85vh] items-center justify-center overflow-hidden bg-muted bg-[url('/images/placeholders/home/hero/wedding_photo_for_about.jpeg')] bg-cover bg-center px-6 py-24 ">
            <div className="relative z-10 max-auto max-w-6xl space-y-8 text-center">
                <div>
                   <SectionHeading 
                        eyebrow={HOME_HERO.eyebrow}
                        eyebrowClassName="text-white text-shadow-xs text-shadow-black font-semibold text-center items-center justify-center mb-10"
                        title={HOME_HERO.heading}
                        titleClassName="text-shadow-xs text-shadow-white/80"
                        description={HOME_HERO.description}
                        descriptionClassName="text-white text-shadow-xs text-shadow-black font-semibold"
                        linesClassName="bg-white"
                        />
                </div>
                <div className="flex flex-wrap items-center justify-center gap-4">
                    <Link href={HOME_HERO.primaryCta.href} className="bg-primary px-8 py-4 text-xs tracking-widest text-primary-foreground transition-colors hover:bg-primary/90">
                        {HOME_HERO.primaryCta.label}
                    </Link>
                    <Link href={HOME_HERO.secondaryCta.href} className="border border-border px-8 py-4 text-xs tracking-widest text-primary-foreground transition-colors hover:bg-primary-foreground/10">
                        {HOME_HERO.secondaryCta.label}
                    </Link>
                </div>
            </div>
        </section>
        <section className="flex items-center justify-center -mt-12 text-primary-foreground">
            <div className="z-20 ">
                <ScrollDownBtn targetId="about"/>
            </div>
        </section>
        </>
    )
}
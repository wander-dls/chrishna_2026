import { CONTACT_CONTENT } from "@/constants/website/contact"

export default function ContactHero() {

    const { hero } = CONTACT_CONTENT

    return (
        <section className="px-6 pb-16 pt-32 md:px-12 md:pb-24 md:pt-40">
            <div className="mx-auto mb-16 max-w-3xl text-center">
                <p className="mb-6 text-xs tracking-[0.3em] text-accent">
                    {hero.eyebrow}
                </p>
                <h1 className="font-serif text-5xl leading-tight text-foreground md:text-7xl">
                    {hero.heading}
                </h1>
                <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-muted-foreground md:text-base">
                    {hero.description}
                </p>
            </div>
        </section>
    )
}
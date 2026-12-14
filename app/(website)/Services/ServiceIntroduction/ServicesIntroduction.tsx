import { SERVICES_PAGE } from "@/constants/website/services"

export default function ServicesIntroduction() {

    const { introduction } = SERVICES_PAGE

    return (
        <section className="bg-card px-6 py-24 md:px-12 md:py-32">
            <div className="mx-auto max-w-3xl text-center">
                <p className="mb-6 text-xs font-medium tracking-[0.3em] text-accent">
                    {introduction.eyebrow}
                </p>
                <h2 className="font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
                    {introduction.heading}
                </h2>
                <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
                    {introduction.description}
                </p>
                <div className="mx-auto mt-10 h-px w-16 bg-accent"/>
            </div>
        </section>
    )
}
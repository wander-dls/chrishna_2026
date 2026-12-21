import AboutHero from "../components/About/AboutHero"
import AboutStory from "../components/About/AboutStory"
import AboutPhilosophy from "../components/About/AboutPhilosophy"
import AboutBehindTheLens from "../components/About/AboutBehindTheLens"
import AboutValues from "../components/About/AboutValues"
import AboutCTA from "../components/About/AboutCTA"

export default function AboutPage() {

    return (
        <section>
            <AboutHero />
            <AboutStory />
            <AboutPhilosophy />
            <AboutBehindTheLens />
            <AboutValues />
            <AboutCTA />
        </section>
    )
}
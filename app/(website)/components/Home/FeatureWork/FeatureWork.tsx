import Link from "next/link"
import Image from "next/image"

// Components
import  SectionHeading  from "@/app/(website)/components/Share/SectionHeading"

import { FEATURED_WORK } from "@/constants/home/feature-work"

export default function FeatureWork() {
    return (
        <section>
            <div>

                {/* Section HJeading */}
                <SectionHeading
                    eyebrow={FEATURED_WORK.eyebrow}
                    title={FEATURED_WORK.heading}
                    description={FEATURED_WORK.description}
                    alignment="center"
                />
            </div>
        </section>
    )
}
export const instant = false

import { notFound } from "next/navigation"

import Link from "next/link"
import  SectionHeading from "@/app/(website)/components/Share/SectionHeading"
import PhotoGallery from "@/app/(website)/components/Portfolio/PublicGallery/PhotoGallery"

import { getPublicGalleryBySlug } from "@/lib/portfolio"
import { getPortfolioGalleryMetadata } from "@/lib/seo/portfolio"

// DATA
import { PORTFOLIO_CATEGORIES_INFO } from "@/constants/portfolio/categories"
import { GALLERY_EMPTY_STATE } from "@/constants/gallery"

// types
import type { PublicGalleryPageProps } from "@/types/website"

export async function generateMetadata({ params }: PublicGalleryPageProps) {

    const { category, slug } = await params
    

    return getPortfolioGalleryMetadata(category, slug)
}


export default async function PublicGalleryPage({
    params
}: PublicGalleryPageProps) {
    const {category, slug } = await params

    const gallery = await getPublicGalleryBySlug(category, slug)
    const categoryInfo  = PORTFOLIO_CATEGORIES_INFO[category as keyof typeof PORTFOLIO_CATEGORIES_INFO]
    const state = GALLERY_EMPTY_STATE

    if(!gallery) notFound()
    
    return (
       <main className="min-h-screen bg-background px-6 py-24 md:px-12">
            <div className="mx-auto max-w-7xl">
                {/* Category Navigation */}
                <div>
                    <Link
                        href={`/Portfolio/${category}`}
                        className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-muted-foreground transition-colors hover:text-accent"
                    >
                        <span aria-hidden="true">← </span>
                        BACK TO {categoryInfo.title.toUpperCase()}
                    </Link>
                </div>
                <header className="mx-auto mb-16 max-w-3xl text-center">
                    <SectionHeading 
                        eyebrow={categoryInfo.title.toUpperCase()}
                        title={gallery.title} 
                        description={gallery.description}
                    />
                </header>

                {
                    gallery.photos.length > 0 ? ( <PhotoGallery photos={gallery.photos} galleryTitle={gallery.title} /> ) : (
                        <SectionHeading 
                            eyebrow={state.eyebrow}
                            eyebrowClassName=""
                            title={state.title}
                            titleClassName="text-6xl!"
                            description={state.description}
                            secondDescription={state.secondDescription}
                            className="flex flex-col mt-40! items-center! justify-center!"
                        />
                    )
                }
            </div>
       </main>
    )
} 
export const instant = false

import { notFound } from "next/navigation"

import  SectionHeading from "@/app/(website)/components/Share/SectionHeading"
import PhotoGallery from "@/app/(website)/components/Portfolio/PublicGallery/PhotoGallery"

import { getPublicGalleryBySlug } from "@/lib/portfolio"
import { getPortfolioGalleryMetadata } from "@/lib/seo/portfolio"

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

    if(!gallery) notFound()
    
    return (
       <main className="min-h-screen bg-background px-6 py-24 md:px-12">
            <div className="mx-auto max-w-7xl">
                <header className="mx-auto mb-16 max-w-3xl text-center">
                    <SectionHeading title={gallery.title} description={gallery.description}/>
                </header>

                {
                    gallery.photos.length > 0 ? ( <PhotoGallery photos={gallery.photos} galleryTitle={gallery.title} /> ) : (
                        <p className="text-center text-sm text-muted-foreground">Photos for this gallery are coming soon.</p>
                    )
                }
            </div>
       </main>
    )
} 
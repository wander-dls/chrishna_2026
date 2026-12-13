import type { Metadata } from "next"

import { getPublicGalleryBySlug } from "../portfolio"

export async function getPortfolioGalleryMetadata(
    category: string,
    slug: string
): Promise<Metadata> {

    const gallery = await getPublicGalleryBySlug(category, slug)

    if(!gallery) {
        return {
            title: "Gallery Not Found | Chrishna Photography."
        }
    }

    const title = `${gallery.title} | Chrishna Photography.`

    return {
        title,
        description: gallery.description,
        
        openGraph: {
            title,
            description: gallery.description,
            type: "website",
            images: gallery.coverImgUrl ? [{ url: gallery.coverImgUrl, alt: gallery.title}] : []
        },

        twitter: {
            card: gallery.coverImgUrl ? 'summary_large_image' : 'summary',
            title,
            description: gallery.description,
            images: gallery.coverImgUrl ? [gallery.coverImgUrl] : []
        }
    }

}

import { prisma } from "@/lib/prisma"

export async function getPublicGalleriesByCategory(category: string) {
    return prisma.gallery.findMany({
        where: {
            category,
            status: "PUBLISHED",
            isPublic: true
        },
        include: {
            photos: {
                orderBy: {
                    sortOrder: "asc"
                }
            }
        },
        orderBy: [
            { sortOrder: "asc" },
            { publishedAt: "desc" }
        ]
    })
}

export async function getPublicGalleryBySlug(
    category: string,
    slug: string

) {
    return prisma.gallery.findFirst({
        where: {
            category,
            slug,
            status: "PUBLISHED",
            isPublic: true
        },
        include: {
            photos: {
                orderBy: {
                    sortOrder: "asc"
                }
            }
        }
    })
}
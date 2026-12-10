import "dotenv/config"
import { prisma } from "@/lib/prisma"


async function main() {
    const gallery = await prisma.gallery.findFirst({
        where: {
            slug: "sarah-and-james",
            category: "weddings"
        }
    })

    if(!gallery) {
        console.log("Gallery nopt found. Create it first.")
        return
    }

    const photos = [
        {
        cloudPublicId: "temp-sarah-james-01",
        imageUrl: "/images/placeholders/wedding_1.jpeg",
        altText: "Wedding photograph one",
        sortOrder: 1,
        },
        {
        cloudPublicId: "temp-sarah-james-02",
        imageUrl: "/images/placeholders/wedding_2.jpeg",
        altText: "Wedding photograph two",
        sortOrder: 2,
        },
        {
        cloudPublicId: "temp-sarah-james-03",
        imageUrl: "/images/placeholders/wedding_3.jpeg",
        altText: "Wedding photograph three",
        sortOrder: 3,
        },
    ]

    await prisma.$transaction([
        prisma.gallery.update({
            where: { id: gallery.id},
            data: {
                coverImgUrl: "/images/placeholders/wedding_1.jpeg"
            }
        }),

        ...photos.map(photo => prisma.photo.update({
            where: {
                cloudPublicId: photo.cloudPublicId,
            },
            data: {
                imageUrl: photo.imageUrl,
                altText: photo.altText,
                sortOrder: photo.sortOrder
            }
        }))
    ])

    console.log("Gallery and photo URLs updated successfully!")
}

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect()
    })
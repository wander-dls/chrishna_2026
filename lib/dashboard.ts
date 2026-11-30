import { prisma } from "@/lib/prisma"


export async function getDashboardStats() {
    const [totalGalleries, totalClients, totalPhotos, pendingInquiries ] = await Promise.all([ prisma. gallery.count(), prisma.user.count({
        where: {
            role: "CLIENT"
        }
    }),

    prisma.photo.count(),

    prisma.inquiry.count({
        where: {
            status: "PENDING"
        }
    })

])
}
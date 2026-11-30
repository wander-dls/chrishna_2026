import { prisma } from "@/lib/prisma"
import { Inquiry } from "@/prisma/.../generated/prisma/client"

// types
import type { DashboardStats } from "@/types/dashboard"

export async function getDashboardStats(): Promise<DashboardStats> {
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

    return {
        totalGalleries,
        totalClients,
        totalPhotos,
        pendingInquiries
    }
}

export async function getRecentInquiries() {
    return prisma.inquiry.findMany({
        orderBy: {
            createdAt: "desc",
        },
        take: 5
    })
}

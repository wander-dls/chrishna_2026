
import type { Inquiry } from "@/prisma/.../generated/prisma/client"

export interface StatCardProps {
    title: string
    value: string

}

export interface RecentInquiriesProps {
    inquiries: Inquiry[]
}

export interface DashboardStats {
    totalGalleries:     number
    totalClients:       number
    totalPhotos:        number
    pendingInquiries:   number
}

export interface InquiriesStatusBadgeProps {
    status: string
}

export interface InquiryDetailsPageProps {
    params: Promise<{ id: string }>
}

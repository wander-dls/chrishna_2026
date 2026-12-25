
import type { Inquiry, InquiryStatus } from "@/prisma/.../generated/prisma/client"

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
    status: InquiryStatus
}

export interface InquiryDetailsPageProps {
    params: Promise<{ id: string }>
}

export interface AdminSectionHeadingProps {
    eyebrow?: string
    title?: string
    description?: string
}

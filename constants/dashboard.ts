
import { getDashboardStats } from "@/lib/dashboard"



const stats = await getDashboardStats()

export const DASHBOARD_STATS = [
    {
        title: "Total Galleries",
        key: "totalGalleries"
    },
    {
        title: "Total Clients",
        key: "totalClients"
    },
    {
        title: "Total Photos",
        key: "totalPhotos"
    },
    {
        title: "Pending Inquiries",
        key: "pendingInquiries"
    }
] as const


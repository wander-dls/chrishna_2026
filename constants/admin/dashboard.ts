import { DashboardStats } from "@/types/dashboard"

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
] as const satisfies ReadonlyArray<{
    title: string
    key: keyof DashboardStats
}>

export const ADMIN_DASHBOARD_HEADER_INFO = {
    eyebrow: "Overview",
    title: "Admin Dashboard",
    description: "Welcome to your photography dashboard. Here's what's happening with your business.",
}


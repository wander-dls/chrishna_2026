
// types
import type { InquiriesStatusBadgeProps } from "@/types/dashboard"
import { InquiryStatus } from "@/prisma/.../generated/prisma/enums"


import { Badge } from "@/components/ui/badge"


const statusStyles: Record<InquiryStatus, string> = {
    NEW: "bg-blue-100 text-blue-800",
    PENDING: "bg-amber-100 text-amber-800",
    CONTACTED: "bg-purple-100 text-purple-800",
    IN_PROGRESS: "bg-indigo-100 text-indigo-800",
    COMPLETED: "bg-green-100 text-green-800",
    ARCHIVED: "bg-gray-100 text-gray-800"
}

export default function InquiryStatusBadge({ status }: InquiriesStatusBadgeProps) {

    const label = status.replace("_", "")

    return (
        <Badge className={statusStyles[status]}>
            {label}
        </Badge>
    )
}
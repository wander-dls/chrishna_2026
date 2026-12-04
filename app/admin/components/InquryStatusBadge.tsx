import type { InquiriesStatusBadgeProps } from "@/types/dashboard"
import { Badge } from "@/components/ui/badge"


const statusStyles: Record<string, string> = {
    NEW: "bg-blue-100 text-blue-800",
    PENDING: "bg-amber-100 text-amber-800",
    CONTACTED: "bg-purple-100 text-purple-800",
    IN_PROGRESS: "bg-indigo-100 text-indigo-800",
    COMPLETED: "bg-green-100 text-green-800",
    ARCHIVE: "bg-gray-100 text-gray-800"
}

export default function InquiryStatusBadge({ status }: InquiriesStatusBadgeProps) {
    return (
        <Badge className={statusStyles[status] ?? "bg-gray-100 text-gray-800"}>
            {status.replace("_", "")}
        </Badge>
    )
}
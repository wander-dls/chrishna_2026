import type { InquiryStatus } from "@/prisma/.../generated/prisma/client"

export interface InquiryStatusSelectProps {
    currentStatus: InquiryStatus
    onStatusChange: (newStatus: InquiryStatus) => void
    inquiryId: string
}
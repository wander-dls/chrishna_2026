"use client"
// state and prisma connection
import { useState, useTransition } from "react"
import { InquiryStatus } from "@/prisma/.../generated/prisma/client"

// actions
import { updateInquiryStatus } from "@/app/admin/inquiries/actions"

// UI components
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// types
import type { InquiryStatusSelectProps } from "@/types/inquiry"

export default function InquiryStatusSelect({ currentStatus, onStatusChange, inquiryId }: InquiryStatusSelectProps) {
    const [isPending, startTransition] = useTransition()
    const [selectedStatus, setSelectedStatus] = useState<InquiryStatus>(currentStatus)
    const [ status, setStatus ] = useState<InquiryStatus>(currentStatus)

    return (
        <>
            <div className="flex items-center gap-3 mt-2">
                <Select value={selectedStatus} onValueChange={(value) => setSelectedStatus(value as InquiryStatus)}>
                    <SelectTrigger className="w-45">
                        <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="NEW">New</SelectItem>
                        <SelectItem value="PENDING">Pending</SelectItem>
                        <SelectItem value="CONTACTED">Contacted</SelectItem>
                        <SelectItem value="COMPLETED">Completed</SelectItem>
                        <SelectItem value="ACHIVED">Achived</SelectItem>
                    </SelectContent>
                </Select>
                <Button disabled={selectedStatus === currentStatus || isPending} onClick={async () => { await updateInquiryStatus(inquiryId, selectedStatus)}}>
                    {
                        isPending ? "Updating..." : "Update status"
                    }
                </Button>
            </div>
        </>
    )
}




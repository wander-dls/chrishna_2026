"use server"

import { prisma } from "@/lib/prisma"
import { InquiryStatus } from "@/prisma/.../generated/prisma/client"
import { revalidatePath } from "next/cache"

export async function updateInquiryStatus(inquiryId: string, status: InquiryStatus) {
    return prisma.inquiry.update({
        where: {
            id: inquiryId
        },
        data: {
            status
        }
    })

    revalidatePath("/admin")
    revalidatePath("/admin/inquiries")
    revalidatePath(`/admin/inquiries/${inquiryId}`)
}
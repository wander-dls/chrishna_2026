import { prisma } from "./prisma"

export async function getInquiryById(id: string) {
    return prisma.inquiry.findUnique({
        where: {
            id
        }
    })
}
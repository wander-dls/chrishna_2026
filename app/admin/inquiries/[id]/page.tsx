import { notFound } from "next/navigation"
import  { getInquiryById }  from "@/lib/inquiries"

// types
import type { InquiryDetailsPageProps } from "@/types/dashboard"

export default async function InquiryDetailsPage({ params }: InquiryDetailsPageProps) {
  const { id } = await params

  const inquiry = await getInquiryById(id)

  if(!inquiry) notFound()

  return (
    <div>
      <header>
        <h1>Inquiry Details</h1>
        <p>View inquiry information and client details</p>
      </header>

      <div>
          <h2>Contact Information</h2>

          <p>{inquiry.name}</p>
          <p>{inquiry.email}</p>
          <p>{inquiry.phone ?? "No phone provided"}</p>
      </div>

      <div>
        <h2>Inquiry Information</h2>

        <p>{inquiry.service ?? "No service specified"}</p>
        <p>{inquiry.subject ?? "No subject proivided"}</p>
        <p>{inquiry.message}</p>
        <p>{inquiry.status}</p>
      </div>
    </div>
  )
}
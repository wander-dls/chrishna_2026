export const instant = false

import { notFound } from "next/navigation"
import  { getInquiryById }  from "@/lib/inquiries"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate } from "@/lib/formatDate"
import { updateInquiryStatus } from "@/app/admin/inquiries/actions"

import Link from "next/link"
import InquiryStatusBadge from "@/app/admin/components/dashboard/InquryStatusBadge"
import InquiryStatusSelect from "../../components/dashboard/InquiryStatusSelect"

// types
import type { InquiryDetailsPageProps } from "@/types/dashboard"

export default async function InquiryDetailsPage({ params }: InquiryDetailsPageProps) {
  const { id } = await params

  const inquiry = await getInquiryById(id)

  if(!inquiry) notFound()

  return (
    <div className="space-y-4 p-4 mx-auto max-w-7xl">

      {/* Inquiry Header */}
      <header className="space-y-1 mx-auto max-w-300">
        <Link href="/admin">← Back to inquiries</Link>
        <h1>Inquiry Details</h1>
        <p>View inquiry information and client details</p>
      </header>

      {/* Contact Information */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 p-4">
        <Card>
          <CardHeader>
              <CardTitle>Contact Information</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="font-medium">{inquiry.name}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{inquiry.email}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-medium">{inquiry.phone ?? "No phone provided"}</p>
            </div>
          </CardContent>
        </Card>

        {/* Inquiry Information */}
        <Card>
          <CardHeader>
            <CardTitle>Inquiry Information</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Service</p>
              <p className="font-medium">{inquiry.service ?? "No service specified"}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Subject</p>
              <p>{inquiry.subject ?? "No subject provided"}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Message</p>
              <p className="whitespace-pre-wrap leading-relaxed">{inquiry.message}</p>
            </div>

            <div className="gap-4 mb-2">
              <p className="text-sm text-muted-foreground">Status</p>
              <InquiryStatusBadge status={inquiry.status}/>
              <InquiryStatusSelect 
                  inquiryId={inquiry.id} 
                  currentStatus={inquiry.status} 
                  onStatusChange={async (status) => {
                   "use server"
                  await updateInquiryStatus(inquiry.id, status)}}/>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Submitted</p>
              <p className="font-medium">{formatDate(inquiry.createdAt)}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
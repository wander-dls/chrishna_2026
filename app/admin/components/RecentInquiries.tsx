import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { formatDate } from "@/lib/formatDate"

import InquiryStatusBadge from "./InquryStatusBadge"

// types
import type { RecentInquiriesProps } from "@/types/dashboard"

export default function RecentInquiries( { inquiries }: RecentInquiriesProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Inquiries</CardTitle>
                <CardDescription>Your latest photography inmquiries</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Service</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Submitted</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {
                           inquiries.map(({id, name, email, service, status, createdAt}) => (
                               <TableRow key={id} >
                                    <TableCell>{name}</TableCell>
                                    <TableCell>{email}</TableCell>
                                    <TableCell>{service ?? "-"}</TableCell>
                                    <TableCell>{ <InquiryStatusBadge status={status}/> }</TableCell>
                                    <TableCell>{ formatDate(createdAt)}</TableCell>
                               </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
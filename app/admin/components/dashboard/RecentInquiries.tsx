import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { formatDate } from "@/lib/formatDate"

import InquiryStatusBadge from "./InquryStatusBadge"
import Link from "next/link"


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
                {
                    inquiries.length > 0 ? (
                        <div>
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
                                                <TableCell>
                                                    <Link href={`/admin/inquiries/${id}`} className="font-medium hover:underline">{name}
                                                    </Link>
                                                </TableCell>
                                                <TableCell>{email}</TableCell>
                                                <TableCell>{service ?? "-"}</TableCell>
                                                <TableCell>
                                                    <InquiryStatusBadge status={status}/> 
                                                </TableCell>
                                                <TableCell>
                                                    { formatDate(createdAt)}
                                                </TableCell>
                                            </TableRow>
                                            )
                                        )
                                    }
                                </TableBody>
                            </Table>
                        </div>
                    ) : (
                        <div className="py-10 text-center">
                            <p className="text-sm font-medium text-foreground">
                                No Inquiries yet.
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                New client inquiries will appear here.
                            </p>
                        </div>
                    )
                }
            </CardContent>
        </Card>
    )
}
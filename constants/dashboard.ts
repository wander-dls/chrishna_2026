import type { RecentInquiry } from "@/types/dashboard"

export const DASHBOARD_STATS = [
    {
        title: "Total Galleries",
        value: "0"
    },
    {
        title: "Total Clients",
        value: "0"
    },
    {
        title: "Total Photos",
        value: "0"
    },
    {
        title: "Pending Inquiries",
        value: "0"
    }
]

export const RECENT_INQUIRIES: RecentInquiry[] = [
  {
    id: "1",
    name: "Jane Doe",
    email: "jane@example.com",
    service: "Wedding Photography",
    status: "New",
  },
  {
    id: "2",
    name: "John Smith",
    email: "john@example.com",
    service: "Portrait Photography",
    status: "Pending",
  },
  {
    id: "3",
    name: "Emily Johnson",
    email: "emily@example.com",
    service: "Family Photography",
    status: "Responded",
  },
  {
    id: "4",
    name: "Michael Brown",
    email: "michael@example.com",
    service: "Event Photography",
    status: "New",
  },
]
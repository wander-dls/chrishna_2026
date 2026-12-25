export const instant = false

import  StatCard from "./components/dashboard/StatCard"
import RecentInquiries from "./components/dashboard/RecentInquiries"
import AdminSectionHeading from "./components/shared/AdminSectionHeading"

import { getDashboardStats, getRecentInquiries } from "@/lib/dashboard"
import { DASHBOARD_STATS, ADMIN_DASHBOARD_HEADER_INFO } from "@/constants/admin/dashboard"

export default async function AdminDashboardPage() {

  const [stats, inquiries] = await Promise.all([
    getDashboardStats(),
    getRecentInquiries()
  ])

  const headerInfo = ADMIN_DASHBOARD_HEADER_INFO

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 p-6 md:p-8">
      {/* Dashboard heading */}
        <div>
          <AdminSectionHeading 
            eyebrow={headerInfo.eyebrow}
            title={headerInfo.title}
            description={headerInfo.description}
          />
        </div>
        <section aria-label="Dashboard statistics">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {
                DASHBOARD_STATS.map(({title, key}) => (
                  <StatCard 
                      key={title} 
                      title={title} 
                      value={String(stats[key])} 
                  />
                ))
              }
          </div>
        </section>
        {/* Recent Inquiries */}
        <section>
          <RecentInquiries inquiries={inquiries}/>
        </section>
    </div>
  )
}
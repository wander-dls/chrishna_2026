import  StatCard from "./components/StatCard"
import RecentInquiries from "./components/RecentInquiries"

import { DASHBOARD_STATS } from "@/constants/dashboard"

function AdminDashboardPage() {
  return (
    <div className="space-y-8 p-6">
        <header>
            <h1 className="text-2xl font-semibold">AdminDashboardPage</h1>
            <p className="text-muted-foreground">Welcome to your photography dashboard</p>
        </header>

        <section>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {
                DASHBOARD_STATS.map(({title, value}) => (
                  <StatCard key={title} title={title} value={value} />
                ))
              }
          </div>
        </section>

        <RecentInquiries />
    </div>
  )
}
export default AdminDashboardPage
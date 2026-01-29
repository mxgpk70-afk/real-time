import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ArrowDownLeft,
  ArrowUpRight,
  Code,
  Users,
  FileText,
  Globe,
} from "lucide-react"

import { DashboardLayout } from "@/components/dashboard-layout"
import { RealTimeUsers } from "@/components/real-time-users"
import { TrafficChart } from "@/components/traffic-chart"
import { SourceChart } from "@/components/source-chart"
import { TopPagesTable } from "@/components/top-pages-table"
import { IntegrationSnippet } from "@/components/integration-snippet"

export default function Home() {
  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <RealTimeUsers />
            <p className="text-xs text-muted-foreground">
              Live on your site right now
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bounce Rate</CardTitle>
            <ArrowDownLeft className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45.2%</div>
            <p className="text-xs text-muted-foreground">
              -5.2% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Session</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2m 15s</div>
            <p className="text-xs text-muted-foreground">
              +10.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Your Snippet</CardTitle>
            <Code className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <IntegrationSnippet />
          </CardContent>
        </Card>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Traffic Overview</CardTitle>
            <CardDescription>
              Showing user traffic for the last 30 days.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <TrafficChart />
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Traffic by Source</CardTitle>
            <CardDescription>
              Top referral sources for your website.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <SourceChart />
          </CardContent>
        </Card>
      </div>
      <div className="mt-4">
        <Card>
          <CardHeader>
            <CardTitle>Top Pages</CardTitle>
            <CardDescription>
              A list of your most popular pages.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TopPagesTable />
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

import { Suspense } from "react"
import type { Metadata } from "next"
import DashboardShell from "@/components/dashboard-shell"
import VisitorMetricsCard from "@/components/cards/visitor-metrics-card"
import ArtifactEngagementCard from "@/components/cards/artifact-engagement-card"
import ChatMetricsCard from "@/components/cards/chat-metrics-card"
import BookingOverviewCard from "@/components/cards/booking-overview-card"
import RevenueAnalyticsCard from "@/components/cards/revenue-analytics-card"
import { CardSkeleton } from "@/components/skeletons"

export const metadata: Metadata = {
  title: "Museum Analytics Dashboard",
  description: "Comprehensive analytics dashboard for museum visitor data and engagement",
}

export default function DashboardPage() {
  return (
    <DashboardShell>
      <div className="p-6 space-y-6">
        <Suspense fallback={<CardSkeleton className="h-[400px]" />}>
          <VisitorMetricsCard />
        </Suspense>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Suspense fallback={<CardSkeleton className="md:col-span-2" />}>
            <ArtifactEngagementCard className="md:col-span-2" />
          </Suspense>

          <Suspense fallback={<CardSkeleton />}>
            <ChatMetricsCard />
          </Suspense>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Suspense fallback={<CardSkeleton className="md:col-span-2" />}>
            <BookingOverviewCard className="md:col-span-2" />
          </Suspense>

          <Suspense fallback={<CardSkeleton />}>
            <RevenueAnalyticsCard />
          </Suspense>
        </div>
      </div>
    </DashboardShell>
  )
}

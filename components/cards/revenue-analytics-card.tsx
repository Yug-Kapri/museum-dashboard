"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RevenueChart } from "@/components/charts/revenue-chart"
import { useDateContext } from "@/components/dashboard-shell"
import { formatIndianRupee, formatDateForDisplay, type MuseumData } from "@/lib/data-loader"

interface RevenueAnalyticsCardProps {
  className?: string
}

export default function RevenueAnalyticsCard({ className }: RevenueAnalyticsCardProps) {
  const { selectedDate, museumData } = useDateContext()
  const [currentData, setCurrentData] = useState<MuseumData[string] | null>(null)

  // Update current data when selected date changes
  useEffect(() => {
    if (selectedDate && museumData[selectedDate]) {
      setCurrentData(museumData[selectedDate])
    }
  }, [selectedDate, museumData])

  if (!currentData) {
    return (
      <Card className={className}>
        <CardContent className="p-4">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Use only the actual revenue data from JSON
  const dailyRevenue = currentData.revenue.total
  const weeklyRevenue = dailyRevenue * 7 // Simple projection
  const monthlyRevenue = dailyRevenue * 30 // Simple projection
  const annualRevenue = dailyRevenue * 365 // Simple projection

  // Create simple chart data showing just the total for each period
  const dailyChartData = [{ name: "Today", value: dailyRevenue }]
  const weeklyChartData = [{ name: "This Week", value: weeklyRevenue }]
  const monthlyChartData = [{ name: "This Month", value: monthlyRevenue }]
  const annualChartData = [{ name: "This Year", value: annualRevenue }]

  return (
    <Card className={className}>
      <CardContent className="p-0">
        <div className="bg-white dark:bg-slate-900 rounded-t-lg p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-lg font-semibold">Revenue Analytics</h2>
            <div className="text-sm text-muted-foreground">
              Viewing data for: <span className="font-medium">{formatDateForDisplay(selectedDate)}</span>
            </div>
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900">
          <Tabs defaultValue="daily" className="space-y-4">
            <TabsList className="inline-flex h-9 items-center justify-center rounded-lg bg-gray-100 dark:bg-slate-800 p-1">
              <TabsTrigger value="daily" className="rounded-md px-3 py-1 text-sm font-medium">
                Daily
              </TabsTrigger>
              <TabsTrigger value="weekly" className="rounded-md px-3 py-1 text-sm font-medium">
                Weekly
              </TabsTrigger>
              <TabsTrigger value="monthly" className="rounded-md px-3 py-1 text-sm font-medium">
                Monthly
              </TabsTrigger>
              <TabsTrigger value="annual" className="rounded-md px-3 py-1 text-sm font-medium">
                Annual
              </TabsTrigger>
            </TabsList>

            {/* DAILY */}
            <TabsContent value="daily" className="min-h-[475px] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{formatIndianRupee(dailyRevenue)}</p>
                  <p className="text-sm text-muted-foreground">Daily revenue</p>
                </div>
              </div>
              <div className="h-[200px]">
                <RevenueChart data={dailyChartData} />
              </div>

              <div className="bg-gradient-to-br from-teal-50 to-blue-50 dark:from-teal-900/30 dark:to-blue-900/30 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-4">Revenue Breakdown</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Tickets</span>
                    <span className="text-sm font-bold">
                      {formatIndianRupee(currentData.revenue.breakdown.tickets)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div
                      className="bg-teal-500 h-2.5 rounded-full"
                      style={{
                        width: `${(currentData.revenue.breakdown.tickets / dailyRevenue) * 100}%`,
                      }}
                    ></div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Other</span>
                    <span className="text-sm font-bold">{formatIndianRupee(currentData.revenue.breakdown.other)}</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div
                      className="bg-purple-500 h-2.5 rounded-full"
                      style={{
                        width: `${(currentData.revenue.breakdown.other / dailyRevenue) * 100}%`,
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* WEEKLY */}
            <TabsContent value="weekly" className="min-h-[475px] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{formatIndianRupee(weeklyRevenue)}</p>
                  <p className="text-sm text-muted-foreground">Weekly projection (7x daily)</p>
                </div>
              </div>
              <div className="h-[200px]">
                <RevenueChart data={weeklyChartData} />
              </div>

              <div className="bg-gradient-to-br from-teal-50 to-blue-50 dark:from-teal-900/30 dark:to-blue-900/30 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-4">Revenue Breakdown</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Tickets</span>
                    <span className="text-sm font-bold">
                      {formatIndianRupee(currentData.revenue.breakdown.tickets * 7)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div
                      className="bg-teal-500 h-2.5 rounded-full"
                      style={{
                        width: `${(currentData.revenue.breakdown.tickets / dailyRevenue) * 100}%`,
                      }}
                    ></div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Other</span>
                    <span className="text-sm font-bold">
                      {formatIndianRupee(currentData.revenue.breakdown.other * 7)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div
                      className="bg-purple-500 h-2.5 rounded-full"
                      style={{
                        width: `${(currentData.revenue.breakdown.other / dailyRevenue) * 100}%`,
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* MONTHLY */}
            <TabsContent value="monthly" className="min-h-[475px] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{formatIndianRupee(monthlyRevenue)}</p>
                  <p className="text-sm text-muted-foreground">Monthly projection (30x daily)</p>
                </div>
              </div>
              <div className="h-[200px]">
                <RevenueChart data={monthlyChartData} />
              </div>

              <div className="bg-gradient-to-br from-teal-50 to-blue-50 dark:from-teal-900/30 dark:to-blue-900/30 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-4">Revenue Breakdown</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Tickets</span>
                    <span className="text-sm font-bold">
                      {formatIndianRupee(currentData.revenue.breakdown.tickets * 30)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div
                      className="bg-teal-500 h-2.5 rounded-full"
                      style={{
                        width: `${(currentData.revenue.breakdown.tickets / dailyRevenue) * 100}%`,
                      }}
                    ></div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Other</span>
                    <span className="text-sm font-bold">
                      {formatIndianRupee(currentData.revenue.breakdown.other * 30)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div
                      className="bg-purple-500 h-2.5 rounded-full"
                      style={{
                        width: `${(currentData.revenue.breakdown.other / dailyRevenue) * 100}%`,
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* ANNUAL */}
            <TabsContent value="annual" className="min-h-[475px] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{formatIndianRupee(annualRevenue)}</p>
                  <p className="text-sm text-muted-foreground">Annual projection (365x daily)</p>
                </div>
              </div>
              <div className="h-[200px]">
                <RevenueChart data={annualChartData} />
              </div>

              <div className="bg-gradient-to-br from-teal-50 to-blue-50 dark:from-teal-900/30 dark:to-blue-900/30 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-4">Revenue Breakdown</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Tickets</span>
                    <span className="text-sm font-bold">
                      {formatIndianRupee(currentData.revenue.breakdown.tickets * 365)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div
                      className="bg-teal-500 h-2.5 rounded-full"
                      style={{
                        width: `${(currentData.revenue.breakdown.tickets / dailyRevenue) * 100}%`,
                      }}
                    ></div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Other</span>
                    <span className="text-sm font-bold">
                      {formatIndianRupee(currentData.revenue.breakdown.other * 365)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div
                      className="bg-purple-500 h-2.5 rounded-full"
                      style={{
                        width: `${(currentData.revenue.breakdown.other / dailyRevenue) * 100}%`,
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </CardContent>
    </Card>
  )
}

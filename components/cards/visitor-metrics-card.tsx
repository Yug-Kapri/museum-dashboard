"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { VisitorChart } from "@/components/charts/visitor-chart"
import { SessionDurationChart } from "@/components/charts/session-duration-chart"
import { DailyArtifactEngagementChart } from "../charts/daily-artifact-engagement-chart"
import { BounceRateChart } from "@/components/charts/bounce-rate-chart"
import { NewVsReturningChart } from "../charts/new-vs-returning-chart"
import { VisitorLocationChart } from "../charts/visitor-location-chart"
import { IndianStatesChart } from "../charts/indian-states-chart"
import { GenderDistributionChart } from "../charts/gender-distribution-chart"
import { AgeGroupChart } from "../charts/age-group-chart"
import { useDateContext } from "@/components/dashboard-shell"
import { formatDateForDisplay, type MuseumData } from "@/lib/data-loader"

interface VisitorMetricsCardProps {
  className?: string
}

export default function VisitorMetricsCard({ className }: VisitorMetricsCardProps) {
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

  // Use only actual data from JSON - no calculations
  const dailyActiveUsers = currentData.visitors.daily.activeUsers.reduce((sum, item) => sum + item.value, 0)

  return (
    <Card className={className}>
      <CardContent className="p-0">
        <div className="bg-white dark:bg-slate-900 rounded-t-lg p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-lg font-semibold">Visitor Metrics</h2>
            <div className="text-sm text-muted-foreground">
              Viewing data for: <span className="font-medium">{formatDateForDisplay(selectedDate)}</span>
            </div>
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900">
          <Tabs defaultValue="daily" className="space-y-4">
            <div className="flex justify-between items-center">
              <TabsList className="inline-flex h-9 items-center justify-center rounded-lg bg-gray-100 dark:bg-slate-800 p-1">
                <TabsTrigger value="daily" className="rounded-md px-3 py-1 text-sm font-medium">
                  Daily
                </TabsTrigger>
                <TabsTrigger value="demographics" className="rounded-md px-3 py-1 text-sm font-medium">
                  Demographics
                </TabsTrigger>
                <TabsTrigger value="locations" className="rounded-md px-3 py-1 text-sm font-medium">
                  Locations
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="daily" className="space-y-4">
              {/* First Row - Main Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-lg font-semibold mb-2">Active Users</div>
                    <div className="text-2xl font-bold">
                      {dailyActiveUsers.toLocaleString()} <span className="text-sm text-muted-foreground">users</span>
                    </div>
                    <div className="h-[120px] mt-4">
                      <VisitorChart data={currentData.visitors.daily.activeUsers} />
                    </div>
                  </CardContent>
                </Card>

                <Card className="col-span-1 md:col-span-2">
                  <CardContent className="p-4">
                    <div className="text-lg font-semibold mb-2">New vs Returning</div>
                    <div className="h-[160px]">
                      <NewVsReturningChart data={currentData.visitors.daily.userTypes} />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="text-lg font-semibold mb-2">Session Duration</div>
                    <div className="h-[160px]">
                      <SessionDurationChart data={currentData.visitors.daily.sessionDuration} />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Second Row - Bounce Rate and Engagement */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-lg font-semibold mb-2">Bounce Rate</div>
                    <div className="h-[200px]">
                      <BounceRateChart data={currentData.visitors.daily.bounceRate} />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="text-lg font-semibold mb-2">Daily Artifact Engagement</div>
                    <div className="h-[200px]">
                      <DailyArtifactEngagementChart data={currentData.artifacts.engagement} />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="demographics" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-lg font-semibold mb-2">Gender Distribution</div>
                    <div className="h-[250px]">
                      <GenderDistributionChart data={currentData.visitors.daily.gender} />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="text-lg font-semibold mb-2">Age Groups</div>
                    <div className="h-[250px]">
                      <AgeGroupChart data={currentData.visitors.daily.ageGroups} />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="locations" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-lg font-semibold mb-2">Visitor Countries</div>
                    <div className="h-[250px]">
                      <VisitorLocationChart data={currentData.locations.countries} />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="text-lg font-semibold mb-2">Indian States</div>
                    <div className="h-[250px]">
                      <IndianStatesChart data={currentData.locations.indianStates} />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </CardContent>
    </Card>
  )
}

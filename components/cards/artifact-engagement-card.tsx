"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MostViewedArtifactsChart } from "@/components/charts/most-viewed-artifacts-chart"
import { CategoryEngagementChart } from "@/components/charts/category-engagement-chart"
import { DwellTimeChart } from "@/components/charts/dwell-time-chart"
import { SearchedArtifactsChart } from "@/components/charts/searched-artifacts-chart"
import { useDateContext } from "@/components/dashboard-shell"
import { formatDateForDisplay, type MuseumData } from "@/lib/data-loader"

interface ArtifactEngagementCardProps {
  className?: string
}

export default function ArtifactEngagementCard({ className }: ArtifactEngagementCardProps) {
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

  return (
    <Card className={className}>
      <CardContent className="p-0">
        <div className="bg-white dark:bg-slate-900 rounded-t-lg p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-lg font-semibold">Artifact Engagement</h2>
            <div className="text-sm text-muted-foreground">
              Viewing data for: <span className="font-medium">{formatDateForDisplay(selectedDate)}</span>
            </div>
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900">
          <Tabs defaultValue="viewed" className="space-y-4">
            <div className="overflow-x-auto pb-1">
              <TabsList className="inline-flex h-9 items-center justify-center rounded-lg bg-gray-100 dark:bg-slate-800 p-1">
                <TabsTrigger value="viewed" className="rounded-md px-3 py-1 text-sm font-medium">
                  Most Viewed
                </TabsTrigger>
                <TabsTrigger value="categories" className="rounded-md px-3 py-1 text-sm font-medium">
                  Categories
                </TabsTrigger>
                <TabsTrigger value="dwell" className="rounded-md px-3 py-1 text-sm font-medium">
                  Dwell Time
                </TabsTrigger>
                <TabsTrigger value="searched" className="rounded-md px-3 py-1 text-sm font-medium">
                  Searched
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="viewed" className="space-y-4">
              <div className="h-[328px]">
                <MostViewedArtifactsChart data={currentData.artifacts.mostViewed} />
              </div>
            </TabsContent>

            <TabsContent value="categories" className="space-y-4">
              <div className="h-[328px]">
                <CategoryEngagementChart data={currentData.artifacts.categories} />
              </div>
            </TabsContent>

            <TabsContent value="dwell" className="space-y-4">
              <div className="h-[328px]">
                <DwellTimeChart data={currentData.artifacts.dwellTime} />
              </div>
            </TabsContent>

            <TabsContent value="searched" className="space-y-4">
              <div className="h-[328px]">
                <SearchedArtifactsChart data={currentData.artifacts.searched} />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </CardContent>
    </Card>
  )
}

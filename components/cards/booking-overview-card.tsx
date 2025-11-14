"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookingStatsChart } from "@/components/charts/booking-stats-chart"
import { BookingCalendar } from "@/components/booking-calendar"
import { BookingStats } from "@/components/booking-stats"
import { useDateContext } from "@/components/dashboard-shell"
import { loadCalendarData, transformCalendarData, formatDateForDisplay, type MuseumData } from "@/lib/data-loader"

interface BookingOverviewCardProps {
  className?: string
}

export default function BookingOverviewCard({ className }: BookingOverviewCardProps) {
  const { selectedDate, museumData } = useDateContext()
  const [currentData, setCurrentData] = useState<MuseumData[string] | null>(null)
  const [calendarData, setCalendarData] = useState<Array<{ date: string; count: number }>>([])

  // Update current data when selected date changes
  useEffect(() => {
    if (selectedDate && museumData[selectedDate]) {
      setCurrentData(museumData[selectedDate])
    }
  }, [selectedDate, museumData])

  // Load calendar data
  useEffect(() => {
    const loadCalendar = async () => {
      try {
        const calendar = await loadCalendarData()
        setCalendarData(transformCalendarData(calendar))
      } catch (error) {
        console.error("Error loading calendar data:", error)
      }
    }
    loadCalendar()
  }, [])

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
            <h2 className="text-lg font-semibold">Booking Overview</h2>
            <div className="text-sm text-muted-foreground">
              Viewing data for: <span className="font-medium">{formatDateForDisplay(selectedDate)}</span>
            </div>
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900">
          <Tabs defaultValue="stats" className="space-y-4">
            <TabsList className="inline-flex h-9 items-center justify-center rounded-lg bg-gray-100 dark:bg-slate-800 p-1">
              <TabsTrigger value="stats" className="rounded-md px-3 py-1 text-sm font-medium">
                Statistics
              </TabsTrigger>
              <TabsTrigger value="calendar" className="rounded-md px-3 py-1 text-sm font-medium">
                Calendar
              </TabsTrigger>
            </TabsList>

            <TabsContent value="stats" className="space-y-4">
              <BookingStats data={currentData.bookings.stats} />
              <div className="h-[397px]">
                <BookingStatsChart data={currentData.bookings.chartData} />
              </div>
            </TabsContent>

            <TabsContent value="calendar" className="space-y-4">
              <div className="h-[503px]">
                <BookingCalendar bookings={calendarData} />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </CardContent>
    </Card>
  )
}

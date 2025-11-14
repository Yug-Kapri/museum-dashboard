"use client"

import { Card, CardContent } from "@/components/ui/card"
import { ArrowUp, ArrowDown, Clock, Calendar, XCircle, CheckCircle } from "lucide-react"

interface BookingStatsProps {
  data: {
    totalBookings: number
    peakHour: string
    cancellations: number
    completionRate: number
  }
}

export function BookingStats({ data }: BookingStatsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="flex items-center">
            <div className="p-4 bg-teal-50 dark:bg-teal-900/30 h-full flex items-center justify-center">
              <Calendar className="h-8 w-8 text-teal-600 dark:text-teal-400" />
            </div>
            <div className="p-4 flex-1">
              <p className="text-sm font-medium text-muted-foreground">Total Bookings</p>
              <div className="flex items-end gap-1 mt-1">
                <p className="text-2xl font-bold">{data.totalBookings}</p>
                <div className="flex items-center text-xs text-green-600 dark:text-green-400 mb-1">
                  <ArrowUp className="h-3 w-3 mr-0.5" />
                  <span>12%</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="flex items-center">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/30 h-full flex items-center justify-center">
              <Clock className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="p-4 flex-1">
              <p className="text-sm font-medium text-muted-foreground">Peak Hours</p>
              <div className="flex items-end gap-1 mt-1">
                <p className="text-2xl font-bold">{data.peakHour}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="flex items-center">
            <div className="p-4 bg-red-50 dark:bg-red-900/30 h-full flex items-center justify-center">
              <XCircle className="h-8 w-8 text-red-600 dark:text-red-400" />
            </div>
            <div className="p-4 flex-1">
              <p className="text-sm font-medium text-muted-foreground">Cancellations</p>
              <div className="flex items-end gap-1 mt-1">
                <p className="text-2xl font-bold">{data.cancellations}</p>
                <div className="flex items-center text-xs text-red-600 dark:text-red-400 mb-1">
                  <ArrowDown className="h-3 w-3 mr-0.5" />
                  <span>3%</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="flex items-center">
            <div className="p-4 bg-green-50 dark:bg-green-900/30 h-full flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <div className="p-4 flex-1">
              <p className="text-sm font-medium text-muted-foreground">Completion Rate</p>
              <div className="flex items-end gap-1 mt-1">
                <p className="text-2xl font-bold">{data.completionRate}%</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

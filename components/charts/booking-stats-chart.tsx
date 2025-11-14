"use client"

import {
  Line, LineChart, ResponsiveContainer,
  Tooltip, XAxis, YAxis, CartesianGrid, Legend
} from "recharts"
import { Card } from "@/components/ui/card"

interface BookingStatsChartProps {
  data: Array<{
    name: string
    bookings: number
    cancellations: number
  }>
}

export function BookingStatsChart({ data }: BookingStatsChartProps) {
  if (!data || data.length === 0) {
    return <div className="text-center text-sm text-muted-foreground">No data available</div>
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
        <XAxis dataKey="name" tickLine={false} axisLine={false} />
        <YAxis tickLine={false} axisLine={false} />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              const booking = payload.find(p => p.dataKey === "bookings");
              const cancel = payload.find(p => p.dataKey === "cancellations");

              return (
                <Card className="p-2 border shadow-sm">
                  <div className="grid gap-2">
                    <span className="text-xs text-muted-foreground">
                      {payload[0].payload.name}
                    </span>
                    <div className="flex flex-col">
                      {booking && (
                        <span className="text-xs font-medium" style={{ color: "#10b981" }}>
                          Bookings: {booking.value}
                        </span>
                      )}
                      {cancel && (
                        <span className="text-xs font-medium" style={{ color: "#ef4444" }}>
                          Cancellations: {cancel.value}
                        </span>
                      )}
                    </div>
                  </div>
                </Card>
              )
            }
            return null
          }}
        />
        <Legend />
        <Line type="monotone" dataKey="bookings" stroke="#10b981" strokeWidth={2} activeDot={{ r: 6 }} dot={false} />
        <Line type="monotone" dataKey="cancellations" stroke="#ef4444" strokeWidth={2} activeDot={{ r: 6 }} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  )
}

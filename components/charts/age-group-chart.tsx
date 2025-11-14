"use client"

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card } from "@/components/ui/card"

interface AgeGroupChartProps {
  data: Array<{ name: string; value: number }>
}

export function AgeGroupChart({ data }: AgeGroupChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{
          top: 5,
          right: 10,
          left: 0,
          bottom: 5,
        }}
      >
        <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 10 }} />
        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 10 }} />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <Card className="p-2 border shadow-sm">
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground">Age {payload[0].payload.name}</span>
                    <span className="font-bold text-sm">{payload[0].value} visitors</span>
                  </div>
                </Card>
              )
            }
            return null
          }}
        />
        <Bar dataKey="value" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

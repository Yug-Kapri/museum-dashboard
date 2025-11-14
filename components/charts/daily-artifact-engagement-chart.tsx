"use client"

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card } from "@/components/ui/card"

interface DailyArtifactEngagementChartProps {
  data: Array<{ name: string; value: number }>
}

export function DailyArtifactEngagementChart({ data }: DailyArtifactEngagementChartProps) {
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
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 10 }}
          tickFormatter={(value: number) => `${(value / 1000).toFixed(1)}K`}
        />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <Card className="p-2 border shadow-sm">
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground">{payload[0].payload.name}</span>
                    <span className="font-bold text-sm">{((payload[0].value as number) / 1000).toFixed(1)}K views</span>
                  </div>
                </Card>
              )
            }
            return null
          }}
        />
        <Bar dataKey="value" fill="#FF9933" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

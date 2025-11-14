"use client"

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card } from "@/components/ui/card"

interface IndianStatesChartProps {
  data: Array<{ name: string; visitors: number }>
}

export function IndianStatesChart({ data }: IndianStatesChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        layout="vertical"
        margin={{
          top: 5,
          right: 30,
          left: 80,
          bottom: 5,
        }}
      >
        <XAxis type="number" tickLine={false} axisLine={false} />
        <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} width={75} tick={{ fontSize: 10 }} />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <Card className="p-2 border shadow-sm">
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground">{payload[0].payload.name}</span>
                    <span className="font-bold text-sm">{payload[0].value} visitors</span>
                  </div>
                </Card>
              )
            }
            return null
          }}
        />
        <Bar dataKey="visitors" fill="#FF6B35" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

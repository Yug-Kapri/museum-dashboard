"use client"

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card } from "@/components/ui/card"

interface ConversationsChartProps {
  data: Array<{ name: string; value: number }>
}

export function ConversationsChart({ data }: ConversationsChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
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
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col">
                      <span className="text-xs text-muted-foreground">{payload[0].payload.name}</span>
                      <span className="font-bold text-sm">{payload[0].value} conversations</span>
                    </div>
                  </div>
                </Card>
              )
            }
            return null
          }}
        />
        <Area type="monotone" dataKey="value" stroke="#0ea5e9" fill="rgba(14, 165, 233, 0.2)" />
      </AreaChart>
    </ResponsiveContainer>
  )
}

"use client"

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"
import { Card } from "@/components/ui/card"

interface GenderDistributionChartProps {
  data: Array<{ name: string; value: number }>
}

export function GenderDistributionChart({ data }: GenderDistributionChartProps) {
  // Calculate percentages and add colors
  const total = data.reduce((sum, item) => sum + item.value, 0)
  const chartData = data.map((item, index) => ({
    ...item,
    percentage: Math.round((item.value / total) * 100),
    color: index === 0 ? "#3B82F6" : index === 1 ? "#EC4899" : "#10B981",
  }))

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          innerRadius={40}
          outerRadius={70}
          paddingAngle={2}
          dataKey="percentage"
          label={({ name, percentage }) => `${name} ${percentage}%`}
          labelLine={false}
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <Card className="p-2 border shadow-sm">
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground">{payload[0].payload.name}</span>
                    <span className="font-bold text-sm">
                      {payload[0].payload.value} visitors ({payload[0].value}%)
                    </span>
                  </div>
                </Card>
              )
            }
            return null
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}

"use client"

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { Card } from "@/components/ui/card"

interface VisitorLocationChartProps {
  data: Array<{ name: string; value: number; color: string }>
}

export function VisitorLocationChart({ data }: VisitorLocationChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={70}
          fill="#8884d8"
          dataKey="value"
          label={({ name, value }) => `${name}: ${value}%`}
          labelLine={false}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              const dataEntry = payload[0].payload;
              return (
                <Card className="p-2 border shadow-sm">
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground">{dataEntry?.name ?? 'N/A'}</span>
                    <span className="font-bold text-sm">{dataEntry?.value ?? 0}% visitors</span>
                  </div>
                </Card>
              )
            }
            return null
          }}
        />
        {/* Corrected Legend formatter */}
        <Legend
          verticalAlign="bottom"
          height={36}
          formatter={(value, entry) => `${value}: ${entry.payload?.value ?? 0}%`}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
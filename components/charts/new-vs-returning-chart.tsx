"use client"

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts"
import { Card } from "@/components/ui/card"

interface NewVsReturningChartProps {
  data: Array<{ name: string; value: number; color: string }>
}

export function NewVsReturningChart({ data }: NewVsReturningChartProps) {
  // Transform data for the chart
  const chartData = [
    {
      category: "Visitors",
      new: data.find((d) => d.name === "New")?.value || 0,
      returning: data.find((d) => d.name === "Returning")?.value || 0,
    },
  ]

  const total = chartData[0].new + chartData[0].returning
  const newPercentage = Math.round((chartData[0].new / total) * 100)
  const returningPercentage = 100 - newPercentage

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center">
          <span className="text-lg font-semibold mr-2">New</span>
          <span className="text-xs text-blue-500">{newPercentage}%</span>
        </div>
        <div className="flex items-center">
          <span className="text-lg font-semibold mr-2">Returning</span>
          <span className="text-xs text-green-500">{returningPercentage}%</span>
        </div>
      </div>
      <div className="w-full h-[160px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <Card className="p-2 border shadow-sm">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-blue-500 rounded"></div>
                          <span className="text-sm">New: {payload[0]?.value}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-500 rounded"></div>
                          <span className="text-sm">Returning: {payload[1]?.value}</span>
                        </div>
                      </div>
                    </Card>
                  )
                }
                return null
              }}
            />
            <Legend />
            <Bar dataKey="new" fill="#3B82F6" name="New Visitors" />
            <Bar dataKey="returning" fill="#10B981" name="Returning Visitors" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

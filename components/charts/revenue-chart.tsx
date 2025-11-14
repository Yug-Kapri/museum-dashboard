"use client"

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts"
import { Card } from "@/components/ui/card"
import { formatIndianRupee } from "@/lib/data-loader"

interface RevenueChartProps {
  data: Array<{ name: string; value: number }>
}

export function RevenueChart({ data }: RevenueChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={data}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 20,
        }}
      >
        <defs>
          <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
        <XAxis
          dataKey="name"
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 12 }}
          angle={-45}
          textAnchor="end"
          height={60}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 12 }}
          tickFormatter={(value) => {
            if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`
            if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`
            return `₹${(value / 1000).toFixed(0)}K`
          }}
        />
        <Tooltip
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              const value = payload[0]?.value
              return (
                <Card className="p-3 border shadow-lg dark:bg-slate-800 dark:border-slate-700">
                  <div className="space-y-1">
                    <div className="font-medium text-sm">{label}</div>
                    <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                      {typeof value === "number" ? formatIndianRupee(value) : "N/A"}
                    </div>
                  </div>
                </Card>
              )
            }
            return null
          }}
        />
        <Area
          type="monotone"
          dataKey="value"
          stroke="#10b981"
          strokeWidth={2}
          fillOpacity={1}
          fill="url(#colorGradient)"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}

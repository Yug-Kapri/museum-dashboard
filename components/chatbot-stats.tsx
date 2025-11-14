"use client"

import { Card, CardContent } from "@/components/ui/card"
import { MessageSquare, BarChart2, ThumbsUp, TrendingUp } from "lucide-react"
import { generateChatbotStats } from "@/lib/data-generators"

export function ChatbotStats() {
  const stats = generateChatbotStats()

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="overflow-hidden border border-gray-200 dark:border-slate-700 transition-all duration-200 hover:shadow-md">
        <CardContent className="p-0">
          <div className="flex items-center">
            <div className="p-4 bg-indigo-50 dark:bg-indigo-900/30 h-full flex items-center justify-center">
              <MessageSquare className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div className="p-4 flex-1">
              <p className="text-sm font-medium text-muted-foreground">Total Conversations</p>
              <p className="text-2xl font-bold mt-1">{stats.totalConversations}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden border border-gray-200 dark:border-slate-700 transition-all duration-200 hover:shadow-md">
        <CardContent className="p-0">
          <div className="flex items-center">
            <div className="p-4 bg-cyan-50 dark:bg-cyan-900/30 h-full flex items-center justify-center">
              <BarChart2 className="h-8 w-8 text-cyan-600 dark:text-cyan-400" />
            </div>
            <div className="p-4 flex-1">
              <p className="text-sm font-medium text-muted-foreground">Avg. Conversation Length</p>
              <p className="text-2xl font-bold mt-1">{stats.avgLength} msgs</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden border border-gray-200 dark:border-slate-700 transition-all duration-200 hover:shadow-md">
        <CardContent className="p-0">
          <div className="flex items-center">
            <div className="p-4 bg-amber-50 dark:bg-amber-900/30 h-full flex items-center justify-center">
              <ThumbsUp className="h-8 w-8 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="p-4 flex-1">
              <p className="text-sm font-medium text-muted-foreground">Satisfaction Rating</p>
              <p className="text-2xl font-bold mt-1">{stats.satisfactionRating}/5</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden border border-gray-200 dark:border-slate-700 transition-all duration-200 hover:shadow-md">
        <CardContent className="p-0">
          <div className="flex items-center">
            <div className="p-4 bg-emerald-50 dark:bg-emerald-900/30 h-full flex items-center justify-center">
              <TrendingUp className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div className="p-4 flex-1">
              <p className="text-sm font-medium text-muted-foreground">Booking Conversion</p>
              <p className="text-2xl font-bold mt-1">{stats.bookingConversion}%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

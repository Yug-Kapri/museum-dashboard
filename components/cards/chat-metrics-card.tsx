"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ConversationsChart } from "@/components/charts/conversations-chart"
import { ConversationLengthChart } from "@/components/charts/conversation-length-chart"
import { SatisfactionChart } from "@/components/charts/satisfaction-chart"
import { FrequentTopicsChart } from "@/components/charts/frequent-topics-chart"
import { useDateContext } from "@/components/dashboard-shell"
import { formatDateForDisplay, type MuseumData } from "@/lib/data-loader"

interface ChatMetricsCardProps {
  className?: string
}

export default function ChatMetricsCard({ className }: ChatMetricsCardProps) {
  const { selectedDate, museumData } = useDateContext()
  const [currentData, setCurrentData] = useState<MuseumData[string] | null>(null)

  // Update current data when selected date changes
  useEffect(() => {
    if (selectedDate && museumData[selectedDate]) {
      setCurrentData(museumData[selectedDate])
    }
  }, [selectedDate, museumData])

  if (!currentData) {
    return (
      <Card className={className}>
        <CardContent className="p-4">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={className}>
      <CardContent className="p-0">
        <div className="bg-white dark:bg-slate-900 rounded-t-lg p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-lg font-semibold">Chat Interaction Metrics</h2>
            <div className="text-sm text-muted-foreground">
              Viewing data for: <span className="font-medium">{formatDateForDisplay(selectedDate)}</span>
            </div>
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900">
          <Tabs defaultValue="conversations" className="space-y-4">
            <div className="overflow-x-auto pb-1">
              <TabsList className="inline-flex h-9 items-center justify-center rounded-lg bg-gray-100 dark:bg-slate-800 p-1 w-full">
                <TabsTrigger value="conversations" className="rounded-md px-3 py-1 text-sm font-medium">
                  Conversations
                </TabsTrigger>
                <TabsTrigger value="length" className="rounded-md px-3 py-1 text-sm font-medium">
                  Length
                </TabsTrigger>
                <TabsTrigger value="satisfaction" className="rounded-md px-3 py-1 text-sm font-medium">
                  Satisfaction
                </TabsTrigger>
                <TabsTrigger value="topics" className="rounded-md px-3 py-1 text-sm font-medium">
                  Topics
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="conversations" className="space-y-4">
              <div className="h-[300px]">
                <ConversationsChart data={currentData.chat.conversations} />
              </div>
            </TabsContent>

            <TabsContent value="length" className="space-y-4">
              <div className="h-[300px]">
                <ConversationLengthChart data={currentData.chat.length} />
              </div>
            </TabsContent>

            <TabsContent value="satisfaction" className="space-y-4">
              <div className="h-[300px]">
                <SatisfactionChart data={currentData.chat.satisfaction} />
              </div>
            </TabsContent>

            <TabsContent value="topics" className="space-y-4">
              <div className="h-[300px]">
                <FrequentTopicsChart data={currentData.chat.topics} />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </CardContent>
    </Card>
  )
}

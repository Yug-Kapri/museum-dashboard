import type { Metadata } from "next"
import DashboardShell from "@/components/dashboard-shell"
import { ChatbotLogsTable } from "@/components/chatbot-logs-table"
import { ChatbotSearch } from "@/components/chatbot-search"
import { ChatbotStats } from "@/components/chatbot-stats"

export const metadata: Metadata = {
  title: "Chatbot Logs - Museum Dashboard",
  description: "View and analyze chatbot conversations",
}

export default function ChatbotPage() {
  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Chatbot Logs</h1>
          <ChatbotSearch />
        </div>
        <ChatbotStats />
        <ChatbotLogsTable />
      </div>
    </DashboardShell>
  )
}

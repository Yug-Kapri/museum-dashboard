import type { Metadata } from "next"
import DashboardShell from "@/components/dashboard-shell"
import { TicketManagementTable } from "@/components/ticket-management-table"
import { TicketSearch } from "@/components/ticket-search"

export const metadata: Metadata = {
  title: "Ticket Management - Museum Dashboard",
  description: "Manage museum tickets, reschedules and refunds",
}

export default function TicketsPage() {
  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Ticket Management</h1>
          <TicketSearch />
        </div>
        <TicketManagementTable />
      </div>
    </DashboardShell>
  )
}

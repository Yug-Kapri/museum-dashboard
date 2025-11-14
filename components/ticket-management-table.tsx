"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { MoreHorizontal } from "lucide-react"
import { formatIndianRupee } from "@/lib/data-generators"

// Fixed ticket data to prevent hydration errors
const FIXED_TICKETS = [
  {
    id: "TKT1000",
    visitorName: "John Smith",
    date: "2025-01-20",
    time: "10:00",
    status: "Confirmed",
    amount: 1500,
  },
  {
    id: "TKT1001",
    visitorName: "Emily Johnson",
    date: "2025-01-20",
    time: "11:30",
    status: "Pending",
    amount: 2400,
  },
  {
    id: "TKT1002",
    visitorName: "Michael Brown",
    date: "2025-01-21",
    time: "14:00",
    status: "Confirmed",
    amount: 1800,
  },
  {
    id: "TKT1003",
    visitorName: "Sarah Davis",
    date: "2025-01-21",
    time: "09:30",
    status: "Cancelled",
    amount: 1200,
  },
  {
    id: "TKT1004",
    visitorName: "David Wilson",
    date: "2025-01-22",
    time: "13:15",
    status: "Completed",
    amount: 3000,
  },
  {
    id: "TKT1005",
    visitorName: "Lisa Garcia",
    date: "2025-01-22",
    time: "15:45",
    status: "Confirmed",
    amount: 1500,
  },
  {
    id: "TKT1006",
    visitorName: "Robert Martinez",
    date: "2025-01-23",
    time: "10:30",
    status: "Pending",
    amount: 2100,
  },
  {
    id: "TKT1007",
    visitorName: "Jennifer Anderson",
    date: "2025-01-23",
    time: "12:00",
    status: "Confirmed",
    amount: 1800,
  },
  {
    id: "TKT1008",
    visitorName: "William Taylor",
    date: "2025-01-24",
    time: "16:30",
    status: "Completed",
    amount: 2700,
  },
  {
    id: "TKT1009",
    visitorName: "Amanda Thomas",
    date: "2025-01-24",
    time: "11:15",
    status: "Confirmed",
    amount: 1500,
  },
]

export function TicketManagementTable() {
  const [tickets] = useState(FIXED_TICKETS)
  const [selectedTicket, setSelectedTicket] = useState<any>(null)
  const [actionDialogOpen, setActionDialogOpen] = useState(false)
  const [actionType, setActionType] = useState<"reschedule" | "refund" | null>(null)
  const [statusFilter, setStatusFilter] = useState<string | null>(null)

  const filteredTickets = statusFilter ? tickets.filter((ticket) => ticket.status === statusFilter) : tickets

  const handleAction = (ticket: any, type: "reschedule" | "refund") => {
    setSelectedTicket(ticket)
    setActionType(type)
    setActionDialogOpen(true)
  }

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-4">
        <Button variant={statusFilter === null ? "default" : "outline"} size="sm" onClick={() => setStatusFilter(null)}>
          All
        </Button>
        <Button
          variant={statusFilter === "Confirmed" ? "default" : "outline"}
          size="sm"
          onClick={() => setStatusFilter("Confirmed")}
          className={statusFilter === "Confirmed" ? "bg-green-500 hover:bg-green-600" : ""}
        >
          Confirmed
        </Button>
        <Button
          variant={statusFilter === "Pending" ? "default" : "outline"}
          size="sm"
          onClick={() => setStatusFilter("Pending")}
          className={statusFilter === "Pending" ? "bg-amber-500 hover:bg-amber-600" : ""}
        >
          Pending
        </Button>
        <Button
          variant={statusFilter === "Cancelled" ? "default" : "outline"}
          size="sm"
          onClick={() => setStatusFilter("Cancelled")}
          className={statusFilter === "Cancelled" ? "bg-red-500 hover:bg-red-600" : ""}
        >
          Cancelled
        </Button>
        <Button
          variant={statusFilter === "Completed" ? "default" : "outline"}
          size="sm"
          onClick={() => setStatusFilter("Completed")}
          className={statusFilter === "Completed" ? "bg-blue-500 hover:bg-blue-600" : ""}
        >
          Completed
        </Button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-gray-50/50 dark:hover:bg-slate-800/50">
              <TableHead>Ticket ID</TableHead>
              <TableHead>Visitor</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead className="w-[80px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTickets.map((ticket) => (
              <TableRow key={ticket.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-800/50 transition-colors">
                <TableCell className="font-medium">{ticket.id}</TableCell>
                <TableCell>{ticket.visitorName}</TableCell>
                <TableCell>{ticket.date}</TableCell>
                <TableCell>{ticket.time}</TableCell>
                <TableCell>
                  <Badge
                    className={
                      ticket.status === "Confirmed"
                        ? "bg-green-500 hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700"
                        : ticket.status === "Pending"
                          ? "bg-amber-500 hover:bg-amber-600 dark:bg-amber-600 dark:hover:bg-amber-700"
                          : ticket.status === "Cancelled"
                            ? "bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700"
                            : "bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700"
                    }
                  >
                    {ticket.status}
                  </Badge>
                </TableCell>
                <TableCell>{formatIndianRupee(ticket.amount)}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="dark:bg-slate-900 dark:border-slate-700">
                      <DropdownMenuItem onClick={() => handleAction(ticket, "reschedule")} className="cursor-pointer">
                        Reschedule
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleAction(ticket, "refund")} className="cursor-pointer">
                        Refund
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={actionDialogOpen} onOpenChange={setActionDialogOpen}>
        <DialogContent className="dark:bg-slate-900 dark:border-slate-700">
          <DialogHeader>
            <DialogTitle>{actionType === "reschedule" ? "Reschedule Ticket" : "Process Refund"}</DialogTitle>
            <DialogDescription>
              {actionType === "reschedule"
                ? "Approve or reject this reschedule request."
                : "Approve or reject this refund request."}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="mb-2">
              <strong>Ticket ID:</strong> {selectedTicket?.id}
            </p>
            <p className="mb-2">
              <strong>Visitor:</strong> {selectedTicket?.visitorName}
            </p>
            <p className="mb-2">
              <strong>Date:</strong> {selectedTicket?.date}
            </p>
            <p className="mb-2">
              <strong>Amount:</strong> {selectedTicket?.amount ? formatIndianRupee(selectedTicket.amount) : ""}
            </p>
          </div>
          <DialogFooter className="flex space-x-2 justify-end">
            <Button variant="outline" onClick={() => setActionDialogOpen(false)}>
              Reject
            </Button>
            <Button onClick={() => setActionDialogOpen(false)}>Approve</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

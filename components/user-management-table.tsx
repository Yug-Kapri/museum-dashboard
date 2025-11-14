"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Mail, MoreHorizontal, Phone } from "lucide-react"

// Fixed user data to prevent hydration errors
const FIXED_USERS = [
  {
    id: "USR1000",
    name: "John Smith",
    email: "john.smith@gmail.com",
    phone: "(555) 123-4567",
    lastVisit: "2025-01-15",
    totalVisits: 12,
  },
  {
    id: "USR1001",
    name: "Emily Johnson",
    email: "emily.johnson@yahoo.com",
    phone: "(555) 234-5678",
    lastVisit: "2025-01-14",
    totalVisits: 8,
  },
  {
    id: "USR1002",
    name: "Michael Brown",
    email: "michael.brown@hotmail.com",
    phone: "(555) 345-6789",
    lastVisit: "2025-01-13",
    totalVisits: 15,
  },
  {
    id: "USR1003",
    name: "Sarah Davis",
    email: "sarah.davis@outlook.com",
    phone: "(555) 456-7890",
    lastVisit: "2025-01-12",
    totalVisits: 6,
  },
  {
    id: "USR1004",
    name: "David Wilson",
    email: "david.wilson@icloud.com",
    phone: "(555) 567-8901",
    lastVisit: "2025-01-11",
    totalVisits: 20,
  },
  {
    id: "USR1005",
    name: "Lisa Garcia",
    email: "lisa.garcia@gmail.com",
    phone: "(555) 678-9012",
    lastVisit: "2025-01-10",
    totalVisits: 4,
  },
  {
    id: "USR1006",
    name: "Robert Martinez",
    email: "robert.martinez@yahoo.com",
    phone: "(555) 789-0123",
    lastVisit: "2025-01-09",
    totalVisits: 18,
  },
  {
    id: "USR1007",
    name: "Jennifer Anderson",
    email: "jennifer.anderson@hotmail.com",
    phone: "(555) 890-1234",
    lastVisit: "2025-01-08",
    totalVisits: 9,
  },
  {
    id: "USR1008",
    name: "William Taylor",
    email: "william.taylor@outlook.com",
    phone: "(555) 901-2345",
    lastVisit: "2025-01-07",
    totalVisits: 13,
  },
  {
    id: "USR1009",
    name: "Amanda Thomas",
    email: "amanda.thomas@icloud.com",
    phone: "(555) 012-3456",
    lastVisit: "2025-01-06",
    totalVisits: 7,
  },
]

export function UserManagementTable() {
  const [users] = useState(FIXED_USERS)
  const [selectedUser, setSelectedUser] = useState<any>(null)
  const [contactDialogOpen, setContactDialogOpen] = useState(false)

  const handleContact = (user: any) => {
    setSelectedUser(user)
    setContactDialogOpen(true)
  }

  return (
    <>
      <div className="bg-white dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-gray-50/50 dark:hover:bg-slate-800/50">
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Last Visit</TableHead>
              <TableHead>Total Visits</TableHead>
              <TableHead className="w-[80px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-800/50 transition-colors">
                <TableCell className="font-medium">{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.phone}</TableCell>
                <TableCell>{user.lastVisit}</TableCell>
                <TableCell>{user.totalVisits}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="dark:bg-slate-900 dark:border-slate-700">
                      <DropdownMenuItem onClick={() => handleContact(user)} className="cursor-pointer">
                        Contact
                      </DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer">View Details</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={contactDialogOpen} onOpenChange={setContactDialogOpen}>
        <DialogContent className="dark:bg-slate-900 dark:border-slate-700">
          <DialogHeader>
            <DialogTitle>Contact {selectedUser?.name}</DialogTitle>
            <DialogDescription>Choose how you would like to contact this visitor.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <Button className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Send Email
            </Button>
            <Button className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              Call
            </Button>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setContactDialogOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

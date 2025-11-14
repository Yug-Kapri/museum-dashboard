import type { Metadata } from "next"
import DashboardShell from "@/components/dashboard-shell"
import { UserManagementTable } from "@/components/user-management-table"
import { UserSearch } from "@/components/user-search"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export const metadata: Metadata = {
  title: "User Management - Museum Dashboard",
  description: "Manage museum visitors and users",
}

export default function UsersPage() {
  return (
    <DashboardShell>
      <div className="p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h1 className="text-2xl font-bold">User Management</h1>
          <div className="flex flex-col md:flex-row gap-4">
            <Select defaultValue="10">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Show entries" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">Show 10 entries</SelectItem>
                <SelectItem value="50">Show 50 entries</SelectItem>
                <SelectItem value="100">Show 100 entries</SelectItem>
              </SelectContent>
            </Select>
            <UserSearch />
          </div>
        </div>
        <UserManagementTable />
      </div>
    </DashboardShell>
  )
}

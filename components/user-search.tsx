"use client"

import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export function UserSearch() {
  return (
    <div className="relative">
      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
      <Input type="search" placeholder="Search users..." className="w-full md:w-[250px] pl-8" />
    </div>
  )
}

"use client"

import type React from "react"
import { useState, useEffect, createContext, useContext } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { BarChart3, Users, Ticket, MessageSquare, Settings, Menu, Bell, Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { useTheme } from "next-themes"
import { ReportGenerator } from "./report-generator"
import { GlobalDateSelector } from "./global-date-selector"
import { loadMuseumData, getAvailableDates, formatDateForDisplay, type MuseumData } from "@/lib/data-loader"

// Create context for global date state
interface DateContextType {
  selectedDate: string
  museumData: MuseumData
  availableDates: string[]
  setSelectedDate: (date: string) => void
  refreshData: () => Promise<void>
}

const DateContext = createContext<DateContextType | null>(null)

export const useDateContext = () => {
  const context = useContext(DateContext)
  if (!context) {
    throw new Error("useDateContext must be used within DateProvider")
  }
  return context
}

interface DashboardShellProps {
  children: React.ReactNode
}

export default function DashboardShell({ children }: DashboardShellProps) {
  const pathname = usePathname()
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  // Global date state
  const [selectedDate, setSelectedDate] = useState<string>("")
  const [museumData, setMuseumData] = useState<MuseumData>({})
  const [availableDates, setAvailableDates] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Ensure theme toggle only works client-side
  useEffect(() => {
    setMounted(true)
  }, [])

  // Load initial data
  useEffect(() => {
    loadInitialData()
  }, [])

  const loadInitialData = async () => {
    setIsLoading(true)
    try {
      const data = await loadMuseumData()
      setMuseumData(data)

      const dates = getAvailableDates(data)
      setAvailableDates(dates)

      // Set the most recent date as default
      if (dates.length > 0) {
        setSelectedDate(dates[0])
      }
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const refreshData = async () => {
    await loadInitialData()
  }

  const navigation = [
    { name: "Dashboard", href: "/", icon: BarChart3 },
    { name: "Users", href: "/users", icon: Users },
    { name: "Tickets", href: "/tickets", icon: Ticket },
    { name: "Chatbot", href: "/chatbot", icon: MessageSquare },
    { name: "Settings", href: "/settings", icon: Settings },
  ]

  const toggleTheme = () => {
    if (theme === "dark") {
      setTheme("light")
    } else {
      setTheme("dark")
    }
  }

  const handleSyncUpdate = async () => {
    setIsUpdating(true)
    try {
      await refreshData()
      // Simulate update process
      await new Promise((resolve) => setTimeout(resolve, 1000))
    } catch (error) {
      console.error("Error updating data:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  const dateContextValue: DateContextType = {
    selectedDate,
    museumData,
    availableDates,
    setSelectedDate,
    refreshData,
  }

  if (isLoading) {
    return (
      <div className="flex h-screen bg-gradient-to-br from-lime-400 to-teal-500 dark:from-slate-800 dark:to-slate-900">
        <div className="flex items-center justify-center w-full">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
        </div>
      </div>
    )
  }

  return (
    <DateContext.Provider value={dateContextValue}>
      <div className="flex h-screen bg-gradient-to-br from-lime-400 to-teal-500 dark:from-slate-800 dark:to-slate-900">
        {/* Desktop sidebar */}
        <div className="hidden lg:flex lg:w-20 lg:flex-col">
          <div className="flex flex-col flex-grow bg-white dark:bg-slate-900 overflow-y-auto border-r border-gray-200 dark:border-slate-700">
            <div className="flex items-center justify-center h-16 flex-shrink-0 border-b border-gray-200 dark:border-slate-700">
              <Link href="/" className="flex items-center justify-center">
                <span className="sr-only">Museum Analytics</span>
                <div className="w-10 h-10 flex items-center justify-center bg-gray-100 dark:bg-slate-800 rounded-md">
                  <BarChart3 className="h-6 w-6 text-teal-500 dark:text-teal-400" />
                </div>
              </Link>
            </div>
            <div className="flex-grow flex flex-col">
              <nav className="flex-1 px-2 py-4 space-y-4">
                {navigation.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`flex flex-col items-center px-2 py-3 text-xs font-medium rounded-md transition-colors ${
                        isActive
                          ? "bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800"
                      }`}
                    >
                      <item.icon
                        className={`mb-1 h-6 w-6 ${isActive ? "text-teal-500 dark:text-teal-400" : "text-gray-400 dark:text-gray-500"}`}
                      />
                      {item.name}
                    </Link>
                  )
                })}
              </nav>
            </div>
          </div>
        </div>

        {/* Mobile sidebar */}
        <Sheet open={isMobileNavOpen} onOpenChange={setIsMobileNavOpen}>
          <SheetContent side="left" className="p-0 w-64 border-r border-gray-200 dark:border-slate-700">
            <SheetHeader className="sr-only">
              <SheetTitle>Navigation Menu</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col h-full bg-white dark:bg-slate-900">
              <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-slate-700">
                <Link href="/" className="flex items-center" onClick={() => setIsMobileNavOpen(false)}>
                  <span className="text-xl font-bold">Museum Analytics</span>
                </Link>
              </div>
              <nav className="flex-1 px-2 py-4 space-y-1">
                {navigation.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                        isActive
                          ? "bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800"
                      }`}
                      onClick={() => setIsMobileNavOpen(false)}
                    >
                      <item.icon
                        className={`mr-3 h-5 w-5 ${isActive ? "text-teal-500 dark:text-teal-400" : "text-gray-400 dark:text-gray-500"}`}
                      />
                      {item.name}
                    </Link>
                  )
                })}
              </nav>
            </div>
          </SheetContent>
        </Sheet>

        {/* Main content */}
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Top navigation */}
          <div className="bg-white dark:bg-slate-900 shadow-sm z-10">
            <div className="flex items-center justify-between h-16 px-4 lg:px-6">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileNavOpen(true)}
                className="lg:hidden text-gray-700 dark:text-gray-300"
              >
                <Menu className="h-6 w-6" />
              </Button>
              <div className="flex-1 flex justify-end lg:justify-between">
                <div className="hidden lg:flex lg:items-center gap-4">
                  <Button
                    variant="default"
                    className="bg-teal-500 hover:bg-teal-600 text-white flex items-center gap-2 transition-colors"
                    onClick={handleSyncUpdate}
                    disabled={isUpdating}
                  >
                    {isUpdating ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                      </svg>
                    )}
                    <span className="hidden sm:inline">{isUpdating ? "Updating..." : "Sync Update"}</span>
                  </Button>
                  <ReportGenerator selectedDate={selectedDate} museumData={museumData} />
                </div>
                <div className="flex items-center space-x-2 sm:space-x-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleTheme}
                    className="text-gray-700 dark:text-gray-300 transition-colors"
                  >
                    {mounted && (theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />)}
                    <span className="sr-only">Toggle theme</span>
                  </Button>

                  <div className="relative">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="relative text-gray-700 dark:text-gray-300 transition-colors"
                    >
                      <Bell className="h-5 w-5" />
                      <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-green-500 text-white text-xs">
                        3
                      </Badge>
                    </Button>
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src="/placeholder.svg" alt="User" />
                          <AvatarFallback>LI</AvatarFallback>
                        </Avatar>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56 dark:bg-slate-900 dark:border-slate-700">
                      <DropdownMenuLabel>Lorem Ipsum</DropdownMenuLabel>
                      <DropdownMenuSeparator className="dark:bg-slate-700" />
                      <DropdownMenuItem className="cursor-pointer">Profile</DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer">Settings</DropdownMenuItem>
                      <DropdownMenuSeparator className="dark:bg-slate-700" />
                      <DropdownMenuItem className="cursor-pointer">Log out</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>

            {/* Global Date Selector Bar - Only show on dashboard */}
            {pathname === "/" && (
              <div className="border-t border-gray-200 dark:border-slate-700 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-slate-800/50 dark:to-slate-700/50 px-4 lg:px-6 py-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <GlobalDateSelector
                      selectedDate={selectedDate}
                      availableDates={availableDates}
                      onDateChange={setSelectedDate}
                    />
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span className="hidden sm:inline">Viewing data for: </span>
                    <span className="font-medium text-teal-600 dark:text-teal-400">
                      {formatDateForDisplay(selectedDate)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Main content area */}
          <main className="flex-1 overflow-y-auto bg-white dark:bg-slate-900">{children}</main>
        </div>
      </div>
    </DateContext.Provider>
  )
}

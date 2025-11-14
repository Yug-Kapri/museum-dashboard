"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface Booking {
  date: string
  count: number
}

interface BookingCalendarProps {
  bookings: Booking[]
}

export function BookingCalendar({ bookings }: BookingCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay()

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ]

  const days = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"]

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
  }

  // Build calendar grid
  const calendarDays: (number | null)[] = []

  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null)
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day)
  }

  // Ensure calendar has 6 full weeks (42 cells)
  while (calendarDays.length < 42) {
    calendarDays.push(null)
  }

  const getBookingForDay = (day: number) => {
    const dateStr = `${currentMonth.getFullYear()}-${(currentMonth.getMonth() + 1).toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`
    return bookings.find((booking) => booking.date === dateStr)
  }

  return (
    <div className="flex flex-col h-[550px] min-h-0">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <Button variant="outline" size="icon" onClick={prevMonth} className="mr-2">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <h3 className="text-lg font-medium">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </h3>
          <Button variant="outline" size="icon" onClick={nextMonth} className="ml-2">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Days of week */}
      <div className="grid grid-cols-7 text-center text-sm font-medium text-muted-foreground mb-2">
        {days.map((day) => (
          <div key={day} className="py-1">{day}</div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 grid-rows-6 gap-1 flex-grow">
        {calendarDays.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="h-full w-full" />
          }

          const booking = getBookingForDay(day)
          const hasBooking = booking !== undefined
          const isToday = day === 10 || day === 14 || day === 23 || day === 29

          return (
            <TooltipProvider key={`day-${day}`}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div
                    className={`
                      h-full w-full flex flex-col items-center justify-center rounded-md relative
                      ${isToday ? "bg-teal-100 dark:bg-teal-900/40" : ""}
                      ${hasBooking ? "hover:bg-teal-100 dark:hover:bg-teal-900/40" : "hover:bg-gray-100 dark:hover:bg-slate-800"}
                    `}
                  >
                    <span className={`text-sm ${isToday ? "text-teal-700 dark:text-teal-300 font-medium" : ""}`}>
                      {day}
                    </span>
                    {hasBooking && (
                      <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-teal-500 dark:bg-teal-600">
                        {booking.count}
                      </Badge>
                    )}
                  </div>
                </TooltipTrigger>
                {hasBooking && (
                  <TooltipContent>
                    <p>{booking.count} bookings</p>
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
          )
        })}
      </div>
    </div>
  )
}

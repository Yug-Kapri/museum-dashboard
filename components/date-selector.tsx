"use client"

import { useState } from "react"
import { Calendar, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { format } from "date-fns"

interface DateSelectorProps {
  selectedDate: string
  availableDates: string[]
  onDateChange: (date: string) => void
  className?: string
}

export function DateSelector({ selectedDate, availableDates, onDateChange, className }: DateSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)

  // Convert string dates to Date objects for the calendar
  const availableDateObjects = availableDates.map((dateStr) => {
    const [day, month, year] = dateStr.split("-")
    return new Date(Number.parseInt(year), Number.parseInt(month) - 1, Number.parseInt(day))
  })

  const selectedDateObject = selectedDate
    ? (() => {
        const [day, month, year] = selectedDate.split("-")
        return new Date(Number.parseInt(year), Number.parseInt(month) - 1, Number.parseInt(day))
      })()
    : undefined

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      // Convert back to DD-MM-YYYY format
      const day = date.getDate().toString().padStart(2, "0")
      const month = (date.getMonth() + 1).toString().padStart(2, "0")
      const year = date.getFullYear().toString()
      const dateString = `${day}-${month}-${year}`

      if (availableDates.includes(dateString)) {
        onDateChange(dateString)
        setIsOpen(false)
      }
    }
  }

  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return "Select date"
    const [day, month, year] = dateStr.split("-")
    const date = new Date(Number.parseInt(year), Number.parseInt(month) - 1, Number.parseInt(day))
    return format(date, "PPP")
  }

  // Disable dates that are not in availableDates
  const isDateDisabled = (date: Date) => {
    const day = date.getDate().toString().padStart(2, "0")
    const month = (date.getMonth() + 1).toString().padStart(2, "0")
    const year = date.getFullYear().toString()
    const dateString = `${day}-${month}-${year}`
    return !availableDates.includes(dateString)
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Calendar className="h-4 w-4 text-muted-foreground" />
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn("w-[240px] justify-start text-left font-normal", !selectedDate && "text-muted-foreground")}
          >
            {formatDisplayDate(selectedDate)}
            <ChevronDown className="ml-auto h-4 w-4 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <CalendarComponent
            mode="single"
            selected={selectedDateObject}
            onSelect={handleDateSelect}
            disabled={isDateDisabled}
            initialFocus
          />
          <div className="p-3 border-t">
            <p className="text-xs text-muted-foreground">Available dates: {availableDates.length} days</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {availableDates.slice(0, 5).map((date) => (
                <Button
                  key={date}
                  variant="ghost"
                  size="sm"
                  className="h-6 px-2 text-xs"
                  onClick={() => {
                    onDateChange(date)
                    setIsOpen(false)
                  }}
                >
                  {date}
                </Button>
              ))}
              {availableDates.length > 5 && (
                <span className="text-xs text-muted-foreground self-center">+{availableDates.length - 5} more</span>
              )}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

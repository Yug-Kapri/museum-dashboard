"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog"
import { MessageSquare } from "lucide-react"

// Fixed chatbot logs data to prevent hydration errors
const FIXED_CHATBOT_LOGS = [
  {
    id: "CHAT1000",
    user: "John Smith",
    dateTime: "2025-01-15 10:30",
    duration: 5,
    messages: 8,
    topic: "Opening Hours",
    result: "Question Answered",
    conversation: [
      { sender: "User", text: "What are your opening hours?" },
      { sender: "Bot", text: "Our opening hours are 9am to 5pm, Tuesday through Sunday. We're closed on Mondays." },
      { sender: "User", text: "Thank you!" },
      { sender: "Bot", text: "You're welcome! Is there anything else I can help you with?" },
    ],
  },
  {
    id: "CHAT1001",
    user: "Emily Johnson",
    dateTime: "2025-01-15 11:45",
    duration: 8,
    messages: 12,
    topic: "Ticket Prices",
    result: "Booking",
    conversation: [
      { sender: "User", text: "How much are tickets?" },
      {
        sender: "Bot",
        text: "Adult tickets are ₹1,500, children (6-12) are ₹800, and seniors are ₹1,200. Children under 6 are free.",
      },
      { sender: "User", text: "I'd like to book 2 adult tickets for tomorrow." },
      { sender: "Bot", text: "Great! I can help you with that. Let me guide you through the booking process." },
    ],
  },
  {
    id: "CHAT1002",
    user: "Michael Brown",
    dateTime: "2025-01-15 14:20",
    duration: 3,
    messages: 6,
    topic: "Exhibit Info",
    result: "Information Provided",
    conversation: [
      { sender: "User", text: "Tell me about the Egyptian exhibit" },
      {
        sender: "Bot",
        text: "Our Egyptian exhibit features authentic artifacts including mummies, sarcophagi, and ancient pottery dating back over 3000 years.",
      },
      { sender: "User", text: "That sounds fascinating!" },
    ],
  },
  {
    id: "CHAT1003",
    user: "Sarah Davis",
    dateTime: "2025-01-15 16:10",
    duration: 4,
    messages: 7,
    topic: "Directions",
    result: "Information Provided",
    conversation: [
      { sender: "User", text: "How do I get to the museum?" },
      {
        sender: "Bot",
        text: "We're located at 123 Museum Street. You can take the metro to Central Station and walk 5 minutes, or drive and use our parking lot.",
      },
      { sender: "User", text: "Is parking free?" },
      { sender: "Bot", text: "Parking is ₹500 for the day." },
    ],
  },
  {
    id: "CHAT1004",
    user: "David Wilson",
    dateTime: "2025-01-14 09:15",
    duration: 6,
    messages: 10,
    topic: "Accessibility",
    result: "Question Answered",
    conversation: [
      { sender: "User", text: "Is the museum wheelchair accessible?" },
      { sender: "Bot", text: "Yes, our museum is fully accessible with ramps and elevators throughout the building." },
      { sender: "User", text: "Do you have wheelchairs available?" },
      { sender: "Bot", text: "Yes, we have wheelchairs available for loan at the front desk." },
    ],
  },
  {
    id: "CHAT1005",
    user: "Lisa Garcia",
    dateTime: "2025-01-14 13:30",
    duration: 7,
    messages: 9,
    topic: "Opening Hours",
    result: "Booking",
    conversation: [
      { sender: "User", text: "Are you open on weekends?" },
      { sender: "Bot", text: "Yes, we're open Saturday and Sunday from 9am to 5pm." },
      { sender: "User", text: "Perfect! Can I book tickets for this Saturday?" },
      { sender: "Bot", text: "Let me help you with that booking." },
    ],
  },
  {
    id: "CHAT1006",
    user: "Robert Martinez",
    dateTime: "2025-01-14 15:45",
    duration: 2,
    messages: 4,
    topic: "Ticket Prices",
    result: "Information Provided",
    conversation: [
      { sender: "User", text: "Do you offer student discounts?" },
      { sender: "Bot", text: "Yes, we offer a 20% discount for students with valid ID." },
    ],
  },
  {
    id: "CHAT1007",
    user: "Jennifer Anderson",
    dateTime: "2025-01-13 12:00",
    duration: 5,
    messages: 8,
    topic: "Exhibit Info",
    result: "Question Answered",
    conversation: [
      { sender: "User", text: "What special exhibits do you have?" },
      {
        sender: "Bot",
        text: "We currently have a special exhibit on Ancient Egypt running until the end of the month.",
      },
      { sender: "User", text: "Is there an extra charge for special exhibits?" },
      { sender: "Bot", text: "No, special exhibits are included with your general admission ticket." },
    ],
  },
  {
    id: "CHAT1008",
    user: "William Taylor",
    dateTime: "2025-01-13 17:20",
    duration: 3,
    messages: 5,
    topic: "Directions",
    result: "Information Provided",
    conversation: [
      { sender: "User", text: "What's the nearest metro station?" },
      {
        sender: "Bot",
        text: "The nearest metro station is Central Station, which is about a 5-minute walk from the museum.",
      },
    ],
  },
  {
    id: "CHAT1009",
    user: "Amanda Thomas",
    dateTime: "2025-01-12 11:30",
    duration: 9,
    messages: 15,
    topic: "Accessibility",
    result: "Booking",
    conversation: [
      { sender: "User", text: "I'm planning a visit with my elderly parents. What facilities do you have?" },
      {
        sender: "Bot",
        text: "We have elevators, ramps, wheelchairs available, and rest areas throughout the museum. We also offer guided tours at a slower pace.",
      },
      { sender: "User", text: "That sounds perfect. Can I book a guided tour?" },
      { sender: "Bot", text: "Let me help you book a guided tour." },
    ],
  },
  {
    id: "CHAT1010",
    user: "Christopher Lee",
    dateTime: "2025-01-12 14:15",
    duration: 4,
    messages: 6,
    topic: "Opening Hours",
    result: "Information Provided",
    conversation: [
      { sender: "User", text: "Are you open on holidays?" },
      {
        sender: "Bot",
        text: "We're open on most holidays except Christmas Day and New Year's Day. Please check our website for specific holiday hours.",
      },
    ],
  },
]

export function ChatbotLogsTable() {
  const [logs] = useState(FIXED_CHATBOT_LOGS)
  const [selectedLog, setSelectedLog] = useState<any>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  const handleViewConversation = (log: any) => {
    setSelectedLog(log)
    setDialogOpen(true)
  }

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>User</TableHead>
            <TableHead>Date & Time</TableHead>
            <TableHead>Duration</TableHead>
            <TableHead>Messages</TableHead>
            <TableHead>Topic</TableHead>
            <TableHead>Result</TableHead>
            <TableHead className="w-[80px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {logs.map((log) => (
            <TableRow key={log.id}>
              <TableCell className="font-medium">{log.id}</TableCell>
              <TableCell>{log.user}</TableCell>
              <TableCell>{log.dateTime}</TableCell>
              <TableCell>{log.duration} min</TableCell>
              <TableCell>{log.messages}</TableCell>
              <TableCell>{log.topic}</TableCell>
              <TableCell>
                <Badge
                  className={
                    log.result === "Booking"
                      ? "bg-green-500"
                      : log.result === "Question Answered"
                        ? "bg-blue-500"
                        : "bg-amber-500"
                  }
                >
                  {log.result}
                </Badge>
              </TableCell>
              <TableCell>
                <Button variant="ghost" size="icon" onClick={() => handleViewConversation(log)}>
                  <MessageSquare className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Conversation #{selectedLog?.id}</DialogTitle>
            <DialogDescription>
              {selectedLog?.dateTime} · {selectedLog?.duration} minutes · {selectedLog?.messages} messages
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 max-h-[60vh] overflow-y-auto">
            {selectedLog?.conversation?.map((message: any, index: number) => (
              <div key={index} className={`flex ${message.sender === "User" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.sender === "User" ? "bg-teal-100 text-teal-900" : "bg-gray-100 text-gray-900"
                  }`}
                >
                  <p className="text-xs font-medium mb-1">{message.sender}</p>
                  <p>{message.text}</p>
                </div>
              </div>
            ))}
          </div>
          <DialogClose asChild>
            <Button className="mt-4">Close</Button>
          </DialogClose>
        </DialogContent>
      </Dialog>
    </>
  )
}

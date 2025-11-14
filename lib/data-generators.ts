// Visitor Metrics Data Generators
export function generateVisitorData() {
  return {
    daily: {
      activeUsers: generateTimeSeriesData(7, 50, 200),
      userTypes: [
        { name: "New", value: Math.floor(Math.random() * 100) + 50, color: "#FF6384" },
        { name: "Returning", value: Math.floor(Math.random() * 100) + 30, color: "#36A2EB" },
      ],
      sessionDuration: generateTimeSeriesData(7, 2, 15),
      bounceRate: generateTimeSeriesData(7, 10, 40),
    },
    weekly: {
      activeUsers: generateTimeSeriesData(7, 300, 1200),
      userTypes: [
        { name: "New", value: Math.floor(Math.random() * 500) + 300, color: "#FF6384" },
        { name: "Returning", value: Math.floor(Math.random() * 400) + 200, color: "#36A2EB" },
      ],
      sessionDuration: generateTimeSeriesData(7, 3, 18),
      bounceRate: generateTimeSeriesData(7, 15, 35),
    },
    monthly: {
      activeUsers: generateTimeSeriesData(12, 1000, 5000),
      userTypes: [
        { name: "New", value: Math.floor(Math.random() * 2000) + 1000, color: "#FF6384" },
        { name: "Returning", value: Math.floor(Math.random() * 1500) + 800, color: "#36A2EB" },
      ],
      sessionDuration: generateTimeSeriesData(12, 4, 20),
      bounceRate: generateTimeSeriesData(12, 12, 30),
    },
  }
}

// Demographics Data Generators
export function generateDemographicsData() {
  return {
    gender: [
      { name: "Male", value: 52, color: "#3B82F6" },
      { name: "Female", value: 45, color: "#EC4899" },
      { name: "Other", value: 3, color: "#10B981" },
    ],
    ageGroups: [
      { name: "18-25", visitors: 1850 },
      { name: "26-35", visitors: 2400 },
      { name: "36-45", visitors: 1950 },
      { name: "46-55", visitors: 1600 },
      { name: "56-65", visitors: 1200 },
      { name: "65+", visitors: 800 },
    ],
    locations: {
      countries: [
        { name: "India", value: 45, color: "#FF6B35" },
        { name: "USA", value: 20, color: "#004E89" },
        { name: "UK", value: 15, color: "#1A659E" },
        { name: "Germany", value: 12, color: "#028090" },
        { name: "Japan", value: 8, color: "#F18F01" },
      ],
      indianStates: [
        { name: "Maharashtra", visitors: 2800 },
        { name: "Delhi", visitors: 2400 },
        { name: "Karnataka", visitors: 1900 },
        { name: "Tamil Nadu", visitors: 1600 },
        { name: "Gujarat", visitors: 1400 },
        { name: "Rajasthan", visitors: 1200 },
        { name: "West Bengal", visitors: 1100 },
        { name: "Uttar Pradesh", visitors: 950 },
      ],
    },
  }
}

// Artifact Engagement Data Generators
export function generateArtifactData() {
  return {
    mostViewed: [
      { name: "Egyptian Mummy", views: Math.floor(Math.random() * 500) + 300 },
      { name: "Dinosaur Fossil", views: Math.floor(Math.random() * 400) + 250 },
      { name: "Renaissance Painting", views: Math.floor(Math.random() * 350) + 200 },
      { name: "Ancient Pottery", views: Math.floor(Math.random() * 300) + 150 },
      { name: "Medieval Armor", views: Math.floor(Math.random() * 250) + 100 },
    ],
    categories: [
      { name: "Ancient", value: Math.floor(Math.random() * 300) + 200, color: "#FF6384" },
      { name: "Medieval", value: Math.floor(Math.random() * 250) + 150, color: "#36A2EB" },
      { name: "Renaissance", value: Math.floor(Math.random() * 200) + 100, color: "#FFCE56" },
      { name: "Modern", value: Math.floor(Math.random() * 150) + 50, color: "#4BC0C0" },
      { name: "Contemporary", value: Math.floor(Math.random() * 100) + 50, color: "#9966FF" },
    ],
    dwellTime: [
      { name: "Egyptian Mummy", time: Math.floor(Math.random() * 300) + 200 },
      { name: "Dinosaur Fossil", time: Math.floor(Math.random() * 250) + 180 },
      { name: "Renaissance Painting", time: Math.floor(Math.random() * 200) + 150 },
      { name: "Ancient Pottery", time: Math.floor(Math.random() * 150) + 120 },
      { name: "Medieval Armor", time: Math.floor(Math.random() * 100) + 90 },
    ],
    searched: [
      { name: "Dinosaur Fossil", searches: Math.floor(Math.random() * 200) + 100 },
      { name: "Egyptian Mummy", searches: Math.floor(Math.random() * 180) + 90 },
      { name: "Medieval Armor", searches: Math.floor(Math.random() * 150) + 80 },
      { name: "Renaissance Painting", searches: Math.floor(Math.random() * 120) + 70 },
      { name: "Ancient Pottery", searches: Math.floor(Math.random() * 100) + 60 },
    ],
    dailyEngagement: [
      { name: "Mon", value: 12500 },
      { name: "Tue", value: 8300 },
      { name: "Wed", value: 15600 },
      { name: "Thu", value: 9800 },
      { name: "Fri", value: 18200 },
      { name: "Sat", value: 22400 },
      { name: "Sun", value: 19700 },
    ],
  }
}

// Chat Metrics Data Generators
export function generateChatData() {
  return {
    conversations: generateTimeSeriesData(7, 20, 100),
    length: generateTimeSeriesData(7, 3, 15),
    satisfaction: [
      { name: "Very Satisfied", value: Math.floor(Math.random() * 50) + 30, color: "#4BC0C0" },
      { name: "Satisfied", value: Math.floor(Math.random() * 40) + 20, color: "#36A2EB" },
      { name: "Neutral", value: Math.floor(Math.random() * 20) + 10, color: "#FFCE56" },
      { name: "Dissatisfied", value: Math.floor(Math.random() * 10) + 5, color: "#FF6384" },
    ],
    topics: [
      { name: "Opening Hours", count: Math.floor(Math.random() * 50) + 30 },
      { name: "Ticket Prices", count: Math.floor(Math.random() * 40) + 25 },
      { name: "Exhibit Info", count: Math.floor(Math.random() * 35) + 20 },
      { name: "Directions", count: Math.floor(Math.random() * 30) + 15 },
      { name: "Accessibility", count: Math.floor(Math.random() * 25) + 10 },
    ],
  }
}

// Booking Data Generators
export function generateBookingData() {
  return {
    stats: {
      totalBookings: Math.floor(Math.random() * 500) + 300,
      peakHour: `${Math.floor(Math.random() * 4) + 10}:00`,
      cancellations: Math.floor(Math.random() * 50) + 10,
      completionRate: Math.floor(Math.random() * 20) + 80,
    },
    chartData: Array.from({ length: 7 }, (_, i) => ({
      name: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
      bookings: Math.floor(Math.random() * 100) + 50,
      cancellations: Math.floor(Math.random() * 20) + 5,
    })),
    calendarData: Array.from({ length: 15 }, () => ({
      date: `2025-05-${String(Math.floor(Math.random() * 28) + 1).padStart(2, "0")}`,
      count: Math.floor(Math.random() * 20) + 1,
    })),
  }
}

// Revenue Data Generators
export function generateRevenueData() {
  return {
    daily: {
      total: Math.floor(Math.random() * 500000) + 200000,
      change: Math.floor(Math.random() * 20) - 5,
      chart: generateTimeSeriesData(24, 10000, 50000),
    },
    weekly: {
      total: Math.floor(Math.random() * 3000000) + 1500000,
      change: Math.floor(Math.random() * 15) - 3,
      chart: generateTimeSeriesData(7, 200000, 500000),
    },
    monthly: {
      total: Math.floor(Math.random() * 10000000) + 5000000,
      change: Math.floor(Math.random() * 10) - 2,
      chart: generateTimeSeriesData(12, 1000000, 2000000),
    },
  }
}

// Comprehensive Report Data Generator
export function generateReportData(config: any) {
  const reportData: any = {
    metadata: {
      title: config.title,
      description: config.description,
      generatedAt: new Date().toISOString(),
      timeRange: config.timeRange,
      dataTypes: config.dataTypes,
      fields: config.fields,
      filters: config.filters,
    },
    data: {},
  }

  // Generate data based on selected types
  if (config.dataTypes.includes("visitors")) {
    const visitorData = generateVisitorData()
    const demographicsData = generateDemographicsData()
    reportData.data.visitors = {
      summary: {
        totalDaily: 1364,
        totalWeekly: 5842,
        totalMonthly: 23450,
        newVsReturning: {
          new: 8234,
          returning: 7186,
        },
      },
      demographics: demographicsData,
      trends: visitorData.daily.activeUsers,
      sessionMetrics: {
        averageDuration: "8.5 minutes",
        bounceRate: "23%",
      },
    }
  }

  if (config.dataTypes.includes("artifacts")) {
    const artifactData = generateArtifactData()
    reportData.data.artifacts = {
      engagement: artifactData.dailyEngagement,
      mostViewed: artifactData.mostViewed,
      categories: artifactData.categories,
      dwellTime: artifactData.dwellTime,
      searchTrends: artifactData.searched,
    }
  }

  if (config.dataTypes.includes("revenue")) {
    const revenueData = generateRevenueData()
    reportData.data.revenue = {
      summary: {
        daily: revenueData.daily.total,
        weekly: revenueData.weekly.total,
        monthly: revenueData.monthly.total,
        annual: revenueData.monthly.total * 12,
      },
      breakdown: {
        tickets: Math.floor(revenueData.monthly.total * 0.85),
        merchandise: Math.floor(revenueData.monthly.total * 0.1),
        tours: Math.floor(revenueData.monthly.total * 0.05),
      },
      trends: revenueData.monthly.chart,
    }
  }

  if (config.dataTypes.includes("bookings")) {
    const bookingData = generateBookingData()
    reportData.data.bookings = {
      summary: bookingData.stats,
      trends: bookingData.chartData,
      calendar: bookingData.calendarData,
    }
  }

  if (config.dataTypes.includes("chatbot")) {
    const chatData = generateChatData()
    reportData.data.chatbot = {
      conversations: {
        total: 1247,
        averageLength: 6.8,
        satisfactionRating: 4.2,
      },
      topics: chatData.topics,
      satisfaction: chatData.satisfaction,
      trends: chatData.conversations,
    }
  }

  if (config.dataTypes.includes("users")) {
    reportData.data.users = {
      total: 15420,
      active: 8234,
      newRegistrations: 1247,
      topLocations: [
        { location: "Mumbai", users: 2840 },
        { location: "Delhi", users: 2156 },
        { location: "Bangalore", users: 1923 },
        { location: "Chennai", users: 1687 },
        { location: "Pune", users: 1234 },
      ],
    }
  }

  if (config.dataTypes.includes("tickets")) {
    reportData.data.tickets = {
      summary: {
        total: 3247,
        confirmed: 2856,
        pending: 234,
        cancelled: 157,
      },
      revenue: 4863000,
      averagePrice: 1498,
      peakDays: ["Saturday", "Sunday", "Friday"],
    }
  }

  if (config.dataTypes.includes("location")) {
    const demographicsData = generateDemographicsData()
    reportData.data.location = demographicsData.locations
  }

  return reportData
}

// User Data Generator
export function generateUsers(count: number) {
  const users = []
  for (let i = 0; i < count; i++) {
    users.push({
      id: `USR${String(i + 1000).padStart(4, "0")}`,
      name: getRandomName(),
      email: getRandomEmail(),
      phone: getRandomPhone(),
      lastVisit: getRandomDate(),
      totalVisits: Math.floor(Math.random() * 20) + 1,
    })
  }
  return users
}

// Ticket Data Generator
export function generateTickets(count: number) {
  const statuses = ["Confirmed", "Pending", "Cancelled", "Completed"]
  const tickets = []
  for (let i = 0; i < count; i++) {
    tickets.push({
      id: `TKT${String(i + 1000).padStart(4, "0")}`,
      visitorName: getRandomName(),
      date: getRandomDate(),
      time: getRandomTime(),
      status: statuses[Math.floor(Math.random() * statuses.length)],
      amount: Math.floor(Math.random() * 5000) + 1000, // Higher values for INR
    })
  }
  return tickets
}

// Chatbot Logs Generator
export function generateChatbotLogs(count: number) {
  const results = ["Booking", "Question Answered", "Information Provided"]
  const topics = ["Opening Hours", "Ticket Prices", "Exhibit Info", "Directions", "Accessibility"]

  const logs = []
  for (let i = 0; i < count; i++) {
    const messages = Math.floor(Math.random() * 15) + 3
    logs.push({
      id: `CHAT${String(i + 1000).padStart(4, "0")}`,
      user: getRandomName(),
      dateTime: `${getRandomDate()} ${getRandomTime()}`,
      duration: Math.floor(Math.random() * 10) + 1,
      messages: messages,
      topic: topics[Math.floor(Math.random() * topics.length)],
      result: results[Math.floor(Math.random() * results.length)],
      conversation: generateConversation(messages),
    })
  }
  return logs
}

// Chatbot Stats Generator
export function generateChatbotStats() {
  return {
    totalConversations: Math.floor(Math.random() * 1000) + 500,
    avgLength: Math.floor(Math.random() * 10) + 5,
    satisfactionRating: (Math.floor(Math.random() * 10) + 35) / 10,
    bookingConversion: Math.floor(Math.random() * 30) + 10,
  }
}

// Helper function to format currency in Indian Rupee format
export function formatIndianRupee(amount: number): string {
  // Convert to Indian numbering system (with commas for lakhs and crores)
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })

  return formatter.format(amount)
}

// Helper Functions
function generateTimeSeriesData(points: number, min: number, max: number) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  const hours = Array.from({ length: 24 }, (_, i) => `${i}:00`)

  let labels
  if (points <= 7) {
    labels = days.slice(0, points)
  } else if (points <= 12) {
    labels = months.slice(0, points)
  } else if (points <= 24) {
    labels = hours.slice(0, points)
  } else {
    labels = Array.from({ length: points }, (_, i) => `Day ${i + 1}`)
  }

  return labels.map((name) => ({
    name,
    value: Math.floor(Math.random() * (max - min)) + min,
  }))
}

function getRandomName() {
  const firstNames = ["John", "Jane", "Michael", "Emily", "David", "Sarah", "Robert", "Lisa", "William", "Emma"]
  const lastNames = [
    "Smith",
    "Johnson",
    "Williams",
    "Brown",
    "Jones",
    "Miller",
    "Davis",
    "Garcia",
    "Rodriguez",
    "Wilson",
  ]

  return `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`
}

function getRandomEmail() {
  const domains = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com"]
  const name = getRandomName().toLowerCase().replace(" ", ".")
  return `${name}@${domains[Math.floor(Math.random() * domains.length)]}`
}

function getRandomPhone() {
  return `(${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`
}

function getRandomDate() {
  const year = 2025
  const month = Math.floor(Math.random() * 12) + 1
  const day = Math.floor(Math.random() * 28) + 1
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`
}

function getRandomTime() {
  const hour = Math.floor(Math.random() * 12) + 9
  const minute = Math.floor(Math.random() * 4) * 15
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`
}

function generateConversation(messageCount: number) {
  const userMessages = [
    "What are your opening hours?",
    "How much are tickets?",
    "Do you have guided tours?",
    "Is there parking available?",
    "Can I book tickets online?",
    "Are there any special exhibits currently?",
    "Is the museum accessible for wheelchairs?",
    "Do you have a café?",
    "Can I take photos inside?",
    "Are there any discounts for students?",
  ]

  const botMessages = [
    "Our opening hours are 9am to 5pm, Tuesday through Sunday. We're closed on Mondays.",
    "Adult tickets are ₹1,500, children (6-12) are ₹800, and seniors are ₹1,200. Children under 6 are free.",
    "Yes, we offer guided tours at 10am, 1pm, and 3pm daily. They last approximately 1 hour.",
    "Yes, we have a parking lot with 200 spaces. Parking is ₹500 for the day.",
    "You can book tickets on our website or through our mobile app.",
    "We currently have a special exhibit on Ancient Egypt running until the end of the month.",
    "Yes, our museum is fully accessible with ramps and elevators throughout the building.",
    "We have a café on the ground floor serving light meals, snacks, and beverages.",
    "Photography is allowed in most areas, but please no flash photography in the ancient artifacts section.",
    "Yes, we offer a 20% discount for students with valid ID.",
  ]

  const conversation = []
  let sender = Math.random() > 0.5 ? "User" : "Bot"

  for (let i = 0; i < messageCount; i++) {
    conversation.push({
      sender,
      text:
        sender === "User"
          ? userMessages[Math.floor(Math.random() * userMessages.length)]
          : botMessages[Math.floor(Math.random() * botMessages.length)],
    })
    sender = sender === "User" ? "Bot" : "User"
  }

  return conversation
}

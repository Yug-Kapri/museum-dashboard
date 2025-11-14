// Data loader for museum dashboard
export interface MuseumData {
  [date: string]: {
    visitors: {
      daily: {
        activeUsers: Array<{ name: string; value: number }>
        userTypes: Array<{ name: string; value: number; color: string }>
        sessionDuration: Array<{ name: string; value: number }>
        bounceRate: Array<{ name: string; value: number }>
        ageGroups: Array<{ name: string; value: number }>
        gender: Array<{ name: string; value: number }>
      }
    }
    artifacts: {
      engagement: Array<{ name: string; value: number }>
      mostViewed: Array<{ name: string; views: number }>
      dwellTime: Array<{ name: string; time: number }>
      categories: Array<{ name: string; value: number; color: string }>
      searched: Array<{ name: string; searches: number }>
    }
    locations: {
      countries: Array<{ name: string; value: number; color: string }>
      indianStates: Array<{ name: string; visitors: number }>
    }
    revenue: {
      total: number
      breakdown: {
        tickets: number
        other: number
      }
    }
    bookings: {
      stats: {
        totalBookings: number
        peakHour: string
        cancellations: number
        completionRate: number
      }
      chartData: Array<{ name: string; bookings: number; cancellations: number }>
    }
    chat: {
      conversations: Array<{ name: string; value: number }>
      length: Array<{ name: string; value: number }>
      satisfaction: Array<{ name: string; value: number; color: string }>
      topics: Array<{ name: string; count: number }>
    }
  }
}

export interface CalendarData {
  [date: string]: number
}

// Sample data structure with one month of past data (April 25 - May 25, 2025)
const sampleMuseumData: MuseumData = {
  // April 2025 Data
  "15-05-2025": {
    visitors: {
      daily: {
        activeUsers: [
          { name: "Mon", value: 1150 },
          { name: "Tue", value: 1280 },
          { name: "Wed", value: 1100 },
          { name: "Thu", value: 1380 },
          { name: "Fri", value: 1520 },
          { name: "Sat", value: 1780 },
          { name: "Sun", value: 1650 },
        ],
        userTypes: [
          { name: "New", value: 750, color: "#FF6384" },
          { name: "Returning", value: 520, color: "#36A2EB" },
        ],
        sessionDuration: [
          { name: "Mon", value: 9 },
          { name: "Tue", value: 11 },
          { name: "Wed", value: 8 },
          { name: "Thu", value: 13 },
          { name: "Fri", value: 15 },
          { name: "Sat", value: 17 },
          { name: "Sun", value: 14 },
        ],
        bounceRate: [
          { name: "Mon", value: 28 },
          { name: "Tue", value: 31 },
          { name: "Wed", value: 25 },
          { name: "Thu", value: 33 },
          { name: "Fri", value: 29 },
          { name: "Sat", value: 27 },
          { name: "Sun", value: 30 },
        ],
        ageGroups: [
          { name: "0-17", value: 110 },
          { name: "18-25", value: 320 },
          { name: "26-35", value: 470 },
          { name: "36-50", value: 300 },
          { name: "51+", value: 230 },
        ],
        gender: [
          { name: "Male", value: 1080 },
          { name: "Female", value: 1020 },
          { name: "Other", value: 65 },
        ],
      },
    },
    artifacts: {
      engagement: [
        { name: "Mon", value: 11200 },
        { name: "Tue", value: 7800 },
        { name: "Wed", value: 14200 },
        { name: "Thu", value: 8500 },
        { name: "Fri", value: 16800 },
        { name: "Sat", value: 20800 },
        { name: "Sun", value: 18200 },
      ],
      mostViewed: [
        { name: "Egyptian Mummy", views: 7820 },
        { name: "Dinosaur Fossil", views: 6630 },
        { name: "Renaissance Painting", views: 5580 },
        { name: "Ancient Pottery", views: 4820 },
        { name: "Medieval Armor", views: 4290 },
      ],
      dwellTime: [
        { name: "Egyptian Mummy", time: 220 },
        { name: "Dinosaur Fossil", time: 190 },
        { name: "Renaissance Painting", time: 165 },
        { name: "Ancient Pottery", time: 140 },
        { name: "Medieval Armor", time: 125 },
      ],
      categories: [
        { name: "Ancient", value: 410, color: "#FF6384" },
        { name: "Medieval", value: 290, color: "#36A2EB" },
        { name: "Renaissance", value: 250, color: "#FFCE56" },
        { name: "Modern", value: 200, color: "#4BC0C0" },
        { name: "Contemporary", value: 150, color: "#9966FF" },
      ],
      searched: [
        { name: "Dinosaur Fossil", searches: 150 },
        { name: "Egyptian Mummy", searches: 125 },
        { name: "Medieval Armor", searches: 100 },
        { name: "Renaissance Painting", searches: 78 },
        { name: "Ancient Pottery", searches: 65 },
      ],
    },
    locations: {
      countries: [
        { name: "India", value: 40, color: "#FF6B35" },
        { name: "USA", value: 24, color: "#004E89" },
        { name: "UK", value: 18, color: "#1A659E" },
        { name: "Germany", value: 11, color: "#028090" },
        { name: "Japan", value: 7, color: "#F18F01" },
      ],
      indianStates: [
        { name: "Maharashtra", visitors: 2500 },
        { name: "Delhi", visitors: 2100 },
        { name: "Karnataka", visitors: 1700 },
        { name: "Tamil Nadu", visitors: 1400 },
        { name: "Gujarat", visitors: 1200 },
        { name: "Rajasthan", visitors: 1000 },
        { name: "West Bengal", visitors: 900 },
        { name: "Uttar Pradesh", visitors: 750 },
      ],
    },
    revenue: {
      total: 2040000,
      breakdown: {
        tickets: 1734000,
        other: 306000,
      },
    },
    bookings: {
      stats: {
        totalBookings: 460,
        peakHour: "10:00",
        cancellations: 38,
        completionRate: 87,
      },
      chartData: [
        { name: "Mon", bookings: 80, cancellations: 12 },
        { name: "Tue", bookings: 95, cancellations: 7 },
        { name: "Wed", bookings: 85, cancellations: 14 },
        { name: "Thu", bookings: 110, cancellations: 9 },
        { name: "Fri", bookings: 125, cancellations: 16 },
        { name: "Sat", bookings: 150, cancellations: 20 },
        { name: "Sun", bookings: 140, cancellations: 18 },
      ],
    },
    chat: {
      conversations: [
        { name: "Mon", value: 32 },
        { name: "Tue", value: 47 },
        { name: "Wed", value: 40 },
        { name: "Thu", value: 54 },
        { name: "Fri", value: 62 },
        { name: "Sat", value: 75 },
        { name: "Sun", value: 68 },
      ],
      length: [
        { name: "Mon", value: 6 },
        { name: "Tue", value: 8 },
        { name: "Wed", value: 5 },
        { name: "Thu", value: 9 },
        { name: "Fri", value: 7 },
        { name: "Sat", value: 8 },
        { name: "Sun", value: 7 },
      ],
      satisfaction: [
        { name: "Very Satisfied", value: 32, color: "#4BC0C0" },
        { name: "Satisfied", value: 25, color: "#36A2EB" },
        { name: "Neutral", value: 20, color: "#FFCE56" },
        { name: "Dissatisfied", value: 12, color: "#FF6384" },
      ],
      topics: [
        { name: "Ticket Prices", count: 35 },
        { name: "Exhibit Info", count: 28 },
        { name: "Opening Hours", count: 25 },
        { name: "Directions", count: 22 },
        { name: "Accessibility", count: 18 },
      ],
    },
  },
  "16-05-2025": {
    visitors: {
      daily: {
        activeUsers: [
          { name: "Mon", value: 1200 },
          { name: "Tue", value: 1350 },
          { name: "Wed", value: 1180 },
          { name: "Thu", value: 1420 },
          { name: "Fri", value: 1650 },
          { name: "Sat", value: 1890 },
          { name: "Sun", value: 1720 },
        ],
        userTypes: [
          { name: "New", value: 800, color: "#FF6384" },
          { name: "Returning", value: 550, color: "#36A2EB" },
        ],
        sessionDuration: [
          { name: "Mon", value: 10 },
          { name: "Tue", value: 12 },
          { name: "Wed", value: 9 },
          { name: "Thu", value: 14 },
          { name: "Fri", value: 16 },
          { name: "Sat", value: 18 },
          { name: "Sun", value: 15 },
        ],
        bounceRate: [
          { name: "Mon", value: 25 },
          { name: "Tue", value: 28 },
          { name: "Wed", value: 22 },
          { name: "Thu", value: 30 },
          { name: "Fri", value: 26 },
          { name: "Sat", value: 24 },
          { name: "Sun", value: 27 },
        ],
        ageGroups: [
          { name: "0-17", value: 120 },
          { name: "18-25", value: 340 },
          { name: "26-35", value: 500 },
          { name: "36-50", value: 330 },
          { name: "51+", value: 260 },
        ],
        gender: [
          { name: "Male", value: 1200 },
          { name: "Female", value: 1150 },
          { name: "Other", value: 80 },
        ],
      },
    },
    artifacts: {
      engagement: [
        { name: "Mon", value: 12500 },
        { name: "Tue", value: 8300 },
        { name: "Wed", value: 15600 },
        { name: "Thu", value: 9800 },
        { name: "Fri", value: 18200 },
        { name: "Sat", value: 22400 },
        { name: "Sun", value: 19700 },
      ],
      mostViewed: [
        { name: "Egyptian Mummy", views: 8420 },
        { name: "Dinosaur Fossil", views: 7230 },
        { name: "Renaissance Painting", views: 6180 },
        { name: "Ancient Pottery", views: 5420 },
        { name: "Medieval Armor", views: 4890 },
      ],
      dwellTime: [
        { name: "Egyptian Mummy", time: 240 },
        { name: "Dinosaur Fossil", time: 210 },
        { name: "Renaissance Painting", time: 185 },
        { name: "Ancient Pottery", time: 160 },
        { name: "Medieval Armor", time: 145 },
      ],
      categories: [
        { name: "Ancient", value: 450, color: "#FF6384" },
        { name: "Medieval", value: 320, color: "#36A2EB" },
        { name: "Renaissance", value: 280, color: "#FFCE56" },
        { name: "Modern", value: 230, color: "#4BC0C0" },
        { name: "Contemporary", value: 180, color: "#9966FF" },
      ],
      searched: [
        { name: "Dinosaur Fossil", searches: 170 },
        { name: "Egyptian Mummy", searches: 145 },
        { name: "Medieval Armor", searches: 120 },
        { name: "Renaissance Painting", searches: 98 },
        { name: "Ancient Pottery", searches: 85 },
      ],
    },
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
    revenue: {
      total: 2340000,
      breakdown: {
        tickets: 1989000,
        other: 351000,
      },
    },
    bookings: {
      stats: {
        totalBookings: 520,
        peakHour: "11:00",
        cancellations: 42,
        completionRate: 88,
      },
      chartData: [
        { name: "Mon", bookings: 90, cancellations: 12 },
        { name: "Tue", bookings: 110, cancellations: 8 },
        { name: "Wed", bookings: 95, cancellations: 15 },
        { name: "Thu", bookings: 125, cancellations: 10 },
        { name: "Fri", bookings: 140, cancellations: 18 },
        { name: "Sat", bookings: 165, cancellations: 22 },
        { name: "Sun", bookings: 155, cancellations: 20 },
      ],
    },
    chat: {
      conversations: [
        { name: "Mon", value: 40 },
        { name: "Tue", value: 55 },
        { name: "Wed", value: 48 },
        { name: "Thu", value: 62 },
        { name: "Fri", value: 70 },
        { name: "Sat", value: 85 },
        { name: "Sun", value: 78 },
      ],
      length: [
        { name: "Mon", value: 7 },
        { name: "Tue", value: 9 },
        { name: "Wed", value: 6 },
        { name: "Thu", value: 11 },
        { name: "Fri", value: 8 },
        { name: "Sat", value: 10 },
        { name: "Sun", value: 9 },
      ],
      satisfaction: [
        { name: "Very Satisfied", value: 40, color: "#4BC0C0" },
        { name: "Satisfied", value: 30, color: "#36A2EB" },
        { name: "Neutral", value: 15, color: "#FFCE56" },
        { name: "Dissatisfied", value: 8, color: "#FF6384" },
      ],
      topics: [
        { name: "Ticket Prices", count: 45 },
        { name: "Exhibit Info", count: 38 },
        { name: "Opening Hours", count: 32 },
        { name: "Directions", count: 28 },
        { name: "Accessibility", count: 22 },
      ],
    },
  },
  "17-05-2025": {
    visitors: {
      daily: {
        activeUsers: [
          { name: "Mon", value: 1050 },
          { name: "Tue", value: 1180 },
          { name: "Wed", value: 1320 },
          { name: "Thu", value: 1480 },
          { name: "Fri", value: 1680 },
          { name: "Sat", value: 1850 },
          { name: "Sun", value: 1750 },
        ],
        userTypes: [
          { name: "New", value: 720, color: "#FF6384" },
          { name: "Returning", value: 580, color: "#36A2EB" },
        ],
        sessionDuration: [
          { name: "Mon", value: 9 },
          { name: "Tue", value: 11 },
          { name: "Wed", value: 8 },
          { name: "Thu", value: 13 },
          { name: "Fri", value: 15 },
          { name: "Sat", value: 17 },
          { name: "Sun", value: 14 },
        ],
        bounceRate: [
          { name: "Mon", value: 27 },
          { name: "Tue", value: 30 },
          { name: "Wed", value: 24 },
          { name: "Thu", value: 32 },
          { name: "Fri", value: 28 },
          { name: "Sat", value: 26 },
          { name: "Sun", value: 29 },
        ],
        ageGroups: [
          { name: "0-17", value: 110 },
          { name: "18-25", value: 320 },
          { name: "26-35", value: 480 },
          { name: "36-50", value: 310 },
          { name: "51+", value: 240 },
        ],
        gender: [
          { name: "Male", value: 1100 },
          { name: "Female", value: 1050 },
          { name: "Other", value: 70 },
        ],
      },
    },
    artifacts: {
      engagement: [
        { name: "Mon", value: 11500 },
        { name: "Tue", value: 7300 },
        { name: "Wed", value: 14600 },
        { name: "Thu", value: 8800 },
        { name: "Fri", value: 17200 },
        { name: "Sat", value: 21400 },
        { name: "Sun", value: 18700 },
      ],
      mostViewed: [
        { name: "Egyptian Mummy", views: 7920 },
        { name: "Dinosaur Fossil", views: 6730 },
        { name: "Renaissance Painting", views: 5680 },
        { name: "Ancient Pottery", views: 4920 },
        { name: "Medieval Armor", views: 4390 },
      ],
      dwellTime: [
        { name: "Egyptian Mummy", time: 230 },
        { name: "Dinosaur Fossil", time: 200 },
        { name: "Renaissance Painting", time: 175 },
        { name: "Ancient Pottery", time: 150 },
        { name: "Medieval Armor", time: 135 },
      ],
      categories: [
        { name: "Ancient", value: 420, color: "#FF6384" },
        { name: "Medieval", value: 300, color: "#36A2EB" },
        { name: "Renaissance", value: 260, color: "#FFCE56" },
        { name: "Modern", value: 210, color: "#4BC0C0" },
        { name: "Contemporary", value: 160, color: "#9966FF" },
      ],
      searched: [
        { name: "Dinosaur Fossil", searches: 160 },
        { name: "Egyptian Mummy", searches: 135 },
        { name: "Medieval Armor", searches: 110 },
        { name: "Renaissance Painting", searches: 88 },
        { name: "Ancient Pottery", searches: 75 },
      ],
    },
    locations: {
      countries: [
        { name: "India", value: 42, color: "#FF6B35" },
        { name: "USA", value: 22, color: "#004E89" },
        { name: "UK", value: 16, color: "#1A659E" },
        { name: "Germany", value: 13, color: "#028090" },
        { name: "Japan", value: 7, color: "#F18F01" },
      ],
      indianStates: [
        { name: "Maharashtra", visitors: 2600 },
        { name: "Delhi", visitors: 2200 },
        { name: "Karnataka", visitors: 1800 },
        { name: "Tamil Nadu", visitors: 1500 },
        { name: "Gujarat", visitors: 1300 },
        { name: "Rajasthan", visitors: 1100 },
        { name: "West Bengal", visitors: 1000 },
        { name: "Uttar Pradesh", visitors: 850 },
      ],
    },
    revenue: {
      total: 2140000,
      breakdown: {
        tickets: 1819000,
        other: 321000,
      },
    },
    bookings: {
      stats: {
        totalBookings: 480,
        peakHour: "10:00",
        cancellations: 45,
        completionRate: 85,
      },
      chartData: [
        { name: "Mon", bookings: 85, cancellations: 14 },
        { name: "Tue", bookings: 105, cancellations: 9 },
        { name: "Wed", bookings: 90, cancellations: 16 },
        { name: "Thu", bookings: 120, cancellations: 11 },
        { name: "Fri", bookings: 135, cancellations: 19 },
        { name: "Sat", bookings: 160, cancellations: 23 },
        { name: "Sun", bookings: 150, cancellations: 21 },
      ],
    },
    chat: {
      conversations: [
        { name: "Mon", value: 35 },
        { name: "Tue", value: 50 },
        { name: "Wed", value: 43 },
        { name: "Thu", value: 57 },
        { name: "Fri", value: 65 },
        { name: "Sat", value: 80 },
        { name: "Sun", value: 73 },
      ],
      length: [
        { name: "Mon", value: 6 },
        { name: "Tue", value: 8 },
        { name: "Wed", value: 5 },
        { name: "Thu", value: 10 },
        { name: "Fri", value: 7 },
        { name: "Sat", value: 9 },
        { name: "Sun", value: 8 },
      ],
      satisfaction: [
        { name: "Very Satisfied", value: 35, color: "#4BC0C0" },
        { name: "Satisfied", value: 28, color: "#36A2EB" },
        { name: "Neutral", value: 18, color: "#FFCE56" },
        { name: "Dissatisfied", value: 10, color: "#FF6384" },
      ],
      topics: [
        { name: "Ticket Prices", count: 40 },
        { name: "Exhibit Info", count: 33 },
        { name: "Opening Hours", count: 28 },
        { name: "Directions", count: 25 },
        { name: "Accessibility", count: 20 },
      ],
    },
  },
  "18-05-2025": {
    visitors: {
      daily: {
        activeUsers: [
          { name: "Mon", value: 1280 },
          { name: "Tue", value: 1420 },
          { name: "Wed", value: 1250 },
          { name: "Thu", value: 1580 },
          { name: "Fri", value: 1720 },
          { name: "Sat", value: 1950 },
          { name: "Sun", value: 1820 },
        ],
        userTypes: [
          { name: "New", value: 850, color: "#FF6384" },
          { name: "Returning", value: 620, color: "#36A2EB" },
        ],
        sessionDuration: [
          { name: "Mon", value: 11 },
          { name: "Tue", value: 13 },
          { name: "Wed", value: 10 },
          { name: "Thu", value: 15 },
          { name: "Fri", value: 17 },
          { name: "Sat", value: 19 },
          { name: "Sun", value: 16 },
        ],
        bounceRate: [
          { name: "Mon", value: 24 },
          { name: "Tue", value: 27 },
          { name: "Wed", value: 21 },
          { name: "Thu", value: 29 },
          { name: "Fri", value: 25 },
          { name: "Sat", value: 23 },
          { name: "Sun", value: 26 },
        ],
        ageGroups: [
          { name: "0-17", value: 130 },
          { name: "18-25", value: 360 },
          { name: "26-35", value: 520 },
          { name: "36-50", value: 340 },
          { name: "51+", value: 270 },
        ],
        gender: [
          { name: "Male", value: 1250 },
          { name: "Female", value: 1200 },
          { name: "Other", value: 85 },
        ],
      },
    },
    artifacts: {
      engagement: [
        { name: "Mon", value: 13200 },
        { name: "Tue", value: 8800 },
        { name: "Wed", value: 16200 },
        { name: "Thu", value: 10200 },
        { name: "Fri", value: 19200 },
        { name: "Sat", value: 23800 },
        { name: "Sun", value: 20800 },
      ],
      mostViewed: [
        { name: "Egyptian Mummy", views: 8920 },
        { name: "Dinosaur Fossil", views: 7630 },
        { name: "Renaissance Painting", views: 6580 },
        { name: "Ancient Pottery", views: 5720 },
        { name: "Medieval Armor", views: 5190 },
      ],
      dwellTime: [
        { name: "Egyptian Mummy", time: 250 },
        { name: "Dinosaur Fossil", time: 220 },
        { name: "Renaissance Painting", time: 195 },
        { name: "Ancient Pottery", time: 170 },
        { name: "Medieval Armor", time: 155 },
      ],
      categories: [
        { name: "Ancient", value: 480, color: "#FF6384" },
        { name: "Medieval", value: 340, color: "#36A2EB" },
        { name: "Renaissance", value: 300, color: "#FFCE56" },
        { name: "Modern", value: 250, color: "#4BC0C0" },
        { name: "Contemporary", value: 200, color: "#9966FF" },
      ],
      searched: [
        { name: "Dinosaur Fossil", searches: 180 },
        { name: "Egyptian Mummy", searches: 155 },
        { name: "Medieval Armor", searches: 130 },
        { name: "Renaissance Painting", searches: 108 },
        { name: "Ancient Pottery", searches: 95 },
      ],
    },
    locations: {
      countries: [
        { name: "India", value: 47, color: "#FF6B35" },
        { name: "USA", value: 19, color: "#004E89" },
        { name: "UK", value: 14, color: "#1A659E" },
        { name: "Germany", value: 12, color: "#028090" },
        { name: "Japan", value: 8, color: "#F18F01" },
      ],
      indianStates: [
        { name: "Maharashtra", visitors: 2900 },
        { name: "Delhi", visitors: 2500 },
        { name: "Karnataka", visitors: 2000 },
        { name: "Tamil Nadu", visitors: 1700 },
        { name: "Gujarat", visitors: 1500 },
        { name: "Rajasthan", visitors: 1300 },
        { name: "West Bengal", visitors: 1200 },
        { name: "Uttar Pradesh", visitors: 1050 },
      ],
    },
    revenue: {
      total: 2580000,
      breakdown: {
        tickets: 2193000,
        other: 387000,
      },
    },
    bookings: {
      stats: {
        totalBookings: 580,
        peakHour: "12:00",
        cancellations: 38,
        completionRate: 92,
      },
      chartData: [
        { name: "Mon", bookings: 95, cancellations: 10 },
        { name: "Tue", bookings: 115, cancellations: 6 },
        { name: "Wed", bookings: 100, cancellations: 12 },
        { name: "Thu", bookings: 130, cancellations: 8 },
        { name: "Fri", bookings: 145, cancellations: 15 },
        { name: "Sat", bookings: 170, cancellations: 20 },
        { name: "Sun", bookings: 160, cancellations: 18 },
      ],
    },
    chat: {
      conversations: [
        { name: "Mon", value: 45 },
        { name: "Tue", value: 60 },
        { name: "Wed", value: 53 },
        { name: "Thu", value: 67 },
        { name: "Fri", value: 75 },
        { name: "Sat", value: 90 },
        { name: "Sun", value: 83 },
      ],
      length: [
        { name: "Mon", value: 8 },
        { name: "Tue", value: 10 },
        { name: "Wed", value: 7 },
        { name: "Thu", value: 12 },
        { name: "Fri", value: 9 },
        { name: "Sat", value: 11 },
        { name: "Sun", value: 10 },
      ],
      satisfaction: [
        { name: "Very Satisfied", value: 45, color: "#4BC0C0" },
        { name: "Satisfied", value: 32, color: "#36A2EB" },
        { name: "Neutral", value: 12, color: "#FFCE56" },
        { name: "Dissatisfied", value: 6, color: "#FF6384" },
      ],
      topics: [
        { name: "Ticket Prices", count: 50 },
        { name: "Exhibit Info", count: 42 },
        { name: "Opening Hours", count: 35 },
        { name: "Directions", count: 30 },
        { name: "Accessibility", count: 25 },
      ],
    },
  },
  "19-05-2025": {
    visitors: {
      daily: {
        activeUsers: [
          { name: "Mon", value: 1180 },
          { name: "Tue", value: 1320 },
          { name: "Wed", value: 1150 },
          { name: "Thu", value: 1480 },
          { name: "Fri", value: 1620 },
          { name: "Sat", value: 1850 },
          { name: "Sun", value: 1720 },
        ],
        userTypes: [
          { name: "New", value: 780, color: "#FF6384" },
          { name: "Returning", value: 590, color: "#36A2EB" },
        ],
        sessionDuration: [
          { name: "Mon", value: 10 },
          { name: "Tue", value: 12 },
          { name: "Wed", value: 9 },
          { name: "Thu", value: 14 },
          { name: "Fri", value: 16 },
          { name: "Sat", value: 18 },
          { name: "Sun", value: 15 },
        ],
        bounceRate: [
          { name: "Mon", value: 26 },
          { name: "Tue", value: 29 },
          { name: "Wed", value: 23 },
          { name: "Thu", value: 31 },
          { name: "Fri", value: 27 },
          { name: "Sat", value: 25 },
          { name: "Sun", value: 28 },
        ],
        ageGroups: [
          { name: "0-17", value: 125 },
          { name: "18-25", value: 350 },
          { name: "26-35", value: 510 },
          { name: "36-50", value: 335 },
          { name: "51+", value: 265 },
        ],
        gender: [
          { name: "Male", value: 1220 },
          { name: "Female", value: 1170 },
          { name: "Other", value: 82 },
        ],
      },
    },
    artifacts: {
      engagement: [
        { name: "Mon", value: 12800 },
        { name: "Tue", value: 8500 },
        { name: "Wed", value: 15800 },
        { name: "Thu", value: 9900 },
        { name: "Fri", value: 18800 },
        { name: "Sat", value: 23200 },
        { name: "Sun", value: 20300 },
      ],
      mostViewed: [
        { name: "Egyptian Mummy", views: 8620 },
        { name: "Dinosaur Fossil", views: 7430 },
        { name: "Renaissance Painting", views: 6380 },
        { name: "Ancient Pottery", views: 5520 },
        { name: "Medieval Armor", views: 4990 },
      ],
      dwellTime: [
        { name: "Egyptian Mummy", time: 245 },
        { name: "Dinosaur Fossil", time: 215 },
        { name: "Renaissance Painting", time: 190 },
        { name: "Ancient Pottery", time: 165 },
        { name: "Medieval Armor", time: 150 },
      ],
      categories: [
        { name: "Ancient", value: 470, color: "#FF6384" },
        { name: "Medieval", value: 330, color: "#36A2EB" },
        { name: "Renaissance", value: 290, color: "#FFCE56" },
        { name: "Modern", value: 240, color: "#4BC0C0" },
        { name: "Contemporary", value: 190, color: "#9966FF" },
      ],
      searched: [
        { name: "Dinosaur Fossil", searches: 175 },
        { name: "Egyptian Mummy", searches: 150 },
        { name: "Medieval Armor", searches: 125 },
        { name: "Renaissance Painting", searches: 103 },
        { name: "Ancient Pottery", searches: 90 },
      ],
    },
    locations: {
      countries: [
        { name: "India", value: 44, color: "#FF6B35" },
        { name: "USA", value: 21, color: "#004E89" },
        { name: "UK", value: 16, color: "#1A659E" },
        { name: "Germany", value: 11, color: "#028090" },
        { name: "Japan", value: 8, color: "#F18F01" },
      ],
      indianStates: [
        { name: "Maharashtra", visitors: 2750 },
        { name: "Delhi", visitors: 2350 },
        { name: "Karnataka", visitors: 1850 },
        { name: "Tamil Nadu", visitors: 1550 },
        { name: "Gujarat", visitors: 1350 },
        { name: "Rajasthan", visitors: 1150 },
        { name: "West Bengal", visitors: 1050 },
        { name: "Uttar Pradesh", visitors: 900 },
      ],
    },
    revenue: {
      total: 2420000,
      breakdown: {
        tickets: 2057000,
        other: 363000,
      },
    },
    bookings: {
      stats: {
        totalBookings: 540,
        peakHour: "11:30",
        cancellations: 41,
        completionRate: 89,
      },
      chartData: [
        { name: "Mon", bookings: 92, cancellations: 11 },
        { name: "Tue", bookings: 112, cancellations: 7 },
        { name: "Wed", bookings: 97, cancellations: 13 },
        { name: "Thu", bookings: 127, cancellations: 9 },
        { name: "Fri", bookings: 142, cancellations: 17 },
        { name: "Sat", bookings: 167, cancellations: 21 },
        { name: "Sun", bookings: 157, cancellations: 19 },
      ],
    },
    chat: {
      conversations: [
        { name: "Mon", value: 42 },
        { name: "Tue", value: 57 },
        { name: "Wed", value: 50 },
        { name: "Thu", value: 64 },
        { name: "Fri", value: 72 },
        { name: "Sat", value: 87 },
        { name: "Sun", value: 80 },
      ],
      length: [
        { name: "Mon", value: 7 },
        { name: "Tue", value: 9 },
        { name: "Wed", value: 6 },
        { name: "Thu", value: 11 },
        { name: "Fri", value: 8 },
        { name: "Sat", value: 10 },
        { name: "Sun", value: 9 },
      ],
      satisfaction: [
        { name: "Very Satisfied", value: 42, color: "#4BC0C0" },
        { name: "Satisfied", value: 31, color: "#36A2EB" },
        { name: "Neutral", value: 14, color: "#FFCE56" },
        { name: "Dissatisfied", value: 7, color: "#FF6384" },
      ],
      topics: [
        { name: "Ticket Prices", count: 47 },
        { name: "Exhibit Info", count: 39 },
        { name: "Opening Hours", count: 33 },
        { name: "Directions", count: 28 },
        { name: "Accessibility", count: 23 },
      ],
    },
  },
  "20-05-2025": {
    visitors: {
      daily: {
        activeUsers: [
          { name: "Mon", value: 1350 },
          { name: "Tue", value: 1480 },
          { name: "Wed", value: 1320 },
          { name: "Thu", value: 1620 },
          { name: "Fri", value: 1780 },
          { name: "Sat", value: 2020 },
          { name: "Sun", value: 1890 },
        ],
        userTypes: [
          { name: "New", value: 920, color: "#FF6384" },
          { name: "Returning", value: 680, color: "#36A2EB" },
        ],
        sessionDuration: [
          { name: "Mon", value: 12 },
          { name: "Tue", value: 14 },
          { name: "Wed", value: 11 },
          { name: "Thu", value: 16 },
          { name: "Fri", value: 18 },
          { name: "Sat", value: 20 },
          { name: "Sun", value: 17 },
        ],
        bounceRate: [
          { name: "Mon", value: 23 },
          { name: "Tue", value: 26 },
          { name: "Wed", value: 20 },
          { name: "Thu", value: 28 },
          { name: "Fri", value: 24 },
          { name: "Sat", value: 22 },
          { name: "Sun", value: 25 },
        ],
        ageGroups: [
          { name: "0-17", value: 140 },
          { name: "18-25", value: 380 },
          { name: "26-35", value: 560 },
          { name: "36-50", value: 370 },
          { name: "51+", value: 290 },
        ],
        gender: [
          { name: "Male", value: 1350 },
          { name: "Female", value: 1300 },
          { name: "Other", value: 95 },
        ],
      },
    },
    artifacts: {
      engagement: [
        { name: "Mon", value: 14200 },
        { name: "Tue", value: 9500 },
        { name: "Wed", value: 17200 },
        { name: "Thu", value: 11200 },
        { name: "Fri", value: 20200 },
        { name: "Sat", value: 25200 },
        { name: "Sun", value: 22200 },
      ],
      mostViewed: [
        { name: "Egyptian Mummy", views: 9420 },
        { name: "Dinosaur Fossil", views: 8230 },
        { name: "Renaissance Painting", views: 7180 },
        { name: "Ancient Pottery", views: 6320 },
        { name: "Medieval Armor", views: 5790 },
      ],
      dwellTime: [
        { name: "Egyptian Mummy", time: 260 },
        { name: "Dinosaur Fossil", time: 230 },
        { name: "Renaissance Painting", time: 205 },
        { name: "Ancient Pottery", time: 180 },
        { name: "Medieval Armor", time: 165 },
      ],
      categories: [
        { name: "Ancient", value: 520, color: "#FF6384" },
        { name: "Medieval", value: 370, color: "#36A2EB" },
        { name: "Renaissance", value: 320, color: "#FFCE56" },
        { name: "Modern", value: 270, color: "#4BC0C0" },
        { name: "Contemporary", value: 220, color: "#9966FF" },
      ],
      searched: [
        { name: "Dinosaur Fossil", searches: 195 },
        { name: "Egyptian Mummy", searches: 170 },
        { name: "Medieval Armor", searches: 145 },
        { name: "Renaissance Painting", searches: 123 },
        { name: "Ancient Pottery", searches: 110 },
      ],
    },
    locations: {
      countries: [
        { name: "India", value: 49, color: "#FF6B35" },
        { name: "USA", value: 18, color: "#004E89" },
        { name: "UK", value: 13, color: "#1A659E" },
        { name: "Germany", value: 12, color: "#028090" },
        { name: "Japan", value: 8, color: "#F18F01" },
      ],
      indianStates: [
        { name: "Maharashtra", visitors: 3100 },
        { name: "Delhi", visitors: 2700 },
        { name: "Karnataka", visitors: 2200 },
        { name: "Tamil Nadu", visitors: 1850 },
        { name: "Gujarat", visitors: 1650 },
        { name: "Rajasthan", visitors: 1450 },
        { name: "West Bengal", visitors: 1350 },
        { name: "Uttar Pradesh", visitors: 1200 },
      ],
    },
    revenue: {
      total: 2780000,
      breakdown: {
        tickets: 2363000,
        other: 417000,
      },
    },
    bookings: {
      stats: {
        totalBookings: 620,
        peakHour: "13:00",
        cancellations: 35,
        completionRate: 94,
      },
      chartData: [
        { name: "Mon", bookings: 105, cancellations: 8 },
        { name: "Tue", bookings: 125, cancellations: 5 },
        { name: "Wed", bookings: 110, cancellations: 10 },
        { name: "Thu", bookings: 140, cancellations: 7 },
        { name: "Fri", bookings: 155, cancellations: 12 },
        { name: "Sat", bookings: 180, cancellations: 16 },
        { name: "Sun", bookings: 170, cancellations: 14 },
      ],
    },
    chat: {
      conversations: [
        { name: "Mon", value: 50 },
        { name: "Tue", value: 65 },
        { name: "Wed", value: 58 },
        { name: "Thu", value: 72 },
        { name: "Fri", value: 80 },
        { name: "Sat", value: 95 },
        { name: "Sun", value: 88 },
      ],
      length: [
        { name: "Mon", value: 8 },
        { name: "Tue", value: 10 },
        { name: "Wed", value: 7 },
        { name: "Thu", value: 12 },
        { name: "Fri", value: 9 },
        { name: "Sat", value: 11 },
        { name: "Sun", value: 10 },
      ],
      satisfaction: [
        { name: "Very Satisfied", value: 50, color: "#4BC0C0" },
        { name: "Satisfied", value: 35, color: "#36A2EB" },
        { name: "Neutral", value: 10, color: "#FFCE56" },
        { name: "Dissatisfied", value: 5, color: "#FF6384" },
      ],
      topics: [
        { name: "Ticket Prices", count: 55 },
        { name: "Exhibit Info", count: 47 },
        { name: "Opening Hours", count: 40 },
        { name: "Directions", count: 35 },
        { name: "Accessibility", count: 30 },
      ],
    },
  },
  "21-05-2025": {
    visitors: {
      daily: {
        activeUsers: [
          { name: "Mon", value: 1420 },
          { name: "Tue", value: 1580 },
          { name: "Wed", value: 1380 },
          { name: "Thu", value: 1720 },
          { name: "Fri", value: 1880 },
          { name: "Sat", value: 2120 },
          { name: "Sun", value: 1990 },
        ],
        userTypes: [
          { name: "New", value: 980, color: "#FF6384" },
          { name: "Returning", value: 720, color: "#36A2EB" },
        ],
        sessionDuration: [
          { name: "Mon", value: 13 },
          { name: "Tue", value: 15 },
          { name: "Wed", value: 12 },
          { name: "Thu", value: 17 },
          { name: "Fri", value: 19 },
          { name: "Sat", value: 21 },
          { name: "Sun", value: 18 },
        ],
        bounceRate: [
          { name: "Mon", value: 22 },
          { name: "Tue", value: 25 },
          { name: "Wed", value: 19 },
          { name: "Thu", value: 27 },
          { name: "Fri", value: 23 },
          { name: "Sat", value: 21 },
          { name: "Sun", value: 24 },
        ],
        ageGroups: [
          { name: "0-17", value: 150 },
          { name: "18-25", value: 400 },
          { name: "26-35", value: 580 },
          { name: "36-50", value: 390 },
          { name: "51+", value: 310 },
        ],
        gender: [
          { name: "Male", value: 1420 },
          { name: "Female", value: 1380 },
          { name: "Other", value: 100 },
        ],
      },
    },
    artifacts: {
      engagement: [
        { name: "Mon", value: 14800 },
        { name: "Tue", value: 10200 },
        { name: "Wed", value: 18200 },
        { name: "Thu", value: 12200 },
        { name: "Fri", value: 21200 },
        { name: "Sat", value: 26200 },
        { name: "Sun", value: 23200 },
      ],
      mostViewed: [
        { name: "Egyptian Mummy", views: 9820 },
        { name: "Dinosaur Fossil", views: 8630 },
        { name: "Renaissance Painting", views: 7580 },
        { name: "Ancient Pottery", views: 6720 },
        { name: "Medieval Armor", views: 6190 },
      ],
      dwellTime: [
        { name: "Egyptian Mummy", time: 270 },
        { name: "Dinosaur Fossil", time: 240 },
        { name: "Renaissance Painting", time: 215 },
        { name: "Ancient Pottery", time: 190 },
        { name: "Medieval Armor", time: 175 },
      ],
      categories: [
        { name: "Ancient", value: 540, color: "#FF6384" },
        { name: "Medieval", value: 390, color: "#36A2EB" },
        { name: "Renaissance", value: 340, color: "#FFCE56" },
        { name: "Modern", value: 290, color: "#4BC0C0" },
        { name: "Contemporary", value: 240, color: "#9966FF" },
      ],
      searched: [
        { name: "Dinosaur Fossil", searches: 205 },
        { name: "Egyptian Mummy", searches: 180 },
        { name: "Medieval Armor", searches: 155 },
        { name: "Renaissance Painting", searches: 133 },
        { name: "Ancient Pottery", searches: 120 },
      ],
    },
    locations: {
      countries: [
        { name: "India", value: 51, color: "#FF6B35" },
        { name: "USA", value: 17, color: "#004E89" },
        { name: "UK", value: 12, color: "#1A659E" },
        { name: "Germany", value: 12, color: "#028090" },
        { name: "Japan", value: 8, color: "#F18F01" },
      ],
      indianStates: [
        { name: "Maharashtra", visitors: 3200 },
        { name: "Delhi", visitors: 2800 },
        { name: "Karnataka", visitors: 2300 },
        { name: "Tamil Nadu", visitors: 1950 },
        { name: "Gujarat", visitors: 1750 },
        { name: "Rajasthan", visitors: 1550 },
        { name: "West Bengal", visitors: 1450 },
        { name: "Uttar Pradesh", visitors: 1300 },
      ],
    },
    revenue: {
      total: 2920000,
      breakdown: {
        tickets: 2482000,
        other: 438000,
      },
    },
    bookings: {
      stats: {
        totalBookings: 650,
        peakHour: "14:00",
        cancellations: 32,
        completionRate: 95,
      },
      chartData: [
        { name: "Mon", bookings: 110, cancellations: 7 },
        { name: "Tue", bookings: 130, cancellations: 4 },
        { name: "Wed", bookings: 115, cancellations: 9 },
        { name: "Thu", bookings: 145, cancellations: 6 },
        { name: "Fri", bookings: 160, cancellations: 11 },
        { name: "Sat", bookings: 185, cancellations: 15 },
        { name: "Sun", bookings: 175, cancellations: 13 },
      ],
    },
    chat: {
      conversations: [
        { name: "Mon", value: 52 },
        { name: "Tue", value: 67 },
        { name: "Wed", value: 60 },
        { name: "Thu", value: 74 },
        { name: "Fri", value: 82 },
        { name: "Sat", value: 97 },
        { name: "Sun", value: 90 },
      ],
      length: [
        { name: "Mon", value: 8 },
        { name: "Tue", value: 10 },
        { name: "Wed", value: 7 },
        { name: "Thu", value: 12 },
        { name: "Fri", value: 9 },
        { name: "Sat", value: 11 },
        { name: "Sun", value: 10 },
      ],
      satisfaction: [
        { name: "Very Satisfied", value: 52, color: "#4BC0C0" },
        { name: "Satisfied", value: 36, color: "#36A2EB" },
        { name: "Neutral", value: 8, color: "#FFCE56" },
        { name: "Dissatisfied", value: 4, color: "#FF6384" },
      ],
      topics: [
        { name: "Ticket Prices", count: 57 },
        { name: "Exhibit Info", count: 49 },
        { name: "Opening Hours", count: 42 },
        { name: "Directions", count: 37 },
        { name: "Accessibility", count: 32 },
      ],
    },
  },
  "22-05-2025": {
    visitors: {
      daily: {
        activeUsers: [
          { name: "Mon", value: 1200 },
          { name: "Tue", value: 1350 },
          { name: "Wed", value: 1180 },
          { name: "Thu", value: 1420 },
          { name: "Fri", value: 1650 },
          { name: "Sat", value: 1890 },
          { name: "Sun", value: 1720 },
        ],
        userTypes: [
          { name: "New", value: 800, color: "#FF6384" },
          { name: "Returning", value: 550, color: "#36A2EB" },
        ],
        sessionDuration: [
          { name: "Mon", value: 10 },
          { name: "Tue", value: 12 },
          { name: "Wed", value: 9 },
          { name: "Thu", value: 14 },
          { name: "Fri", value: 16 },
          { name: "Sat", value: 18 },
          { name: "Sun", value: 15 },
        ],
        bounceRate: [
          { name: "Mon", value: 25 },
          { name: "Tue", value: 28 },
          { name: "Wed", value: 22 },
          { name: "Thu", value: 30 },
          { name: "Fri", value: 26 },
          { name: "Sat", value: 24 },
          { name: "Sun", value: 27 },
        ],
        ageGroups: [
          { name: "0-17", value: 120 },
          { name: "18-25", value: 340 },
          { name: "26-35", value: 500 },
          { name: "36-50", value: 330 },
          { name: "51+", value: 260 },
        ],
        gender: [
          { name: "Male", value: 1200 },
          { name: "Female", value: 1150 },
          { name: "Other", value: 80 },
        ],
      },
    },
    artifacts: {
      engagement: [
        { name: "Mon", value: 12500 },
        { name: "Tue", value: 8300 },
        { name: "Wed", value: 15600 },
        { name: "Thu", value: 9800 },
        { name: "Fri", value: 18200 },
        { name: "Sat", value: 22400 },
        { name: "Sun", value: 19700 },
      ],
      mostViewed: [
        { name: "Egyptian Mummy", views: 8420 },
        { name: "Dinosaur Fossil", views: 7230 },
        { name: "Renaissance Painting", views: 6180 },
        { name: "Ancient Pottery", views: 5420 },
        { name: "Medieval Armor", views: 4890 },
      ],
      dwellTime: [
        { name: "Egyptian Mummy", time: 240 },
        { name: "Dinosaur Fossil", time: 210 },
        { name: "Renaissance Painting", time: 185 },
        { name: "Ancient Pottery", time: 160 },
        { name: "Medieval Armor", time: 145 },
      ],
      categories: [
        { name: "Ancient", value: 450, color: "#FF6384" },
        { name: "Medieval", value: 320, color: "#36A2EB" },
        { name: "Renaissance", value: 280, color: "#FFCE56" },
        { name: "Modern", value: 230, color: "#4BC0C0" },
        { name: "Contemporary", value: 180, color: "#9966FF" },
      ],
      searched: [
        { name: "Dinosaur Fossil", searches: 170 },
        { name: "Egyptian Mummy", searches: 145 },
        { name: "Medieval Armor", searches: 120 },
        { name: "Renaissance Painting", searches: 98 },
        { name: "Ancient Pottery", searches: 85 },
      ],
    },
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
    revenue: {
      total: 2340000,
      breakdown: {
        tickets: 1989000,
        other: 351000,
      },
    },
    bookings: {
      stats: {
        totalBookings: 520,
        peakHour: "11:00",
        cancellations: 42,
        completionRate: 88,
      },
      chartData: [
        { name: "Mon", bookings: 90, cancellations: 12 },
        { name: "Tue", bookings: 110, cancellations: 8 },
        { name: "Wed", bookings: 95, cancellations: 15 },
        { name: "Thu", bookings: 125, cancellations: 10 },
        { name: "Fri", bookings: 140, cancellations: 18 },
        { name: "Sat", bookings: 165, cancellations: 22 },
        { name: "Sun", bookings: 155, cancellations: 20 },
      ],
    },
    chat: {
      conversations: [
        { name: "Mon", value: 40 },
        { name: "Tue", value: 55 },
        { name: "Wed", value: 48 },
        { name: "Thu", value: 62 },
        { name: "Fri", value: 70 },
        { name: "Sat", value: 85 },
        { name: "Sun", value: 78 },
      ],
      length: [
        { name: "Mon", value: 7 },
        { name: "Tue", value: 9 },
        { name: "Wed", value: 6 },
        { name: "Thu", value: 11 },
        { name: "Fri", value: 8 },
        { name: "Sat", value: 10 },
        { name: "Sun", value: 9 },
      ],
      satisfaction: [
        { name: "Very Satisfied", value: 40, color: "#4BC0C0" },
        { name: "Satisfied", value: 30, color: "#36A2EB" },
        { name: "Neutral", value: 15, color: "#FFCE56" },
        { name: "Dissatisfied", value: 8, color: "#FF6384" },
      ],
      topics: [
        { name: "Ticket Prices", count: 45 },
        { name: "Exhibit Info", count: 38 },
        { name: "Opening Hours", count: 32 },
        { name: "Directions", count: 28 },
        { name: "Accessibility", count: 22 },
      ],
    },
  },
  "23-05-2025": {
    "visitors": {
      "daily": {
        "activeUsers": [
          { "name": "Mon", "value": 1150 },
          { "name": "Tue", "value": 1280 },
          { "name": "Wed", "value": 1100 },
          { "name": "Thu", "value": 1380 },
          { "name": "Fri", "value": 1520 },
          { "name": "Sat", "value": 1780 },
          { "name": "Sun", "value": 1650 }
        ],
        "userTypes": [
          { "name": "New", "value": 750, "color": "#FF6384" },
          { "name": "Returning", "value": 520, "color": "#36A2EB" }
        ],
        "sessionDuration": [
          { "name": "Mon", "value": 9 },
          { "name": "Tue", "value": 11 },
          { "name": "Wed", "value": 8 },
          { "name": "Thu", "value": 13 },
          { "name": "Fri", "value": 15 },
          { "name": "Sat", "value": 17 },
          { "name": "Sun", "value": 14 }
        ],
        "bounceRate": [
          { "name": "Mon", "value": 28 },
          { "name": "Tue", "value": 31 },
          { "name": "Wed", "value": 25 },
          { "name": "Thu", "value": 33 },
          { "name": "Fri", "value": 29 },
          { "name": "Sat", "value": 27 },
          { "name": "Sun", "value": 30 }
        ],
        "ageGroups": [
          { "name": "0-17", "value": 110 },
          { "name": "18-25", "value": 320 },
          { "name": "26-35", "value": 470 },
          { "name": "36-50", "value": 300 },
          { "name": "51+", "value": 230 }
        ],
        "gender": [
          { "name": "Male", "value": 1080 },
          { "name": "Female", "value": 1020 },
          { "name": "Other", "value": 65 }
        ]
      }
    },
    "artifacts": {
      "engagement": [
        { "name": "Mon", "value": 11200 },
        { "name": "Tue", "value": 7800 },
        { "name": "Wed", "value": 14200 },
        { "name": "Thu", "value": 8500 },
        { "name": "Fri", "value": 16800 },
        { "name": "Sat", "value": 20800 },
        { "name": "Sun", "value": 18200 }
      ],
      "mostViewed": [
        { "name": "Egyptian Mummy", "views": 7820 },
        { "name": "Dinosaur Fossil", "views": 6630 },
        { "name": "Renaissance Painting", "views": 5580 },
        { "name": "Ancient Pottery", "views": 4820 },
        { "name": "Medieval Armor", "views": 4290 }
      ],
      "dwellTime": [
        { "name": "Egyptian Mummy", "time": 220 },
        { "name": "Dinosaur Fossil", "time": 190 },
        { "name": "Renaissance Painting", "time": 165 },
        { "name": "Ancient Pottery", "time": 140 },
        { "name": "Medieval Armor", "time": 125 }
      ],
      "categories": [
        { "name": "Ancient", "value": 410, "color": "#FF6384" },
        { "name": "Medieval", "value": 290, "color": "#36A2EB" },
        { "name": "Renaissance", "value": 250, "color": "#FFCE56" },
        { "name": "Modern", "value": 200, "color": "#4BC0C0" },
        { "name": "Contemporary", "value": 150, "color": "#9966FF" }
      ],
      "searched": [
        { "name": "Dinosaur Fossil", "searches": 150 },
        { "name": "Egyptian Mummy", "searches": 125 },
        { "name": "Medieval Armor", "searches": 100 },
        { "name": "Renaissance Painting", "searches": 78 },
        { "name": "Ancient Pottery", "searches": 65 }
      ]
    },
    "locations": {
      "countries": [
        { "name": "India", "value": 40, "color": "#FF6B35" },
        { "name": "USA", "value": 24, "color": "#004E89" },
        { "name": "UK", "value": 18, "color": "#1A659E" },
        { "name": "Germany", "value": 11, "color": "#028090" },
        { "name": "Japan", "value": 7, "color": "#F18F01" }
      ],
      "indianStates": [
        { "name": "Maharashtra", "visitors": 2500 },
        { "name": "Delhi", "visitors": 2100 },
        { "name": "Karnataka", "visitors": 1700 },
        { "name": "Tamil Nadu", "visitors": 1400 },
        { "name": "Gujarat", "visitors": 1200 },
        { "name": "Rajasthan", "visitors": 1000 },
        { "name": "West Bengal", "visitors": 900 },
        { "name": "Uttar Pradesh", "visitors": 750 }
      ]
    },
    "revenue": {
      "total": 2040000,
      "breakdown": {
        "tickets": 1734000,
        "other": 306000
      }
    },
    "bookings": {
      "stats": {
        "totalBookings": 460,
        "peakHour": "10:00",
        "cancellations": 38,
        "completionRate": 87
      },
      "chartData": [
        { "name": "Mon", "bookings": 80, "cancellations": 12 },
        { "name": "Tue", "bookings": 95, "cancellations": 7 },
        { "name": "Wed", "bookings": 85, "cancellations": 14 },
        { "name": "Thu", "bookings": 110, "cancellations": 9 },
        { "name": "Fri", "bookings": 125, "cancellations": 16 },
        { "name": "Sat", "bookings": 150, "cancellations": 20 },
        { "name": "Sun", "bookings": 140, "cancellations": 18 }
      ]
    },
    "chat": {
      "conversations": [
        { "name": "Mon", "value": 32 },
        { "name": "Tue", "value": 47 },
        { "name": "Wed", "value": 40 },
        { "name": "Thu", "value": 54 },
        { "name": "Fri", "value": 62 },
        { "name": "Sat", "value": 75 },
        { "name": "Sun", "value": 68 }
      ],
      "length": [
        { "name": "Mon", "value": 6 },
        { "name": "Tue", "value": 8 },
        { "name": "Wed", "value": 5 },
        { "name": "Thu", "value": 9 },
        { "name": "Fri", "value": 7 },
        { "name": "Sat", "value": 8 },
        { "name": "Sun", "value": 7 }
      ],
      "satisfaction": [
        { "name": "Very Satisfied", "value": 32, "color": "#4BC0C0" },
        { "name": "Satisfied", "value": 25, "color": "#36A2EB" },
        { "name": "Neutral", "value": 20, "color": "#FFCE56" },
        { "name": "Dissatisfied", "value": 12, "color": "#FF6384" }
      ],
      "topics": [
        { "name": "Ticket Prices", "count": 35 },
        { "name": "Exhibit Info", "count": 28 },
        { "name": "Opening Hours", "count": 25 },
        { "name": "Directions", "count": 22 },
        { "name": "Accessibility", "count": 18 }
      ]
    }
  },
  "24-05-2025": {
    "visitors": {
      "daily": {
        "activeUsers": [
          { "name": "Mon", "value": 1180 },
          { "name": "Tue", "value": 1300 },
          { "name": "Wed", "value": 1120 },
          { "name": "Thu", "value": 1400 },
          { "name": "Fri", "value": 1550 },
          { "name": "Sat", "value": 1800 },
          { "name": "Sun", "value": 1680 }
        ],
        "userTypes": [
          { "name": "New", "value": 760, "color": "#FF6384" },
          { "name": "Returning", "value": 530, "color": "#36A2EB" }
        ],
        "sessionDuration": [
          { "name": "Mon", "value": 10 },
          { "name": "Tue", "value": 12 },
          { "name": "Wed", "value": 9 },
          { "name": "Thu", "value": 14 },
          { "name": "Fri", "value": 16 },
          { "name": "Sat", "value": 18 },
          { "name": "Sun", "value": 15 }
        ],
        "bounceRate": [
          { "name": "Mon", "value": 27 },
          { "name": "Tue", "value": 30 },
          { "name": "Wed", "value": 26 },
          { "name": "Thu", "value": 32 },
          { "name": "Fri", "value": 28 },
          { "name": "Sat", "value": 26 },
          { "name": "Sun", "value": 29 }
        ],
        "ageGroups": [
          { "name": "0-17", "value": 115 },
          { "name": "18-25", "value": 330 },
          { "name": "26-35", "value": 480 },
          { "name": "36-50", "value": 310 },
          { "name": "51+", "value": 240 }
        ],
        "gender": [
          { "name": "Male", "value": 1100 },
          { "name": "Female", "value": 1040 },
          { "name": "Other", "value": 70 }
        ]
      }
    },
    "artifacts": {
      "engagement": [
        { "name": "Mon", "value": 11500 },
        { "name": "Tue", "value": 8000 },
        { "name": "Wed", "value": 14500 },
        { "name": "Thu", "value": 8700 },
        { "name": "Fri", "value": 17000 },
        { "name": "Sat", "value": 21000 },
        { "name": "Sun", "value": 18500 }
      ],
      "mostViewed": [
        { "name": "Egyptian Mummy", "views": 7900 },
        { "name": "Dinosaur Fossil", "views": 6700 },
        { "name": "Renaissance Painting", "views": 5650 },
        { "name": "Ancient Pottery", "views": 4880 },
        { "name": "Medieval Armor", "views": 4350 }
      ],
      "dwellTime": [
        { "name": "Egyptian Mummy", "time": 225 },
        { "name": "Dinosaur Fossil", "time": 195 },
        { "name": "Renaissance Painting", "time": 170 },
        { "name": "Ancient Pottery", "time": 145 },
        { "name": "Medieval Armor", "time": 130 }
      ],
      "categories": [
        { "name": "Ancient", "value": 420, "color": "#FF6384" },
        { "name": "Medieval", "value": 295, "color": "#36A2EB" },
        { "name": "Renaissance", "value": 255, "color": "#FFCE56" },
        { "name": "Modern", "value": 205, "color": "#4BC0C0" },
        { "name": "Contemporary", "value": 155, "color": "#9966FF" }
      ],
      "searched": [
        { "name": "Dinosaur Fossil", "searches": 155 },
        { "name": "Egyptian Mummy", "searches": 130 },
        { "name": "Medieval Armor", "searches": 105 },
        { "name": "Renaissance Painting", "searches": 80 },
        { "name": "Ancient Pottery", "searches": 70 }
      ]
    },
    "locations": {
      "countries": [
        { "name": "India", "value": 42, "color": "#FF6B35" },
        { "name": "USA", "value": 25, "color": "#004E89" },
        { "name": "UK", "value": 19, "color": "#1A659E" },
        { "name": "Germany", "value": 12, "color": "#028090" },
        { "name": "Japan", "value": 8, "color": "#F18F01" }
      ],
      "indianStates": [
        { "name": "Maharashtra", "visitors": 2550 },
        { "name": "Delhi", "visitors": 2150 },
        { "name": "Karnataka", "visitors": 1750 },
        { "name": "Tamil Nadu", "visitors": 1450 },
        { "name": "Gujarat", "visitors": 1250 },
        { "name": "Rajasthan", "visitors": 1050 },
        { "name": "West Bengal", "visitors": 950 },
        { "name": "Uttar Pradesh", "visitors": 800 }
      ]
    },
    "revenue": {
      "total": 2060000,
      "breakdown": {
        "tickets": 1750000,
        "other": 310000
      }
    },
    "bookings": {
      "stats": {
        "totalBookings": 470,
        "peakHour": "10:00",
        "cancellations": 40,
        "completionRate": 86
      },
      "chartData": [
        { "name": "Mon", "bookings": 82, "cancellations": 13 },
        { "name": "Tue", "bookings": 97, "cancellations": 8 },
        { "name": "Wed", "bookings": 87, "cancellations": 15 },
        { "name": "Thu", "bookings": 112, "cancellations": 10 },
        { "name": "Fri", "bookings": 127, "cancellations": 17 },
        { "name": "Sat", "bookings": 152, "cancellations": 21 },
        { "name": "Sun", "bookings": 142, "cancellations": 19 }
      ]
    },
    "chat": {
      "conversations": [
        { "name": "Mon", "value": 34 },
        { "name": "Tue", "value": 49 },
        { "name": "Wed", "value": 42 },
        { "name": "Thu", "value": 56 },
        { "name": "Fri", "value": 64 },
        { "name": "Sat", "value": 77 },
        { "name": "Sun", "value": 70 }
      ],
      "length": [
        { "name": "Mon", "value": 7 },
        { "name": "Tue", "value": 9 },
        { "name": "Wed", "value": 6 },
        { "name": "Thu", "value": 10 },
        { "name": "Fri", "value": 8 },
        { "name": "Sat", "value": 9 },
        { "name": "Sun", "value": 8 }
      ],
      "satisfaction": [
        { "name": "Very Satisfied", "value": 33, "color": "#4BC0C0" },
        { "name": "Satisfied", "value": 26, "color": "#36A2EB" },
        { "name": "Neutral", "value": 21, "color": "#FFCE56" },
        { "name": "Dissatisfied", "value": 13, "color": "#FF6384" }
      ],
      "topics": [
        { "name": "Ticket Prices", "count": 36 },
        { "name": "Exhibit Info", "count": 29 },
        { "name": "Opening Hours", "count": 26 },
        { "name": "Directions", "count": 23 },
        { "name": "Accessibility", "count": 19 }
      ]
    }
  },
  "25-05-2025": {
    "visitors": {
      "daily": {
        "activeUsers": [
          { "name": "Mon", "value": 1200 },
          { "name": "Tue", "value": 1320 },
          { "name": "Wed", "value": 1140 },
          { "name": "Thu", "value": 1420 },
          { "name": "Fri", "value": 1570 },
          { "name": "Sat", "value": 1820 },
          { "name": "Sun", "value": 1700 }
        ],
        "userTypes": [
          { "name": "New", "value": 770, "color": "#FF6384" },
          { "name": "Returning", "value": 540, "color": "#36A2EB" }
        ],
        "sessionDuration": [
          { "name": "Mon", "value": 11 },
          { "name": "Tue", "value": 13 },
          { "name": "Wed", "value": 10 },
          { "name": "Thu", "value": 15 },
          { "name": "Fri", "value": 17 },
          { "name": "Sat", "value": 19 },
          { "name": "Sun", "value": 16 }
        ],
        "bounceRate": [
          { "name": "Mon", "value": 26 },
          { "name": "Tue", "value": 29 },
          { "name": "Wed", "value": 27 },
          { "name": "Thu", "value": 31 },
          { "name": "Fri", "value": 27 },
          { "name": "Sat", "value": 25 },
          { "name": "Sun", "value": 28 }
        ],
        "ageGroups": [
          { "name": "0-17", "value": 120 },
          { "name": "18-25", "value": 340 },
          { "name": "26-35", "value": 490 },
          { "name": "36-50", "value": 320 },
          { "name": "51+", "value": 250 }
        ],
        "gender": [
          { "name": "Male", "value": 1120 },
          { "name": "Female", "value": 1060 },
          { "name": "Other", "value": 75 }
        ]
      }
    },
    "artifacts": {
      "engagement": [
        { "name": "Mon", "value": 11800 },
        { "name": "Tue", "value": 8200 },
        { "name": "Wed", "value": 14800 },
        { "name": "Thu", "value": 8900 },
        { "name": "Fri", "value": 17200 },
        { "name": "Sat", "value": 21200 },
        { "name": "Sun", "value": 18800 }
      ],
      "mostViewed": [
        { "name": "Egyptian Mummy", "views": 8000 },
        { "name": "Dinosaur Fossil", "views": 6800 },
        { "name": "Renaissance Painting", "views": 5700 },
        { "name": "Ancient Pottery", "views": 4940 },
        { "name": "Medieval Armor", "views": 4400 }
      ],
      "dwellTime": [
        { "name": "Egyptian Mummy", "time": 230 },
        { "name": "Dinosaur Fossil", "time": 200 },
        { "name": "Renaissance Painting", "time": 175 },
        { "name": "Ancient Pottery", "time": 150 },
        { "name": "Medieval Armor", "time": 135 }
      ],
      "categories": [
        { "name": "Ancient", "value": 430, "color": "#FF6384" },
        { "name": "Medieval", "value": 300, "color": "#36A2EB" },
        { "name": "Renaissance", "value": 260, "color": "#FFCE56" },
        { "name": "Modern", "value": 210, "color": "#4BC0C0" },
        { "name": "Contemporary", "value": 160, "color": "#9966FF" }
      ],
      "searched": [
        { "name": "Dinosaur Fossil", "searches": 160 },
        { "name": "Egyptian Mummy", "searches": 135 },
        { "name": "Medieval Armor", "searches": 110 },
        { "name": "Renaissance Painting", "searches": 82 },
        { "name": "Ancient Pottery", "searches": 75 }
      ]
    },
    "locations": {
      "countries": [
        { "name": "India", "value": 44, "color": "#FF6B35" },
        { "name": "USA", "value": 26, "color": "#004E89" },
        { "name": "UK", "value": 20, "color": "#1A659E" },
        { "name": "Germany", "value": 13, "color": "#028090" },
        { "name": "Japan", "value": 9, "color": "#F18F01" }
      ],
      "indianStates": [
        { "name": "Maharashtra", "visitors": 2600 },
        { "name": "Delhi", "visitors": 2200 },
        { "name": "Karnataka", "visitors": 1800 },
        { "name": "Tamil Nadu", "visitors": 1500 },
        { "name": "Gujarat", "visitors": 1300 },
        { "name": "Rajasthan", "visitors": 1100 },
        { "name": "West Bengal", "visitors": 1000 },
        { "name": "Uttar Pradesh", "visitors": 850 }
      ]
    },
    "revenue": {
      "total": 2080000,
      "breakdown": {
        "tickets": 1766000,
        "other": 314000
      }
    },
    "bookings": {
      "stats": {
        "totalBookings": 480,
        "peakHour": "10:00",
        "cancellations": 42,
        "completionRate": 85
      },
      "chartData": [
        { "name": "Mon", "bookings": 84, "cancellations": 14 },
        { "name": "Tue", "bookings": 99, "cancellations": 9 },
        { "name": "Wed", "bookings": 89, "cancellations": 16 },
        { "name": "Thu", "bookings": 114, "cancellations": 11 },
        { "name": "Fri", "bookings": 129, "cancellations": 18 },
        { "name": "Sat", "bookings": 154, "cancellations": 22 },
        { "name": "Sun", "bookings": 144, "cancellations": 20 }
      ]
    },
    "chat": {
      "conversations": [
        { "name": "Mon", "value": 36 },
        { "name": "Tue", "value": 51 },
        { "name": "Wed", "value": 44 },
        { "name": "Thu", "value": 58 },
        { "name": "Fri", "value": 66 },
        { "name": "Sat", "value": 79 },
        { "name": "Sun", "value": 72 }
      ],
      "length": [
        { "name": "Mon", "value": 8 },
        { "name": "Tue", "value": 10 },
        { "name": "Wed", "value": 7 },
        { "name": "Thu", "value": 11 },
        { "name": "Fri", "value": 9 },
        { "name": "Sat", "value": 10 },
        { "name": "Sun", "value": 9 }
      ],
      "satisfaction": [
        { "name": "Very Satisfied", "value": 34, "color": "#4BC0C0" },
        { "name": "Satisfied", "value": 27, "color": "#36A2EB" },
        { "name": "Neutral", "value": 22, "color": "#FFCE56" },
        { "name": "Dissatisfied", "value": 14, "color": "#FF6384" }
      ],
      "topics": [
        { "name": "Ticket Prices", "count": 37 },
        { "name": "Exhibit Info", "count": 30 },
        { "name": "Opening Hours", "count": 27 },
        { "name": "Directions", "count": 24 },
        { "name": "Accessibility", "count": 20 }
      ]
    }
  },
  "26-05-2025": {
    "visitors": {
      "daily": {
        "activeUsers": [
          { "name": "Mon", "value": 1220 },
          { "name": "Tue", "value": 1340 },
          { "name": "Wed", "value": 1160 },
          { "name": "Thu", "value": 1440 },
          { "name": "Fri", "value": 1590 },
          { "name": "Sat", "value": 1840 },
          { "name": "Sun", "value": 1720 }
        ],
        "userTypes": [
          { "name": "New", "value": 780, "color": "#FF6384" },
          { "name": "Returning", "value": 550, "color": "#36A2EB" }
        ],
        "sessionDuration": [
          { "name": "Mon", "value": 12 },
          { "name": "Tue", "value": 14 },
          { "name": "Wed", "value": 11 },
          { "name": "Thu", "value": 16 },
          { "name": "Fri", "value": 18 },
          { "name": "Sat", "value": 20 },
          { "name": "Sun", "value": 17 }
        ],
        "bounceRate": [
          { "name": "Mon", "value": 25 },
          { "name": "Tue", "value": 28 },
          { "name": "Wed", "value": 28 },
          { "name": "Thu", "value": 30 },
          { "name": "Fri", "value": 26 },
          { "name": "Sat", "value": 24 },
          { "name": "Sun", "value": 27 }
        ],
        "ageGroups": [
          { "name": "0-17", "value": 125 },
          { "name": "18-25", "value": 350 },
          { "name": "26-35", "value": 500 },
          { "name": "36-50", "value": 330 },
          { "name": "51+", "value": 260 }
        ],
        "gender": [
          { "name": "Male", "value": 1140 },
          { "name": "Female", "value": 1080 },
          { "name": "Other", "value": 80 }
        ]
      }
    },
    "artifacts": {
      "engagement": [
        { "name": "Mon", "value": 12100 },
        { "name": "Tue", "value": 8400 },
        { "name": "Wed", "value": 15100 },
        { "name": "Thu", "value": 9100 },
        { "name": "Fri", "value": 17500 },
        { "name": "Sat", "value": 21500 },
        { "name": "Sun", "value": 19100 }
      ],
      "mostViewed": [
        { "name": "Egyptian Mummy", "views": 8100 },
        { "name": "Dinosaur Fossil", "views": 6900 },
        { "name": "Renaissance Painting", "views": 5750 },
        { "name": "Ancient Pottery", "views": 5000 },
        { "name": "Medieval Armor", "views": 4450 }
      ],
      "dwellTime": [
        { "name": "Egyptian Mummy", "time": 235 },
        { "name": "Dinosaur Fossil", "time": 205 },
        { "name": "Renaissance Painting", "time": 180 },
        { "name": "Ancient Pottery", "time": 155 },
        { "name": "Medieval Armor", "time": 140 }
      ],
      "categories": [
        { "name": "Ancient", "value": 440, "color": "#FF6384" },
        { "name": "Medieval", "value": 305, "color": "#36A2EB" },
        { "name": "Renaissance", "value": 265, "color": "#FFCE56" },
        { "name": "Modern", "value": 215, "color": "#4BC0C0" },
        { "name": "Contemporary", "value": 165, "color": "#9966FF" }
      ],
      "searched": [
        { "name": "Dinosaur Fossil", "searches": 165 },
        { "name": "Egyptian Mummy", "searches": 140 },
        { "name": "Medieval Armor", "searches": 115 },
        { "name": "Renaissance Painting", "searches": 84 },
        { "name": "Ancient Pottery", "searches": 80 }
      ]
    },
    "locations": {
      "countries": [
        { "name": "India", "value": 46, "color": "#FF6B35" },
        { "name": "USA", "value": 27, "color": "#004E89" },
        { "name": "UK", "value": 21, "color": "#1A659E" },
        { "name": "Germany", "value": 14, "color": "#028090" },
        { "name": "Japan", "value": 10, "color": "#F18F01" }
      ],
      "indianStates": [
        { "name": "Maharashtra", "visitors": 2650 },
        { "name": "Delhi", "visitors": 2250 },
        { "name": "Karnataka", "visitors": 1850 },
        { "name": "Tamil Nadu", "visitors": 1550 },
        { "name": "Gujarat", "visitors": 1350 },
        { "name": "Rajasthan", "visitors": 1150 },
        { "name": "West Bengal", "visitors": 1050 },
        { "name": "Uttar Pradesh", "visitors": 900 }
      ]
    },
    "revenue": {
      "total": 2100000,
      "breakdown": {
        "tickets": 1782000,
        "other": 318000
      }
    },
    "bookings": {
      "stats": {
        "totalBookings": 490,
        "peakHour": "10:00",
        "cancellations": 44,
        "completionRate": 84
      },
      "chartData": [
        { "name": "Mon", "bookings": 86, "cancellations": 15 },
        { "name": "Tue", "bookings": 101, "cancellations": 10 },
        { "name": "Wed", "bookings": 91, "cancellations": 17 },
        { "name": "Thu", "bookings": 116, "cancellations": 12 },
        { "name": "Fri", "bookings": 131, "cancellations": 19 },
        { "name": "Sat", "bookings": 156, "cancellations": 23 },
        { "name": "Sun", "bookings": 146, "cancellations": 21 }
      ]
    },
    "chat": {
      "conversations": [
        { "name": "Mon", "value": 38 },
        { "name": "Tue", "value": 53 },
        { "name": "Wed", "value": 46 },
        { "name": "Thu", "value": 60 },
        { "name": "Fri", "value": 68 },
        { "name": "Sat", "value": 81 },
        { "name": "Sun", "value": 74 }
      ],
      "length": [
        { "name": "Mon", "value": 9 },
        { "name": "Tue", "value": 11 },
        { "name": "Wed", "value": 8 },
        { "name": "Thu", "value": 12 },
        { "name": "Fri", "value": 10 },
        { "name": "Sat", "value": 11 },
        { "name": "Sun", "value": 10 }
      ],
      "satisfaction": [
        { "name": "Very Satisfied", "value": 35, "color": "#4BC0C0" },
        { "name": "Satisfied", "value": 28, "color": "#36A2EB" },
        { "name": "Neutral", "value": 23, "color": "#FFCE56" },
        { "name": "Dissatisfied", "value": 15, "color": "#FF6384" }
      ],
      "topics": [
        { "name": "Ticket Prices", "count": 38 },
        { "name": "Exhibit Info", "count": 31 },
        { "name": "Opening Hours", "count": 28 },
        { "name": "Directions", "count": 25 },
        { "name": "Accessibility", "count": 21 }
      ]
    },
  },
}

const sampleCalendarData: CalendarData = {
  "25-04-2025": 15,
  "26-04-2025": 18,
  "27-04-2025": 12,
  "28-04-2025": 22,
  "29-04-2025": 19,
  "30-04-2025": 25,
  "01-05-2025": 28,
  "02-05-2025": 31,
  "03-05-2025": 24,
  "04-05-2025": 17,
  "05-05-2025": 20,
  "06-05-2025": 26,
  "07-05-2025": 23,
  "08-05-2025": 29,
  "09-05-2025": 32,
  "10-05-2025": 27,
  "11-05-2025": 21,
  "12-05-2025": 24,
  "13-05-2025": 30,
  "14-05-2025": 26,
  "15-05-2025": 19,
  "16-05-2025": 22,
  "17-05-2025": 28,
  "18-05-2025": 25,
  "19-05-2025": 33,
  "20-05-2025": 29,
  "21-05-2025": 16,
  "22-05-2025": 21,
  "23-05-2025": 27,
  "24-05-2025": 24,
  "25-05-2025": 18,
}

// Data loading functions
export async function loadMuseumData(): Promise<MuseumData> {
  try {
    // In a real app, this would fetch from your API
    // const response = await fetch('/api/museum-data')
    // return await response.json()

    // For now, return sample data
    return sampleMuseumData
  } catch (error) {
    console.error("Error loading museum data:", error)
    return sampleMuseumData
  }
}

export async function loadCalendarData(): Promise<CalendarData> {
  try {
    // In a real app, this would fetch from your API
    // const response = await fetch('/api/calendar-data')
    // return await response.json()

    // For now, return sample data
    return sampleCalendarData
  } catch (error) {
    console.error("Error loading calendar data:", error)
    return sampleCalendarData
  }
}

// Get available dates from museum data
export function getAvailableDates(data: MuseumData): string[] {
  return Object.keys(data).sort((a, b) => {
    // Sort dates in descending order (newest first)
    const [dayA, monthA, yearA] = a.split("-").map(Number)
    const [dayB, monthB, yearB] = b.split("-").map(Number)
    const dateA = new Date(yearA, monthA - 1, dayA)
    const dateB = new Date(yearB, monthB - 1, dayB)
    return dateB.getTime() - dateA.getTime()
  })
}

// Get current date data or most recent available
export function getCurrentDateData(data: MuseumData, selectedDate?: string): MuseumData[string] | null {
  if (selectedDate && data[selectedDate]) {
    return data[selectedDate]
  }

  // Get the most recent date available
  const dates = getAvailableDates(data)
  if (dates.length > 0) {
    return data[dates[0]]
  }

  return null
}

// Get data for specific date
export function getDataForDate(data: MuseumData, date: string): MuseumData[string] | null {
  return data[date] || null
}

// Transform calendar data for booking calendar component
export function transformCalendarData(calendarData: CalendarData): Array<{ date: string; count: number }> {
  return Object.entries(calendarData).map(([date, count]) => ({
    date,
    count,
  }))
}

// Helper function to format Indian Rupee
export function formatIndianRupee(amount: number): string {
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
  return formatter.format(amount)
}

// Helper function to format date for display
export function formatDateForDisplay(dateStr: string): string {
  const [day, month, year] = dateStr.split("-")
  const date = new Date(Number.parseInt(year), Number.parseInt(month) - 1, Number.parseInt(day))
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

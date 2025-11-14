"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { FileText, Download, Calendar, Filter } from "lucide-react"
import { formatIndianRupee, formatDateForDisplay, type MuseumData } from "@/lib/data-loader"

interface ReportGeneratorProps {
  selectedDate: string
  museumData: MuseumData
}

interface ReportConfig {
  dataTypes: string[]
  fields: string[]
  timeRange: string
  customStartDate: string
  customEndDate: string
  filters: string
  format: string
  title: string
  description: string
}

const dataTypeOptions = [
  { id: "visitors", label: "Visitor Metrics" },
  { id: "artifacts", label: "Artifact Engagement" },
  { id: "bookings", label: "Booking Data" },
  { id: "revenue", label: "Revenue Analytics" },
  { id: "chatbot", label: "Chatbot Interactions" },
  { id: "users", label: "User Management" },
  { id: "tickets", label: "Ticket Management" },
  { id: "location", label: "Visitor Locations" },
]

const fieldOptions = [
  { id: "date", label: "Date" },
  { id: "name", label: "Name" },
  { id: "email", label: "Email" },
  { id: "phone", label: "Phone" },
  { id: "amount", label: "Amount" },
  { id: "status", label: "Status" },
  { id: "views", label: "Views" },
  { id: "duration", label: "Duration" },
  { id: "location", label: "Location" },
  { id: "category", label: "Category" },
  { id: "demographics", label: "Demographics" },
  { id: "trends", label: "Trends" },
]

export function ReportGenerator({ selectedDate, museumData }: ReportGeneratorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [config, setConfig] = useState<ReportConfig>({
    dataTypes: [],
    fields: [],
    timeRange: "selected_date",
    customStartDate: "",
    customEndDate: "",
    filters: "",
    format: "pdf",
    title: `Museum Analytics Report - ${formatDateForDisplay(selectedDate)}`,
    description: "",
  })

  const handleDataTypeChange = (dataType: string, checked: boolean) => {
    setConfig((prev) => ({
      ...prev,
      dataTypes: checked ? [...prev.dataTypes, dataType] : prev.dataTypes.filter((type) => type !== dataType),
    }))
  }

  const handleFieldChange = (field: string, checked: boolean) => {
    setConfig((prev) => ({
      ...prev,
      fields: checked ? [...prev.fields, field] : prev.fields.filter((f) => f !== field),
    }))
  }

  const generateReport = async () => {
    setIsGenerating(true)

    try {
      // Generate report data based on selected date
      const reportData = generateReportDataForDate(selectedDate, museumData, config)

      // Simulate report generation delay
      await new Promise((resolve) => setTimeout(resolve, 3000))

      if (config.format === "pdf") {
        downloadPDF(reportData)
      } else {
        downloadDOCX(reportData)
      }

      setIsOpen(false)
    } catch (error) {
      console.error("Error generating report:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  const generateReportDataForDate = (date: string, data: MuseumData, config: ReportConfig) => {
    const dateData = data[date]
    if (!dateData) {
      throw new Error(`No data available for date: ${date}`)
    }

    const reportData: any = {
      metadata: {
        title: config.title,
        description: config.description,
        generatedAt: new Date().toISOString(),
        selectedDate: date,
        formattedDate: formatDateForDisplay(date),
        dataTypes: config.dataTypes,
        fields: config.fields,
        filters: config.filters,
      },
      data: {},
    }

    // Generate data based on selected types
    if (config.dataTypes.includes("visitors")) {
      reportData.data.visitors = {
        summary: {
          totalDaily: dateData.visitors.daily.activeUsers.reduce((sum, item) => sum + item.value, 0),
          newVsReturning: {
            new: dateData.visitors.daily.userTypes.find((t) => t.name === "New")?.value || 0,
            returning: dateData.visitors.daily.userTypes.find((t) => t.name === "Returning")?.value || 0,
          },
        },
        demographics: {
          gender: dateData.visitors.daily.gender,
          ageGroups: dateData.visitors.daily.ageGroups,
        },
        trends: dateData.visitors.daily.activeUsers,
        sessionMetrics: {
          averageDuration: `${dateData.visitors.daily.sessionDuration.reduce((sum, item) => sum + item.value, 0) / dateData.visitors.daily.sessionDuration.length} minutes`,
          bounceRate: `${dateData.visitors.daily.bounceRate.reduce((sum, item) => sum + item.value, 0) / dateData.visitors.daily.bounceRate.length}%`,
        },
      }
    }

    if (config.dataTypes.includes("artifacts")) {
      reportData.data.artifacts = {
        engagement: dateData.artifacts.engagement,
        mostViewed: dateData.artifacts.mostViewed,
        categories: dateData.artifacts.categories,
        dwellTime: dateData.artifacts.dwellTime,
        searchTrends: dateData.artifacts.searched,
      }
    }

    if (config.dataTypes.includes("revenue")) {
      reportData.data.revenue = {
        summary: {
          daily: dateData.revenue.total,
          weekly: dateData.revenue.total * 7,
          monthly: dateData.revenue.total * 30,
          annual: dateData.revenue.total * 365,
        },
        breakdown: {
          tickets: dateData.revenue.breakdown.tickets,
          other: dateData.revenue.breakdown.other,
        },
      }
    }

    if (config.dataTypes.includes("bookings")) {
      reportData.data.bookings = {
        summary: dateData.bookings.stats,
        trends: dateData.bookings.chartData,
      }
    }

    if (config.dataTypes.includes("chatbot")) {
      reportData.data.chatbot = {
        conversations: {
          total: dateData.chat.conversations.reduce((sum, item) => sum + item.value, 0),
          averageLength: dateData.chat.length.reduce((sum, item) => sum + item.value, 0) / dateData.chat.length.length,
          satisfactionRating: 4.2,
        },
        topics: dateData.chat.topics,
        satisfaction: dateData.chat.satisfaction,
        trends: dateData.chat.conversations,
      }
    }

    if (config.dataTypes.includes("location")) {
      reportData.data.location = dateData.locations
    }

    return reportData
  }

  const downloadPDF = (data: any) => {
    const htmlContent = generateHTMLReport(data)
    const blob = new Blob([htmlContent], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${data.metadata.title.replace(/\s+/g, "_")}_${data.metadata.selectedDate}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const downloadDOCX = (data: any) => {
    const textContent = generateTextReport(data)
    const blob = new Blob([textContent], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${data.metadata.title.replace(/\s+/g, "_")}_${data.metadata.selectedDate}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const generateHTMLReport = (data: any) => {
    let content = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>${data.metadata.title}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; line-height: 1.6; }
            .header { text-align: center; margin-bottom: 40px; border-bottom: 2px solid #333; padding-bottom: 20px; }
            .section { margin-bottom: 30px; }
            .section h2 { color: #333; border-bottom: 1px solid #ccc; padding-bottom: 10px; }
            .data-table { width: 100%; border-collapse: collapse; margin: 15px 0; }
            .data-table th, .data-table td { border: 1px solid #ddd; padding: 12px; text-align: left; }
            .data-table th { background-color: #f2f2f2; font-weight: bold; }
            .data-table tr:nth-child(even) { background-color: #f9f9f9; }
            .summary-card { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 15px 0; }
            .metric { display: inline-block; margin: 10px 20px 10px 0; }
            .metric-value { font-size: 24px; font-weight: bold; color: #007bff; }
            .metric-label { font-size: 14px; color: #666; }
            .date-highlight { background: #e8f5e8; padding: 10px; border-radius: 5px; margin: 10px 0; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>${data.metadata.title}</h1>
            <div class="date-highlight">
              <p><strong>Report Date:</strong> ${data.metadata.formattedDate}</p>
              <p><strong>Generated on:</strong> ${new Date(data.metadata.generatedAt).toLocaleDateString()}</p>
            </div>
            ${data.metadata.description ? `<p><em>${data.metadata.description}</em></p>` : ""}
          </div>
    `

    // Add sections based on selected data types
    if (data.data.visitors) {
      content += generateVisitorSection(data.data.visitors)
    }

    if (data.data.revenue) {
      content += generateRevenueSection(data.data.revenue)
    }

    if (data.data.artifacts) {
      content += generateArtifactSection(data.data.artifacts)
    }

    if (data.data.bookings) {
      content += generateBookingSection(data.data.bookings)
    }

    if (data.data.chatbot) {
      content += generateChatbotSection(data.data.chatbot)
    }

    if (data.data.location) {
      content += generateLocationSection(data.data.location)
    }

    content += `
        </body>
      </html>
    `

    return content
  }

  const generateVisitorSection = (visitors: any) => `
    <div class="section">
      <h2>Visitor Analytics</h2>
      <div class="summary-card">
        <div class="metric">
          <div class="metric-value">${visitors.summary.totalDaily.toLocaleString()}</div>
          <div class="metric-label">Daily Visitors</div>
        </div>
        <div class="metric">
          <div class="metric-value">${visitors.summary.newVsReturning.new.toLocaleString()}</div>
          <div class="metric-label">New Visitors</div>
        </div>
        <div class="metric">
          <div class="metric-value">${visitors.summary.newVsReturning.returning.toLocaleString()}</div>
          <div class="metric-label">Returning Visitors</div>
        </div>
      </div>
      
      <h3>Demographics</h3>
      <table class="data-table">
        <tr><th>Gender</th><th>Count</th></tr>
        ${visitors.demographics.gender.map((g: any) => `<tr><td>${g.name}</td><td>${g.value}</td></tr>`).join("")}
      </table>
      
      <table class="data-table">
        <tr><th>Age Group</th><th>Visitors</th></tr>
        ${visitors.demographics.ageGroups.map((a: any) => `<tr><td>${a.name}</td><td>${a.value}</td></tr>`).join("")}
      </table>
    </div>
  `

  const generateRevenueSection = (revenue: any) => `
    <div class="section">
      <h2>Revenue Analytics</h2>
      <div class="summary-card">
        <div class="metric">
          <div class="metric-value">${formatIndianRupee(revenue.summary.daily)}</div>
          <div class="metric-label">Daily Revenue</div>
        </div>
        <div class="metric">
          <div class="metric-value">${formatIndianRupee(revenue.summary.monthly)}</div>
          <div class="metric-label">Monthly Projection</div>
        </div>
        <div class="metric">
          <div class="metric-value">${formatIndianRupee(revenue.summary.annual)}</div>
          <div class="metric-label">Annual Projection</div>
        </div>
      </div>
      
      <h3>Revenue Breakdown</h3>
      <table class="data-table">
        <tr><th>Category</th><th>Amount</th><th>Percentage</th></tr>
        <tr><td>Tickets</td><td>${formatIndianRupee(revenue.breakdown.tickets)}</td><td>85%</td></tr>
        <tr><td>Other</td><td>${formatIndianRupee(revenue.breakdown.other)}</td><td>15%</td></tr>
      </table>
    </div>
  `

  const generateArtifactSection = (artifacts: any) => `
    <div class="section">
      <h2>Artifact Engagement</h2>
      
      <h3>Most Viewed Artifacts</h3>
      <table class="data-table">
        <tr><th>Artifact</th><th>Views</th></tr>
        ${artifacts.mostViewed.map((a: any) => `<tr><td>${a.name}</td><td>${a.views.toLocaleString()}</td></tr>`).join("")}
      </table>
      
      <h3>Category Engagement</h3>
      <table class="data-table">
        <tr><th>Category</th><th>Interactions</th></tr>
        ${artifacts.categories.map((c: any) => `<tr><td>${c.name}</td><td>${c.value.toLocaleString()}</td></tr>`).join("")}
      </table>
    </div>
  `

  const generateBookingSection = (bookings: any) => `
    <div class="section">
      <h2>Booking Analytics</h2>
      <div class="summary-card">
        <div class="metric">
          <div class="metric-value">${bookings.summary.totalBookings}</div>
          <div class="metric-label">Total Bookings</div>
        </div>
        <div class="metric">
          <div class="metric-value">${bookings.summary.peakHour}</div>
          <div class="metric-label">Peak Hour</div>
        </div>
        <div class="metric">
          <div class="metric-value">${bookings.summary.completionRate}%</div>
          <div class="metric-label">Completion Rate</div>
        </div>
      </div>
    </div>
  `

  const generateChatbotSection = (chatbot: any) => `
    <div class="section">
      <h2>Chatbot Analytics</h2>
      <div class="summary-card">
        <div class="metric">
          <div class="metric-value">${chatbot.conversations.total}</div>
          <div class="metric-label">Total Conversations</div>
        </div>
        <div class="metric">
          <div class="metric-value">${chatbot.conversations.averageLength.toFixed(1)}</div>
          <div class="metric-label">Avg. Length (messages)</div>
        </div>
        <div class="metric">
          <div class="metric-value">${chatbot.conversations.satisfactionRating}/5</div>
          <div class="metric-label">Satisfaction Rating</div>
        </div>
      </div>
      
      <h3>Popular Topics</h3>
      <table class="data-table">
        <tr><th>Topic</th><th>Questions</th></tr>
        ${chatbot.topics.map((t: any) => `<tr><td>${t.name}</td><td>${t.count}</td></tr>`).join("")}
      </table>
    </div>
  `

  const generateLocationSection = (location: any) => `
    <div class="section">
      <h2>Visitor Locations</h2>
      
      <h3>Top Countries</h3>
      <table class="data-table">
        <tr><th>Country</th><th>Percentage</th></tr>
        ${location.countries.map((c: any) => `<tr><td>${c.name}</td><td>${c.value}%</td></tr>`).join("")}
      </table>
      
      <h3>Indian States</h3>
      <table class="data-table">
        <tr><th>State</th><th>Visitors</th></tr>
        ${location.indianStates.map((s: any) => `<tr><td>${s.name}</td><td>${s.visitors.toLocaleString()}</td></tr>`).join("")}
      </table>
    </div>
  `

  const generateTextReport = (data: any) => {
    let content = `
${data.metadata.title}
${"=".repeat(data.metadata.title.length)}

Report Date: ${data.metadata.formattedDate}
Generated on: ${new Date(data.metadata.generatedAt).toLocaleDateString()}
${data.metadata.description ? `Description: ${data.metadata.description}` : ""}

`

    if (data.data.visitors) {
      content += `
VISITOR ANALYTICS
================
Daily Visitors: ${data.data.visitors.summary.totalDaily.toLocaleString()}
New Visitors: ${data.data.visitors.summary.newVsReturning.new.toLocaleString()}
Returning Visitors: ${data.data.visitors.summary.newVsReturning.returning.toLocaleString()}

Gender Distribution:
${data.data.visitors.demographics.gender.map((g: any) => `- ${g.name}: ${g.value}`).join("\n")}

Age Groups:
${data.data.visitors.demographics.ageGroups.map((a: any) => `- ${a.name}: ${a.value} visitors`).join("\n")}

`
    }

    if (data.data.revenue) {
      content += `
REVENUE ANALYTICS
================
Daily Revenue: ${formatIndianRupee(data.data.revenue.summary.daily)}
Monthly Projection: ${formatIndianRupee(data.data.revenue.summary.monthly)}
Annual Projection: ${formatIndianRupee(data.data.revenue.summary.annual)}

Revenue Breakdown:
- Tickets: ${formatIndianRupee(data.data.revenue.breakdown.tickets)} (85%)
- Other: ${formatIndianRupee(data.data.revenue.breakdown.other)} (15%)

`
    }

    if (data.data.artifacts) {
      content += `
ARTIFACT ENGAGEMENT
==================
Most Viewed Artifacts:
${data.data.artifacts.mostViewed.map((a: any) => `- ${a.name}: ${a.views.toLocaleString()} views`).join("\n")}

Category Engagement:
${data.data.artifacts.categories.map((c: any) => `- ${c.name}: ${c.value.toLocaleString()} interactions`).join("\n")}

`
    }

    return content
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <FileText className="h-4 w-4" />
          Generate Report
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Generate Analytics Report</DialogTitle>
          <DialogDescription>
            Generate a comprehensive report for {formatDateForDisplay(selectedDate)}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Data Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Data Selection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Data Types</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {dataTypeOptions.map((option) => (
                    <div key={option.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={option.id}
                        checked={config.dataTypes.includes(option.id)}
                        onCheckedChange={(checked) => handleDataTypeChange(option.id, checked as boolean)}
                      />
                      <Label htmlFor={option.id} className="text-sm">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium">Fields to Include</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {fieldOptions.map((option) => (
                    <div key={option.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`field-${option.id}`}
                        checked={config.fields.includes(option.id)}
                        onCheckedChange={(checked) => handleFieldChange(option.id, checked as boolean)}
                      />
                      <Label htmlFor={`field-${option.id}`} className="text-sm">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Report Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Report Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="format">Output Format</Label>
                <Select
                  value={config.format}
                  onValueChange={(value) => setConfig((prev) => ({ ...prev, format: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF Document</SelectItem>
                    <SelectItem value="docx">Word Document (DOCX)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="filters">Additional Filters</Label>
                <Textarea
                  id="filters"
                  placeholder="e.g., Active users only, Revenue > ₹10,000"
                  value={config.filters}
                  onChange={(e) => setConfig((prev) => ({ ...prev, filters: e.target.value }))}
                />
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  <strong>Selected Date:</strong> {formatDateForDisplay(selectedDate)}
                </p>
                <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                  Report will be generated for this specific date's data
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Report Details */}
        <Card>
          <CardHeader>
            <CardTitle>Report Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="title">Report Title</Label>
              <Input
                id="title"
                value={config.title}
                onChange={(e) => setConfig((prev) => ({ ...prev, title: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                placeholder="Brief description of the report purpose..."
                value={config.description}
                onChange={(e) => setConfig((prev) => ({ ...prev, description: e.target.value }))}
              />
            </div>
          </CardContent>
        </Card>

        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={generateReport}
            disabled={isGenerating || config.dataTypes.length === 0}
            className="flex items-center gap-2"
          >
            {isGenerating ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Generating...
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Generate Report
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

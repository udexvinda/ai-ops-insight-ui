"use client"

import { useState } from "react"
import { TopNav } from "@/components/top-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { AlertCircle, Bot, CheckCircle2, Clock, ExternalLink, Loader2, ThumbsDown, ThumbsUp, User } from "lucide-react"

// Mock ticket data
const mockTickets = [
  {
    id: "TKT-1234",
    title: "User unable to login to portal",
    status: "open",
    priority: "high",
    customer: "Acme Corp",
    assignee: "Sarah Chen",
    created: "2024-01-20T10:30:00Z",
    updated: "2024-01-20T14:22:00Z",
    description:
      "Customer reports that they are unable to login to the customer portal. Error message states 'Invalid credentials' even though they are using the correct password. User has tried resetting password twice with no success.",
    category: "Authentication",
    tags: ["login", "authentication", "portal"],
  },
  {
    id: "TKT-1235",
    title: "Slow dashboard loading times",
    status: "in_progress",
    priority: "medium",
    customer: "TechStart Inc",
    assignee: "Mike Johnson",
    created: "2024-01-20T09:15:00Z",
    updated: "2024-01-20T13:45:00Z",
    description:
      "Dashboard takes over 30 seconds to load. Customer has 50+ widgets configured. Performance degradation started after the latest update.",
    category: "Performance",
    tags: ["performance", "dashboard", "loading"],
  },
  {
    id: "TKT-1236",
    title: "API rate limit exceeded errors",
    status: "open",
    priority: "high",
    customer: "DataFlow Systems",
    assignee: "Alex Rivera",
    created: "2024-01-20T08:00:00Z",
    updated: "2024-01-20T12:30:00Z",
    description:
      "Customer's integration is receiving 429 rate limit errors. They claim their request volume hasn't changed. Need to investigate if there's an issue with rate limiting logic.",
    category: "API",
    tags: ["api", "rate-limit", "integration"],
  },
  {
    id: "TKT-1237",
    title: "Missing data in reports",
    status: "open",
    priority: "medium",
    customer: "Analytics Pro",
    assignee: "Sarah Chen",
    created: "2024-01-19T16:20:00Z",
    updated: "2024-01-20T11:15:00Z",
    description:
      "Monthly report is missing data for the last 3 days. All other reports are generating correctly. Issue appears to be specific to the revenue report.",
    category: "Reporting",
    tags: ["reports", "data", "revenue"],
  },
  {
    id: "TKT-1238",
    title: "Email notifications not sending",
    status: "in_progress",
    priority: "low",
    customer: "NotifyMe LLC",
    assignee: "Mike Johnson",
    created: "2024-01-19T14:00:00Z",
    updated: "2024-01-20T10:00:00Z",
    description: "Users are not receiving email notifications for new messages. SMS notifications are working fine.",
    category: "Notifications",
    tags: ["email", "notifications"],
  },
]

type AssistResponse = {
  ticketId: string
  query: string
  response: string
  citations: Array<{
    id: string
    title: string
    source: string
    url: string
    excerpt: string
  }>
  confidence: number
  suggestedActions: string[]
}

export default function AssistPage() {
  const [selectedTicket, setSelectedTicket] = useState(mockTickets[0])
  const [assistResponse, setAssistResponse] = useState<AssistResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [feedback, setFeedback] = useState<"up" | "down" | null>(null)

  const handleGetAssistance = async () => {
    setIsLoading(true)
    setFeedback(null)

    try {
      const response = await fetch("/api/ai/assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticketId: selectedTicket.id,
          query: selectedTicket.description,
        }),
      })

      const data = await response.json()
      setAssistResponse(data)
    } catch (error) {
      console.error("Failed to get assistance:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleFeedback = (type: "up" | "down") => {
    setFeedback(type)
    // In a real app, send feedback to backend
    console.log(`[v0] Feedback submitted: ${type} for ticket ${selectedTicket.id}`)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "default"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "open":
        return <AlertCircle className="h-4 w-4" />
      case "in_progress":
        return <Clock className="h-4 w-4" />
      case "resolved":
        return <CheckCircle2 className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))

    if (diffHours < 1) return "Just now"
    if (diffHours < 24) return `${diffHours}h ago`
    return `${Math.floor(diffHours / 24)}d ago`
  }

  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <main className="mx-auto max-w-[1800px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold">AI Assist</h1>
          <p className="text-muted-foreground">Get intelligent ticket resolution recommendations</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Ticket List */}
          <div className="lg:col-span-3">
            <Card className="h-[calc(100vh-240px)]">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Active Tickets</CardTitle>
                <CardDescription>{mockTickets.length} tickets</CardDescription>
              </CardHeader>
              <Separator />
              <ScrollArea className="h-[calc(100vh-340px)]">
                <div className="space-y-2 p-4">
                  {mockTickets.map((ticket) => (
                    <button
                      key={ticket.id}
                      onClick={() => {
                        setSelectedTicket(ticket)
                        setAssistResponse(null)
                        setFeedback(null)
                      }}
                      className={`w-full rounded-lg border p-3 text-left transition-colors hover:bg-accent ${
                        selectedTicket.id === ticket.id ? "border-primary bg-accent" : "border-border"
                      }`}
                    >
                      <div className="mb-2 flex items-start justify-between gap-2">
                        <span className="text-xs font-mono text-muted-foreground">{ticket.id}</span>
                        <Badge variant={getPriorityColor(ticket.priority)} className="text-xs">
                          {ticket.priority}
                        </Badge>
                      </div>
                      <h3 className="mb-2 line-clamp-2 text-sm font-medium leading-tight">{ticket.title}</h3>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        {getStatusIcon(ticket.status)}
                        <span className="capitalize">{ticket.status.replace("_", " ")}</span>
                        <span>•</span>
                        <span>{formatDate(ticket.updated)}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </Card>
          </div>

          {/* Center: Ticket Detail */}
          <div className="lg:col-span-5">
            <Card className="h-[calc(100vh-240px)]">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="font-mono text-sm text-muted-foreground">{selectedTicket.id}</span>
                      <Badge variant={getPriorityColor(selectedTicket.priority)}>{selectedTicket.priority}</Badge>
                      <Badge variant="outline" className="capitalize">
                        {selectedTicket.status.replace("_", " ")}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl leading-tight">{selectedTicket.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <Separator />
              <ScrollArea className="h-[calc(100vh-440px)]">
                <CardContent className="space-y-6 pt-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <div className="mb-1 text-xs font-medium text-muted-foreground">Customer</div>
                      <div className="text-sm">{selectedTicket.customer}</div>
                    </div>
                    <div>
                      <div className="mb-1 text-xs font-medium text-muted-foreground">Assignee</div>
                      <div className="flex items-center gap-2 text-sm">
                        <User className="h-3 w-3" />
                        {selectedTicket.assignee}
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 text-xs font-medium text-muted-foreground">Category</div>
                      <div className="text-sm">{selectedTicket.category}</div>
                    </div>
                    <div>
                      <div className="mb-1 text-xs font-medium text-muted-foreground">Created</div>
                      <div className="text-sm">{formatDate(selectedTicket.created)}</div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <div className="mb-2 text-sm font-medium">Description</div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{selectedTicket.description}</p>
                  </div>

                  <div>
                    <div className="mb-2 text-sm font-medium">Tags</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedTicket.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </ScrollArea>
              <Separator />
              <div className="p-4">
                <Button onClick={handleGetAssistance} disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Bot className="mr-2 h-4 w-4" />
                      Get AI Assistance
                    </>
                  )}
                </Button>
              </div>
            </Card>
          </div>

          {/* Right: Assistant Response */}
          <div className="lg:col-span-4">
            <Card className="h-[calc(100vh-240px)]">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Bot className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">AI Assistant</CardTitle>
                    <CardDescription>Resolution recommendations</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <Separator />
              <ScrollArea className="h-[calc(100vh-440px)]">
                <CardContent className="pt-6">
                  {!assistResponse && !isLoading && (
                    <div className="flex h-[400px] flex-col items-center justify-center text-center">
                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                        <Bot className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <h3 className="mb-2 font-medium">No analysis yet</h3>
                      <p className="text-sm text-muted-foreground">Click "Get AI Assistance" to analyze this ticket</p>
                    </div>
                  )}

                  {isLoading && (
                    <div className="flex h-[400px] flex-col items-center justify-center">
                      <Loader2 className="mb-4 h-8 w-8 animate-spin text-primary" />
                      <p className="text-sm text-muted-foreground">Analyzing ticket...</p>
                    </div>
                  )}

                  {assistResponse && (
                    <div className="space-y-6">
                      {/* Confidence Score */}
                      <div className="rounded-lg border border-border bg-muted/50 p-3">
                        <div className="mb-1 text-xs font-medium text-muted-foreground">Confidence Score</div>
                        <div className="text-2xl font-bold text-primary">
                          {Math.round(assistResponse.confidence * 100)}%
                        </div>
                      </div>

                      {/* Response */}
                      <div>
                        <h3 className="mb-3 text-sm font-medium">Recommendation</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">{assistResponse.response}</p>
                      </div>

                      {/* Suggested Actions */}
                      <div>
                        <h3 className="mb-3 text-sm font-medium">Suggested Actions</h3>
                        <ul className="space-y-2">
                          {assistResponse.suggestedActions.map((action, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                              <span className="text-muted-foreground">{action}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Citations */}
                      <div>
                        <h3 className="mb-3 text-sm font-medium">Citations</h3>
                        <div className="space-y-2">
                          {assistResponse.citations.map((citation) => (
                            <a
                              key={citation.id}
                              href={citation.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block rounded-lg border border-border bg-card p-3 transition-colors hover:bg-accent"
                            >
                              <div className="mb-1 flex items-start justify-between gap-2">
                                <h4 className="text-sm font-medium leading-tight">{citation.title}</h4>
                                <ExternalLink className="h-3 w-3 shrink-0 text-muted-foreground" />
                              </div>
                              <p className="mb-2 text-xs text-muted-foreground">{citation.source}</p>
                              <p className="line-clamp-2 text-xs text-muted-foreground">{citation.excerpt}</p>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </ScrollArea>

              {/* Feedback */}
              {assistResponse && (
                <>
                  <Separator />
                  <div className="p-4">
                    <div className="mb-2 text-xs font-medium text-muted-foreground">Was this helpful?</div>
                    <div className="flex gap-2">
                      <Button
                        variant={feedback === "up" ? "default" : "outline"}
                        size="sm"
                        onClick={() => handleFeedback("up")}
                        className="flex-1"
                      >
                        <ThumbsUp className="mr-2 h-4 w-4" />
                        Yes
                      </Button>
                      <Button
                        variant={feedback === "down" ? "default" : "outline"}
                        size="sm"
                        onClick={() => handleFeedback("down")}
                        className="flex-1"
                      >
                        <ThumbsDown className="mr-2 h-4 w-4" />
                        No
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

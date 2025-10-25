"use client"

import { TopNav } from "@/components/top-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Ticket, Clock, AlertTriangle, Star, Sparkles } from "lucide-react"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { useEffect, useState } from "react"

interface MetricsData {
  kpis: {
    tickets: { value: number; change: number; trend: string }
    aht: { value: string; valueMinutes: number; change: number; trend: string }
    slaBreaches: { value: number; change: number; trend: string }
    csat: { value: number; change: number; trend: string }
  }
  ticketVolume: Array<{ date: string; tickets: number }>
  bottlenecks: Array<{ process: string; avgTime: string; impact: string; tickets: number }>
  aiHighlights: string[]
}

export default function DashboardPage() {
  const [data, setData] = useState<MetricsData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/metrics/overview")
      .then((res) => res.json())
      .then((data) => {
        setData(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error("Failed to fetch metrics:", err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <TopNav />
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-12">
            <div className="text-muted-foreground">Loading dashboard...</div>
          </div>
        </main>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-background">
        <TopNav />
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-12">
            <div className="text-muted-foreground">Failed to load dashboard data</div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Monitor your operations in real-time</p>
        </div>

        {/* KPI Tiles */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Tickets</CardTitle>
              <Ticket className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.kpis.tickets.value.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className={data.kpis.tickets.change > 0 ? "text-green-500" : "text-red-500"}>
                  {data.kpis.tickets.change > 0 ? "+" : ""}
                  {data.kpis.tickets.change}%
                </span>{" "}
                from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Handle Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.kpis.aht.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={data.kpis.aht.change < 0 ? "text-green-500" : "text-red-500"}>
                  {data.kpis.aht.change > 0 ? "+" : ""}
                  {data.kpis.aht.change}%
                </span>{" "}
                from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">SLA Breaches</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.kpis.slaBreaches.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={data.kpis.slaBreaches.change < 0 ? "text-green-500" : "text-red-500"}>
                  {data.kpis.slaBreaches.change > 0 ? "+" : ""}
                  {data.kpis.slaBreaches.change}%
                </span>{" "}
                from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">CSAT Score</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.kpis.csat.value.toFixed(1)}</div>
              <p className="text-xs text-muted-foreground">
                <span className={data.kpis.csat.change > 0 ? "text-green-500" : "text-red-500"}>
                  {data.kpis.csat.change > 0 ? "+" : ""}
                  {data.kpis.csat.change}%
                </span>{" "}
                from last month
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* 30-Day Ticket Volume Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Ticket Volume (Last 30 Days)</CardTitle>
              <CardDescription>Daily ticket count trend</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  tickets: {
                    label: "Tickets",
                    color: "hsl(var(--primary))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.ticketVolume} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis
                      dataKey="date"
                      className="text-xs"
                      tick={{ fill: "hsl(var(--muted-foreground))" }}
                      tickLine={{ stroke: "hsl(var(--muted-foreground))" }}
                    />
                    <YAxis
                      className="text-xs"
                      tick={{ fill: "hsl(var(--muted-foreground))" }}
                      tickLine={{ stroke: "hsl(var(--muted-foreground))" }}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line type="monotone" dataKey="tickets" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Top 3 Bottlenecks Table */}
          <Card>
            <CardHeader>
              <CardTitle>Top 3 Bottlenecks</CardTitle>
              <CardDescription>Processes requiring attention</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Process</TableHead>
                    <TableHead>Avg Time</TableHead>
                    <TableHead>Impact</TableHead>
                    <TableHead className="text-right">Tickets</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.bottlenecks.map((bottleneck, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{bottleneck.process}</TableCell>
                      <TableCell>{bottleneck.avgTime}</TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                            bottleneck.impact === "High"
                              ? "bg-red-500/10 text-red-500"
                              : "bg-yellow-500/10 text-yellow-500"
                          }`}
                        >
                          {bottleneck.impact}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">{bottleneck.tickets}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* AI Highlights Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                AI Highlights
              </CardTitle>
              <CardDescription>Insights from your digital twin</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {data.aiHighlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                    <p className="text-sm leading-relaxed text-muted-foreground">{highlight}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

import { NextResponse } from "next/server"

export async function GET() {
  // Simulated data - in production, this would fetch from your database
  const data = {
    kpis: {
      tickets: {
        value: 1247,
        change: 8.2,
        trend: "up",
      },
      aht: {
        value: "4:32",
        valueMinutes: 4.53,
        change: -12.5,
        trend: "down",
      },
      slaBreaches: {
        value: 23,
        change: -34.2,
        trend: "down",
      },
      csat: {
        value: 4.6,
        change: 5.1,
        trend: "up",
      },
    },
    ticketVolume: [
      { date: "Day 1", tickets: 38 },
      { date: "Day 2", tickets: 42 },
      { date: "Day 3", tickets: 35 },
      { date: "Day 4", tickets: 48 },
      { date: "Day 5", tickets: 52 },
      { date: "Day 6", tickets: 45 },
      { date: "Day 7", tickets: 39 },
      { date: "Day 8", tickets: 44 },
      { date: "Day 9", tickets: 41 },
      { date: "Day 10", tickets: 47 },
      { date: "Day 11", tickets: 50 },
      { date: "Day 12", tickets: 43 },
      { date: "Day 13", tickets: 38 },
      { date: "Day 14", tickets: 42 },
      { date: "Day 15", tickets: 46 },
      { date: "Day 16", tickets: 51 },
      { date: "Day 17", tickets: 48 },
      { date: "Day 18", tickets: 44 },
      { date: "Day 19", tickets: 40 },
      { date: "Day 20", tickets: 45 },
      { date: "Day 21", tickets: 49 },
      { date: "Day 22", tickets: 53 },
      { date: "Day 23", tickets: 47 },
      { date: "Day 24", tickets: 42 },
      { date: "Day 25", tickets: 46 },
      { date: "Day 26", tickets: 50 },
      { date: "Day 27", tickets: 54 },
      { date: "Day 28", tickets: 48 },
      { date: "Day 29", tickets: 45 },
      { date: "Day 30", tickets: 51 },
    ],
    bottlenecks: [
      {
        process: "Password Reset Flow",
        avgTime: "8.2 min",
        impact: "High",
        tickets: 342,
      },
      {
        process: "Account Verification",
        avgTime: "6.5 min",
        impact: "Medium",
        tickets: 218,
      },
      {
        process: "Billing Inquiry Resolution",
        avgTime: "5.8 min",
        impact: "Medium",
        tickets: 187,
      },
    ],
    aiHighlights: [
      "SLA compliance improved by 12% after implementing suggested routing changes",
      "Detected pattern: 68% of password reset tickets occur on Mondays - recommend proactive communication",
      "Agent productivity increased 15% with new knowledge base articles deployed last week",
    ],
  }

  return NextResponse.json(data)
}

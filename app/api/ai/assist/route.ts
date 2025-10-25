import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { ticketId, query } = body

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Mock AI response with citations
    const response = {
      ticketId,
      query,
      response:
        "Based on the ticket details, I recommend the following resolution: First, verify the user's authentication credentials in the system. This appears to be a common issue related to session timeout. Check if the user's session token has expired and regenerate if necessary. Additionally, review the recent changes to the authentication service that were deployed on March 15th, as similar tickets have been reported since then.",
      citations: [
        {
          id: "1",
          title: "Authentication Service Documentation",
          source: "Internal Wiki",
          url: "/docs/auth-service",
          excerpt: "Session tokens expire after 24 hours of inactivity...",
        },
        {
          id: "2",
          title: "Recent Deployment Notes - March 15",
          source: "Release Notes",
          url: "/releases/2024-03-15",
          excerpt: "Updated authentication middleware to improve security...",
        },
        {
          id: "3",
          title: "Similar Ticket Resolution #TKT-8821",
          source: "Ticket History",
          url: "/tickets/8821",
          excerpt: "Resolved by regenerating user session token...",
        },
      ],
      confidence: 0.92,
      suggestedActions: [
        "Verify user session token status",
        "Check authentication service logs",
        "Review recent deployment changes",
      ],
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error("AI Assist error:", error)
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 })
  }
}

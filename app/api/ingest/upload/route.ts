import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    // Validate file type
    if (!file.name.endsWith(".csv")) {
      return NextResponse.json({ error: "Invalid file type. Please upload a CSV file." }, { status: 400 })
    }

    // Read file content
    const text = await file.text()
    const lines = text.split("\n").filter((line) => line.trim())

    if (lines.length === 0) {
      return NextResponse.json({ error: "Empty file" }, { status: 400 })
    }

    // Parse CSV
    const headers = lines[0].split(",").map((h) => h.trim())
    const rows = lines.slice(1).map((line) => {
      const values = line.split(",").map((v) => v.trim())
      const row: Record<string, string> = {}
      headers.forEach((header, i) => {
        row[header] = values[i] || ""
      })
      return row
    })

    // In production, this would:
    // 1. Validate data against schema
    // 2. Transform/normalize data
    // 3. Insert into database
    // 4. Trigger any post-ingestion workflows
    // 5. Update digital twin models

    console.log(`[v0] Ingested ${rows.length} rows with ${headers.length} columns`)
    console.log(`[v0] Headers:`, headers)
    console.log(`[v0] Sample row:`, rows[0])

    return NextResponse.json({
      success: true,
      message: "File uploaded and ingested successfully",
      stats: {
        fileName: file.name,
        fileSize: file.size,
        rowCount: rows.length,
        columnCount: headers.length,
        headers: headers,
      },
    })
  } catch (error) {
    console.error("[v0] Upload error:", error)
    return NextResponse.json({ error: "Failed to process file" }, { status: 500 })
  }
}

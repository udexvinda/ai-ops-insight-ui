"use client"

import type React from "react"

import { TopNav } from "@/components/top-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Upload, FileText, CheckCircle2, AlertCircle, ArrowLeft } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface ParsedRow {
  [key: string]: string
}

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<{ headers: string[]; rows: ParsedRow[] } | null>(null)
  const [uploading, setUploading] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile && selectedFile.type === "text/csv") {
      setFile(selectedFile)
      parseCSV(selectedFile)
      setUploadSuccess(false)
    } else {
      alert("Please select a valid CSV file")
    }
  }

  const parseCSV = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const text = e.target?.result as string
      const lines = text.split("\n").filter((line) => line.trim())

      if (lines.length === 0) return

      const headers = lines[0].split(",").map((h) => h.trim())
      const rows = lines.slice(1, 11).map((line) => {
        const values = line.split(",").map((v) => v.trim())
        const row: ParsedRow = {}
        headers.forEach((header, i) => {
          row[header] = values[i] || ""
        })
        return row
      })

      setPreview({ headers, rows })
    }
    reader.readAsText(file)
  }

  const handleUpload = async () => {
    if (!file) return

    setUploading(true)
    const formData = new FormData()
    formData.append("file", file)

    try {
      const response = await fetch("/api/ingest/upload", {
        method: "POST",
        body: formData,
      })

      if (response.ok) {
        setUploadSuccess(true)
      } else {
        alert("Upload failed. Please try again.")
      }
    } catch (error) {
      console.error("Upload error:", error)
      alert("Upload failed. Please try again.")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link href="/connectors">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Connectors
            </Button>
          </Link>
          <h1 className="mb-2 text-3xl font-bold">CSV Upload</h1>
          <p className="text-muted-foreground">Import ticket data from CSV files</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Upload Section */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Upload File</CardTitle>
                <CardDescription>Select a CSV file to import</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="file">CSV File</Label>
                  <Input id="file" type="file" accept=".csv" onChange={handleFileChange} disabled={uploading} />
                </div>

                {file && (
                  <div className="rounded-lg border border-border bg-muted/50 p-4">
                    <div className="flex items-start gap-3">
                      <FileText className="h-5 w-5 text-primary mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{file.name}</div>
                        <div className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(2)} KB</div>
                      </div>
                    </div>
                  </div>
                )}

                {preview && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      <span className="text-muted-foreground">{preview.rows.length} rows detected</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      <span className="text-muted-foreground">{preview.headers.length} columns found</span>
                    </div>
                  </div>
                )}

                <Button className="w-full" onClick={handleUpload} disabled={!file || uploading || uploadSuccess}>
                  {uploading ? (
                    <>Uploading...</>
                  ) : uploadSuccess ? (
                    <>
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Uploaded Successfully
                    </>
                  ) : (
                    <>
                      <Upload className="mr-2 h-4 w-4" />
                      Upload & Ingest
                    </>
                  )}
                </Button>

                {uploadSuccess && (
                  <div className="rounded-lg border border-green-500/20 bg-green-500/10 p-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-green-500">Upload Complete</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Your data has been successfully ingested and is now available in the system.
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="rounded-lg border border-border bg-muted/50 p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="text-xs text-muted-foreground">
                      <div className="font-medium mb-1">CSV Format Requirements:</div>
                      <ul className="list-disc list-inside space-y-1">
                        <li>First row must contain headers</li>
                        <li>Comma-separated values</li>
                        <li>UTF-8 encoding recommended</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Preview Section */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Data Preview</CardTitle>
                <CardDescription>
                  {preview ? "Review the first 10 rows before uploading" : "Upload a file to see preview"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {preview ? (
                  <div className="rounded-lg border border-border overflow-hidden">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            {preview.headers.map((header, i) => (
                              <TableHead key={i} className="whitespace-nowrap">
                                <div className="flex items-center gap-2">
                                  {header}
                                  <Badge variant="secondary" className="text-xs">
                                    {i + 1}
                                  </Badge>
                                </div>
                              </TableHead>
                            ))}
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {preview.rows.map((row, i) => (
                            <TableRow key={i}>
                              {preview.headers.map((header, j) => (
                                <TableCell key={j} className="whitespace-nowrap">
                                  {row[header]}
                                </TableCell>
                              ))}
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="rounded-full bg-muted p-4 mb-4">
                      <FileText className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <div className="text-sm font-medium mb-1">No file selected</div>
                    <div className="text-xs text-muted-foreground">Upload a CSV file to see a preview of your data</div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

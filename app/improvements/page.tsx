"use client"

import { TopNav } from "@/components/top-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2, Clock, TrendingUp, CheckCheck } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

type ImprovementStatus = "Pending" | "In Progress" | "Verified" | "Rejected"

interface Improvement {
  id: number
  recommendation: string
  owner: string
  status: ImprovementStatus
  expectedBenefit: string
  actualBenefit: string | null
}

export default function ImprovementsPage() {
  const { toast } = useToast()
  const [improvements, setImprovements] = useState<Improvement[]>([
    {
      id: 1,
      recommendation: "Optimize Production Line A Schedule",
      owner: "Sarah Chen",
      status: "Verified",
      expectedBenefit: "$24,000/month",
      actualBenefit: "$26,500/month",
    },
    {
      id: 2,
      recommendation: "Implement Predictive Maintenance for CNC Machines",
      owner: "Mike Rodriguez",
      status: "In Progress",
      expectedBenefit: "$45,000/month",
      actualBenefit: null,
    },
    {
      id: 3,
      recommendation: "Reduce Energy Consumption in Building 3",
      owner: "Emily Watson",
      status: "Pending",
      expectedBenefit: "$8,500/month",
      actualBenefit: null,
    },
    {
      id: 4,
      recommendation: "Streamline Quality Control Process",
      owner: "David Kim",
      status: "Verified",
      expectedBenefit: "$12,000/month",
      actualBenefit: "$11,200/month",
    },
    {
      id: 5,
      recommendation: "Automate Inventory Replenishment",
      owner: "Lisa Anderson",
      status: "In Progress",
      expectedBenefit: "$18,000/month",
      actualBenefit: null,
    },
  ])

  const [verifyDialogOpen, setVerifyDialogOpen] = useState(false)
  const [selectedImprovement, setSelectedImprovement] = useState<Improvement | null>(null)
  const [actualBenefit, setActualBenefit] = useState("")
  const [notes, setNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleVerify = (improvement: Improvement) => {
    setSelectedImprovement(improvement)
    setActualBenefit("")
    setNotes("")
    setVerifyDialogOpen(true)
  }

  const handleSubmitVerification = async () => {
    if (!selectedImprovement) return

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          improvementId: selectedImprovement.id,
          status: "Verified",
          actualBenefit,
          notes,
        }),
      })

      const data = await response.json()

      if (data.success) {
        // Update local state
        setImprovements((prev) =>
          prev.map((imp) =>
            imp.id === selectedImprovement.id
              ? { ...imp, status: "Verified" as ImprovementStatus, actualBenefit }
              : imp,
          ),
        )

        toast({
          title: "Improvement Verified",
          description: "The improvement has been marked as verified successfully.",
        })

        setVerifyDialogOpen(false)
      } else {
        throw new Error(data.error || "Failed to verify improvement")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to verify improvement. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const getStatusColor = (status: ImprovementStatus) => {
    switch (status) {
      case "Verified":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "In Progress":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "Pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "Rejected":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const totalExpectedSavings = improvements.reduce((sum, imp) => {
    const value = Number.parseFloat(imp.expectedBenefit.replace(/[$,/month]/g, ""))
    return sum + value
  }, 0)

  const totalActualSavings = improvements.reduce((sum, imp) => {
    if (imp.actualBenefit) {
      const value = Number.parseFloat(imp.actualBenefit.replace(/[$,/month]/g, ""))
      return sum + value
    }
    return sum
  }, 0)

  const verifiedCount = improvements.filter((imp) => imp.status === "Verified").length
  const inProgressCount = improvements.filter((imp) => imp.status === "In Progress").length

  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold">Improvements</h1>
          <p className="text-muted-foreground">Track and verify AI-recommended operational improvements</p>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Expected Savings</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${(totalExpectedSavings / 1000).toFixed(1)}K</div>
              <p className="text-xs text-muted-foreground">Per month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Actual Savings</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${(totalActualSavings / 1000).toFixed(1)}K</div>
              <p className="text-xs text-muted-foreground">Verified results</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">In Progress</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{inProgressCount}</div>
              <p className="text-xs text-muted-foreground">Active implementations</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Verified</CardTitle>
              <CheckCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{verifiedCount}</div>
              <p className="text-xs text-muted-foreground">Confirmed improvements</p>
            </CardContent>
          </Card>
        </div>

        {/* Improvements Table */}
        <Card>
          <CardHeader>
            <CardTitle>Improvement Recommendations</CardTitle>
            <CardDescription>AI-generated recommendations with expected and actual benefits</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Recommendation</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Expected Benefit</TableHead>
                  <TableHead>Actual Benefit</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {improvements.map((improvement) => (
                  <TableRow key={improvement.id}>
                    <TableCell className="font-medium max-w-xs">{improvement.recommendation}</TableCell>
                    <TableCell>{improvement.owner}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(improvement.status)}>
                        {improvement.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-semibold text-green-600">{improvement.expectedBenefit}</TableCell>
                    <TableCell>
                      {improvement.actualBenefit ? (
                        <span className="font-semibold text-green-600">{improvement.actualBenefit}</span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {improvement.status !== "Verified" && (
                        <Button size="sm" variant="outline" onClick={() => handleVerify(improvement)} className="gap-1">
                          <CheckCheck className="h-4 w-4" />
                          Verify
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>

      {/* Verification Dialog */}
      <Dialog open={verifyDialogOpen} onOpenChange={setVerifyDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Verify Improvement</DialogTitle>
            <DialogDescription>Confirm the actual benefit achieved from this improvement</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Recommendation</Label>
              <p className="text-sm text-muted-foreground">{selectedImprovement?.recommendation}</p>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">Expected Benefit</Label>
              <p className="text-sm font-semibold text-green-600">{selectedImprovement?.expectedBenefit}</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="actualBenefit">Actual Benefit *</Label>
              <Input
                id="actualBenefit"
                placeholder="e.g., $25,000/month"
                value={actualBenefit}
                onChange={(e) => setActualBenefit(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Add any additional context or observations..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setVerifyDialogOpen(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleSubmitVerification} disabled={!actualBenefit || isSubmitting}>
              {isSubmitting ? "Verifying..." : "Mark as Verified"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

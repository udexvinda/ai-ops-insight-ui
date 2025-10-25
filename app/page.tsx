import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Zap, Shield, TrendingUp, Network } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Digital Twin Platform
            </div>
            <h1 className="mb-6 text-balance text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              The complete platform to optimize operations
            </h1>
            <p className="mb-10 text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Transform your operations with AI-powered insights. Build, deploy, and scale intelligent digital twins
              that drive continuous improvement.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" asChild className="w-full sm:w-auto">
                <Link href="/dashboard">
                  Get Started <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto bg-transparent">
                <Link href="#features">Explore Features</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-border bg-background">
              <CardContent className="p-6">
                <div className="mb-2 text-3xl font-bold">40%</div>
                <div className="text-sm text-muted-foreground">Efficiency increase</div>
                <div className="mt-4 text-xs font-medium">Leading Manufacturers</div>
              </CardContent>
            </Card>
            <Card className="border-border bg-background">
              <CardContent className="p-6">
                <div className="mb-2 text-3xl font-bold">85%</div>
                <div className="text-sm text-muted-foreground">Faster insights</div>
                <div className="mt-4 text-xs font-medium">Enterprise Teams</div>
              </CardContent>
            </Card>
            <Card className="border-border bg-background">
              <CardContent className="p-6">
                <div className="mb-2 text-3xl font-bold">200+</div>
                <div className="text-sm text-muted-foreground">Integrations</div>
                <div className="mt-4 text-xs font-medium">Connected Systems</div>
              </CardContent>
            </Card>
            <Card className="border-border bg-background">
              <CardContent className="p-6">
                <div className="mb-2 text-3xl font-bold">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime SLA</div>
                <div className="mt-4 text-xs font-medium">Enterprise Grade</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold sm:text-4xl">
              Everything you need to optimize operations
            </h2>
            <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
              Powerful tools and AI-driven insights to transform your operational efficiency
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <Card className="border-border">
              <CardContent className="p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Real-time Monitoring</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Track operations in real-time with live dashboards and instant alerts
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">AI Assistant</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Get intelligent recommendations and automated insights powered by AI
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Continuous Improvement</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Track and implement improvements with data-driven recommendations
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Network className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Universal Connectors</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Integrate with 200+ systems and data sources seamlessly
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-gradient-to-br from-primary/10 via-accent/5 to-background p-12 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold sm:text-4xl">Ready to transform your operations?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg text-muted-foreground">
              Join leading organizations using Ops Digital Twin to drive operational excellence
            </p>
            <Button size="lg" asChild>
              <Link href="/dashboard">
                Start Free Trial <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

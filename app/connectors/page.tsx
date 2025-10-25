import { TopNav } from "@/components/top-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle2, Database, Search, Plug, Cloud, Server, RefreshCw, ExternalLink, Upload } from "lucide-react"
import Link from "next/link"
;("use client")
import { useState } from "react"

export default function ConnectorsPage() {
  const [syncingId, setSyncingId] = useState<string | null>(null)

  const oauthConnectors = [
    {
      id: "zendesk",
      name: "Zendesk",
      type: "Support Ticketing",
      status: "Connected",
      icon: Cloud,
      lastSync: "10 min ago",
      description: "Sync support tickets and customer data",
    },
    {
      id: "freshdesk",
      name: "Freshdesk",
      type: "Support Ticketing",
      status: "Not Connected",
      icon: Cloud,
      lastSync: null,
      description: "Import helpdesk tickets and analytics",
    },
  ]

  const connectedSystems = [
    { name: "SAP ERP", type: "ERP", status: "Connected", icon: Database, lastSync: "2 min ago" },
    { name: "Salesforce", type: "CRM", status: "Connected", icon: Cloud, lastSync: "5 min ago" },
    { name: "PostgreSQL", type: "Database", status: "Connected", icon: Server, lastSync: "1 min ago" },
    { name: "AWS IoT", type: "IoT Platform", status: "Connected", icon: Cloud, lastSync: "30 sec ago" },
  ]

  const availableConnectors = [
    { name: "Microsoft Dynamics", type: "ERP", category: "Enterprise" },
    { name: "Oracle Database", type: "Database", category: "Data" },
    { name: "Snowflake", type: "Data Warehouse", category: "Analytics" },
    { name: "Azure IoT Hub", type: "IoT Platform", category: "IoT" },
    { name: "MongoDB", type: "Database", category: "Data" },
    { name: "Tableau", type: "Analytics", category: "Analytics" },
  ]

  const handleSync = async (connectorId: string) => {
    setSyncingId(connectorId)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setSyncingId(null)
  }

  const handleOAuth = (connectorId: string) => {
    alert(`OAuth flow for ${connectorId} would start here. In production, this would redirect to the OAuth provider.`)
  }

  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-bold">Connectors</h1>
            <p className="text-muted-foreground">Manage integrations with your systems and data sources</p>
          </div>
          <Link href="/upload">
            <Button variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              CSV Upload
            </Button>
          </Link>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Connected</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5</div>
              <p className="text-xs text-muted-foreground">Active connections</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Available</CardTitle>
              <Plug className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">200+</div>
              <p className="text-xs text-muted-foreground">Total connectors</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Data Synced</CardTitle>
              <Database className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2.4TB</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sync Status</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">100%</div>
              <p className="text-xs text-muted-foreground">All systems healthy</p>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Support Ticketing Systems</CardTitle>
              <CardDescription>Connect your helpdesk platforms via OAuth</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {oauthConnectors.map((connector) => (
                  <div
                    key={connector.id}
                    className="flex items-center justify-between rounded-lg border border-border bg-card p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <connector.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium">{connector.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {connector.type} {connector.lastSync && `• Last sync: ${connector.lastSync}`}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">{connector.description}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {connector.status === "Connected" ? (
                        <>
                          <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                            <CheckCircle2 className="mr-1 h-3 w-3" />
                            {connector.status}
                          </Badge>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleSync(connector.id)}
                            disabled={syncingId === connector.id}
                          >
                            {syncingId === connector.id ? (
                              <>
                                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                                Syncing...
                              </>
                            ) : (
                              <>
                                <RefreshCw className="mr-2 h-4 w-4" />
                                Run Sync
                              </>
                            )}
                          </Button>
                        </>
                      ) : (
                        <Button size="sm" onClick={() => handleOAuth(connector.id)}>
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Connect via OAuth
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Connected Systems</CardTitle>
              <CardDescription>Currently active integrations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {connectedSystems.map((system, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-lg border border-border bg-card p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <system.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium">{system.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {system.type} • Last sync: {system.lastSync}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                        <CheckCircle2 className="mr-1 h-3 w-3" />
                        {system.status}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        Manage
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Available Connectors</CardTitle>
              <CardDescription>Add new integrations to your platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Search connectors..." className="pl-9" />
                </div>
              </div>
              <div className="space-y-3">
                {availableConnectors.map((connector, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-lg border border-border bg-card p-3 transition-colors hover:bg-accent"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                        <Plug className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="text-sm font-medium">{connector.name}</div>
                        <div className="text-xs text-muted-foreground">{connector.type}</div>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Connect
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

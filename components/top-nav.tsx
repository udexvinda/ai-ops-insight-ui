"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Layers3 } from "lucide-react"

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/assist", label: "Assist" },
  { href: "/improvements", label: "Improvements" },
  { href: "/connectors", label: "Connectors" },
]

export function TopNav() {
  const pathname = usePathname()

  return (
    <nav className="border-b border-border bg-card">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <Layers3 className="h-6 w-6 text-primary" />
            <span className="text-lg font-semibold">Ops Digital Twin</span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                  pathname === item.href ? "bg-accent text-accent-foreground" : "text-muted-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <Badge variant="outline" className="border-primary/50 bg-primary/10 text-primary">
          Acme Corp
        </Badge>
      </div>
    </nav>
  )
}

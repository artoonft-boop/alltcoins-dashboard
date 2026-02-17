"use client"

import { Suspense } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AnalyticsDashboard } from "@/components/analytics-dashboard"
import projectsData from "@/data/projects.json"
import { useProjects } from "@/contexts/projects-context"
import { ArrowLeft, BarChart3 } from "lucide-react"

function AnalyticsContent() {
  const { userProjects, isHydrated } = useProjects()

  if (!isHydrated) {
    return null
  }

  const allProjects = [...userProjects, ...projectsData]

  return (
    <div className="space-y-8">
      <div>
        <Link href="/">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver
          </Button>
        </Link>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-8 w-8" />
          <h1 className="text-4xl tracking-tight">Analytics</h1>
        </div>
        <p className="text-xl text-muted-foreground">
          Visualiza estadísticas de todos los proyectos de la plataforma
        </p>
      </div>

      <AnalyticsDashboard projects={allProjects} />
    </div>
  )
}

export default function AnalyticsPage() {
  return (
    <Suspense fallback={null}>
      <AnalyticsContent />
    </Suspense>
  )
}

"use client"

import type { Metadata } from "next"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ProjectCard } from "@/components/project-card"
import projectsData from "@/data/projects.json"
import { StartProjectOverlay } from "@/components/start-project-overlay"
import { useProjects } from "@/contexts/projects-context"
import { Plus, TrendingUp, Users, Target } from "lucide-react"

export default function DashboardPage() {
  const [isStartProjectOpen, setIsStartProjectOpen] = useState(false)
  const { userProjects, isHydrated } = useProjects()
  const allProjects = [...userProjects, ...projectsData]

  if (!isHydrated) {
    return <div>Cargando...</div>
  }

  // Calculate stats
  const totalRaised = allProjects.reduce((sum, p) => sum + p.raised, 0)
  const totalGoal = allProjects.reduce((sum, p) => sum + p.goal, 0)
  const avgProgress = Math.round((totalRaised / totalGoal) * 100)
  const projectsAtRisk = allProjects.filter(p => p.daysLeft < 7 && (p.raised / p.goal) * 100 < 50).length

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-2">Visión general de todos los proyectos</p>
        </div>
        <Button size="lg" onClick={() => setIsStartProjectOpen(true)} className="gap-2">
          <Plus className="h-5 w-5" />
          Nuevo Proyecto
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Recaudado</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRaised.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">de ${totalGoal.toLocaleString()}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Progreso Promedio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgProgress}%</div>
            <p className="text-xs text-muted-foreground mt-1">de la meta total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4" />
              Total Proyectos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{allProjects.length}</div>
            <p className="text-xs text-muted-foreground mt-1">proyectos activos</p>
          </CardContent>
        </Card>

        <Card className={projectsAtRisk > 0 ? "border-destructive" : ""}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Target className="h-4 w-4" />
              En Riesgo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${projectsAtRisk > 0 ? "text-destructive" : ""}`}>
              {projectsAtRisk}
            </div>
            <p className="text-xs text-muted-foreground mt-1">proyectos necesitan ayuda</p>
          </CardContent>
        </Card>
      </div>

      {/* Projects by Status */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Proyectos por Estado</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {allProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      <StartProjectOverlay isOpen={isStartProjectOpen} onClose={() => setIsStartProjectOpen(false)} />
    </div>
  )
}

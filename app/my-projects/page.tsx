"use client"

import { Suspense, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ProjectCard } from "@/components/project-card"
import { useProjects } from "@/contexts/projects-context"
import { ArrowLeft, Briefcase, Plus, TrendingUp } from "lucide-react"
import { Progress } from "@/components/ui/progress"

function CreatorDashboardContent() {
  const { userProjects, isHydrated } = useProjects()
  const [sortBy, setSortBy] = useState<"recently-added" | "most-raised" | "ending-soon">("recently-added")

  if (!isHydrated) {
    return null
  }

  const sortedProjects = [...userProjects].sort((a, b) => {
    switch (sortBy) {
      case "most-raised":
        return b.raised - a.raised
      case "ending-soon":
        return a.daysLeft - b.daysLeft
      case "recently-added":
      default:
        return Number(b.id) - Number(a.id)
    }
  })

  const totalRaised = userProjects.reduce((sum, p) => sum + p.raised, 0)
  const totalGoal = userProjects.reduce((sum, p) => sum + p.goal, 0)
  const totalBackers = userProjects.reduce((sum, p) => sum + (p.backers || 0), 0)
  const averageProgress = userProjects.length > 0 
    ? Math.round((totalRaised / totalGoal) * 100) 
    : 0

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
          <Briefcase className="h-8 w-8" />
          <h1 className="text-4xl tracking-tight">Mi Dashboard</h1>
        </div>
        <p className="text-xl text-muted-foreground">
          Gestiona y monitorea tus proyectos de crowdfunding
        </p>
      </div>

      {userProjects.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Recaudado</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${totalRaised.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">de ${totalGoal.toLocaleString()}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Progreso Promedio</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{averageProgress}%</div>
                <Progress value={averageProgress} className="mt-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Apoyadores</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalBackers}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Mis Proyectos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{userProjects.length}</div>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Mis Proyectos</h2>
            <div className="flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 bg-background border rounded-md text-sm"
              >
                <option value="recently-added">Más Recientes</option>
                <option value="most-raised">Más Recaudado</option>
                <option value="ending-soon">Terminando Pronto</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sortedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </>
      ) : (
        <Card>
          <CardContent className="pt-12">
            <div className="text-center space-y-4">
              <Briefcase className="h-12 w-12 text-muted-foreground mx-auto opacity-50" />
              <p className="text-muted-foreground">Aún no tienes proyectos</p>
              <Link href="/">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Crear tu Primer Proyecto
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default function CreatorDashboardPage() {
  return (
    <Suspense fallback={null}>
      <CreatorDashboardContent />
    </Suspense>
  )
}

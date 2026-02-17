"use client"

import { Suspense } from "react"
import Link from "next/link"
import { ProjectCard } from "@/components/project-card"
import { Button } from "@/components/ui/button"
import projectsData from "@/data/projects.json"
import { useProjects } from "@/contexts/projects-context"
import { Heart, ArrowLeft } from "lucide-react"

function FavoritesContent() {
  const { userProjects, favorites, isHydrated } = useProjects()

  if (!isHydrated) {
    return null
  }

  const allProjects = [...userProjects, ...projectsData]
  const favoriteProjects = allProjects.filter((p) => favorites.includes(p.id))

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
          <Heart className="h-8 w-8 fill-red-500 text-red-500" />
          <h1 className="text-4xl tracking-tight">Mis Favoritos</h1>
        </div>
        <p className="text-xl text-muted-foreground">
          {favoriteProjects.length} {favoriteProjects.length === 1 ? "proyecto guardado" : "proyectos guardados"}
        </p>
      </div>

      {favoriteProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {favoriteProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-muted-foreground mb-4">Aún no tienes proyectos favoritos</p>
          <Link href="/">
            <Button>Explorar proyectos</Button>
          </Link>
        </div>
      )}
    </div>
  )
}

export default function FavoritesPage() {
  return (
    <Suspense fallback={null}>
      <FavoritesContent />
    </Suspense>
  )
}

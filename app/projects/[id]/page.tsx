"use client"

import React, { useState, useMemo } from "react"
import { notFound } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Share2 } from "lucide-react"
import { categoryIcons, categoryColors } from "@/lib/constants"
import { DonationOverlay } from "@/components/donation-overlay"
import projectsData from "@/data/projects.json"
import { useUnsplashImage } from "@/hooks/use-unsplash-image"
import { useProjects } from "@/contexts/projects-context"

export default function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const [isDonationOverlayOpen, setIsDonationOverlayOpen] = useState(false)
  const resolvedParams = React.use(params)
  const { userProjects, toggleFavorite, isFavorite } = useProjects()

  // Search in both user projects and demo projects
  const project = useMemo(() => {
    const projectId = resolvedParams.id
    // First check user projects
    const userProject = userProjects.find((p) => p.id === projectId)
    if (userProject) return userProject
    // Then check demo projects
    return projectsData.find((p) => p.id === Number.parseInt(projectId))
  }, [resolvedParams.id, userProjects])

  if (!project) {
    notFound()
  }

  const { imageUrl } = useUnsplashImage(project.imageUrl ? "" : project.imageSearchTerm, "regular")
  const displayImageUrl = project.imageUrl || imageUrl || "/placeholder.svg"
  const isFav = isFavorite(project.id)

  const progress = (project.raised / project.goal) * 100
  const Icon = categoryIcons[project.category as keyof typeof categoryIcons]
  const percentageProgress = Math.round(progress)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <CardTitle className="text-3xl">{project.title}</CardTitle>
              <div className="flex items-center mt-2">
                <Icon className={`w-6 h-6 mr-2 ${categoryColors[project.category as keyof typeof categoryColors]}`} />
                <span className={`text-lg ${categoryColors[project.category as keyof typeof categoryColors]}`}>
                  {project.category}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => toggleFavorite(project.id)}
              >
                <Heart className={`h-5 w-5 ${isFav ? "fill-red-500 text-red-500" : ""}`} />
              </Button>
              <Button variant="outline" size="icon">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-64 md:h-96 max-w-3xl mx-auto mb-6 relative rounded-lg overflow-hidden">
            <Image src={displayImageUrl} alt={project.title} fill className="object-cover" />
          </div>
          <p className="text-lg mb-6">{project.description}</p>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">${project.raised.toLocaleString()} recaudados</span>
                <span className="text-sm text-muted-foreground">{percentageProgress}% de la meta</span>
              </div>
              <Progress value={progress} className="h-3" />
              <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span>Meta: ${project.goal.toLocaleString()}</span>
                <span>{project.daysLeft} días restantes</span>
              </div>
            </div>
            {project.backers && (
              <p className="text-sm text-muted-foreground">
                {project.backers} {project.backers === 1 ? "persona apoyó" : "personas apoyaron"} este proyecto
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <Button size="lg" className="w-full" onClick={() => setIsDonationOverlayOpen(true)}>
            Apoya Este Proyecto
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sobre Este Proyecto</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>{project.description}</p>
          <p className="text-muted-foreground">
            Este proyecto es parte de nuestra iniciativa comunitaria para financiar ideas innovadoras que
            generan impacto positivo. Al apoyar este proyecto, contribuyes directamente al logro de sus objetivos.
          </p>
          {project.imageCredit && (
            <p className="text-xs text-muted-foreground">Imagen: {project.imageCredit}</p>
          )}
        </CardContent>
      </Card>

      <DonationOverlay
        isOpen={isDonationOverlayOpen}
        onClose={() => setIsDonationOverlayOpen(false)}
        projectTitle={project.title}
        projectId={project.id}
      />
    </div>
  )
}

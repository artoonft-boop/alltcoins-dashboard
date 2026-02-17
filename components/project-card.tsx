"use client"

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { categoryIcons, categoryColors } from "@/lib/constants"
import type { Project } from "@/lib/types"
import { useUnsplashImage } from "@/hooks/use-unsplash-image"
import { useProjects } from "@/contexts/projects-context"
import { Heart, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function ProjectCard({ project }: { project: Project }) {
  const {
    imageUrl: fetchedImageUrl,
    imageError,
    setImageUrl,
  } = useUnsplashImage(project.imageUrl ? "" : project.imageSearchTerm, "small")
  
  const { toggleFavorite, isFavorite } = useProjects()
  const favorite = isFavorite(project.id)

  const displayImageUrl = project.imageUrl || fetchedImageUrl || "/placeholder.svg"

  const progress = (project.raised / project.goal) * 100
  const Icon = categoryIcons[project.category as keyof typeof categoryIcons]
  const isAtRisk = project.daysLeft < 7 && progress < 50

  return (
    <Card className={`flex flex-col h-full overflow-hidden ${isAtRisk ? "border-destructive" : ""}`}>
      <div className="relative w-full h-32">
        <Image
          src={displayImageUrl || "/placeholder.svg"}
          alt={imageError ? "Error loading image" : project.title}
          fill
          className="object-cover"
          onError={() => setImageUrl("/placeholder.svg")}
        />
        {imageError && !project.imageUrl && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-200 text-gray-500 text-sm">
            {imageError}
          </div>
        )}
      </div>
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <div className="flex-1">
            <CardTitle className="text-lg">{project.title}</CardTitle>
            <div className={`text-sm ${categoryColors[project.category as keyof typeof categoryColors]}`}>
              {project.category}
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => toggleFavorite(project.id)}
            className="ml-2"
          >
            <Heart
              className={`w-5 h-5 ${favorite ? "fill-red-500 text-red-500" : "text-muted-foreground"}`}
            />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        {isAtRisk && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Este proyecto está en riesgo. Menos de 7 días y menos del 50% recaudado.
            </AlertDescription>
          </Alert>
        )}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
        <Progress value={progress} className="mb-2" />
        <div className="flex justify-between text-sm">
          <span>${project.raised.toLocaleString()} recaudado</span>
          <span>${project.goal.toLocaleString()} meta</span>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <span className="text-sm text-muted-foreground">{project.daysLeft} días</span>
        <Button asChild>
          <Link href={`/projects/${project.id}`}>Apoyar</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

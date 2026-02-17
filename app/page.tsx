"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { ProjectCard } from "@/components/project-card"
import { CategoryFilter } from "@/components/category-filter"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import projectsData from "@/data/projects.json"
import { StartProjectOverlay } from "@/components/start-project-overlay"
import { useProjects } from "@/contexts/projects-context"
import { useProjectSearch, type SortOption } from "@/hooks/use-project-search"
import { Search, X } from "lucide-react"

const categories = Array.from(new Set(projectsData.map((project) => project.category)))

function HomeContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const categoryParam = searchParams.get("category")

  const { userProjects, isHydrated } = useProjects()

  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<SortOption>("trending")
  const [isStartProjectOpen, setIsStartProjectOpen] = useState(false)
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false)

  const { favorites } = useProjects()

  useEffect(() => {
    if (categoryParam) {
      const matchedCategory = categories.find((cat) => cat.toLowerCase() === categoryParam.toLowerCase())
      if (matchedCategory) {
        setSelectedCategories([matchedCategory])
      }
    } else {
      setSelectedCategories([])
    }
  }, [categoryParam])

  const handleCategoryChange = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
  }

  const handleClearFilters = () => {
    setSelectedCategories([])
    setSearchQuery("")
    setShowOnlyFavorites(false)
    setSortBy("trending")
    router.push("/", { scroll: false })
  }

  const allProjects = [...userProjects, ...projectsData]
  
  let filteredProjects = useProjectSearch(
    allProjects,
    searchQuery,
    selectedCategories.length > 0 ? selectedCategories : [],
    sortBy
  )

  if (showOnlyFavorites) {
    filteredProjects = filteredProjects.filter(p => favorites.includes(p.id))
  }

  const hasActiveFilters = selectedCategories.length > 0 || searchQuery || showOnlyFavorites || sortBy !== "trending"

  if (!isHydrated) {
    return null
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-5xl tracking-tight">Apoya Nuestra Comunidad</h1>
        <p className="text-xl text-muted-foreground">
          Descubre y financia proyectos increíbles que hacen diferencia en nuestra comunidad global.
        </p>
        <Button size="lg" className="mt-4" onClick={() => setIsStartProjectOpen(true)}>
          Inicia tu Campaña
        </Button>
      </div>

      <div className="space-y-4">
        <div className="flex gap-4 flex-col md:flex-row">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Busca proyectos por título o descripción..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Ordenar por" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="trending">En Tendencia</SelectItem>
              <SelectItem value="most-raised">Más Recaudado</SelectItem>
              <SelectItem value="newest">Más Nuevo</SelectItem>
              <SelectItem value="ending-soon">Terminando Pronto</SelectItem>
              <SelectItem value="alphabetical">Alfabético</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          <Button
            variant={showOnlyFavorites ? "default" : "outline"}
            size="sm"
            onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
          >
            ♥ Favoritos ({favorites.length})
          </Button>
          {selectedCategories.map((cat) => (
            <Badge key={cat} variant="secondary" className="gap-1">
              {cat}
              <button
                onClick={() => handleCategoryChange(cat)}
                className="ml-1 hover:text-destructive"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={handleClearFilters} className="text-muted-foreground">
              Limpiar filtros
            </Button>
          )}
        </div>
      </div>

      <CategoryFilter
        categories={categories}
        selectedCategories={selectedCategories}
        onCategoryChange={handleCategoryChange}
      />

      <div>
        <p className="text-sm text-muted-foreground mb-4">
          {filteredProjects.length} {filteredProjects.length === 1 ? "proyecto encontrado" : "proyectos encontrados"}
        </p>
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No se encontraron proyectos.</p>
          </div>
        )}
      </div>

      <StartProjectOverlay isOpen={isStartProjectOpen} onClose={() => setIsStartProjectOpen(false)} />
    </div>
  )
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <HomeContent />
    </Suspense>
  )
}

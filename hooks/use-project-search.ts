import { useMemo } from "react"
import type { Project } from "@/lib/types"

export type SortOption = "trending" | "most-raised" | "newest" | "ending-soon" | "alphabetical"

export function useProjectSearch(
  projects: Project[],
  searchQuery: string,
  selectedCategories: string[],
  sortBy: SortOption = "trending"
) {
  return useMemo(() => {
    let filtered = [...projects]

    // Search by title and description
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      )
    }

    // Filter by categories
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p) => selectedCategories.includes(p.category))
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "trending":
          // Based on percentage progress and number of backers
          const progressA = (a.raised / a.goal) * 100
          const progressB = (b.raised / b.goal) * 100
          const scoreA = progressA * ((a.backers || 0) + 1)
          const scoreB = progressB * ((b.backers || 0) + 1)
          return scoreB - scoreA

        case "most-raised":
          return b.raised - a.raised

        case "newest":
          // Assuming projects with higher ids are newer
          return Number(b.id) - Number(a.id)

        case "ending-soon":
          return a.daysLeft - b.daysLeft

        case "alphabetical":
          return a.title.localeCompare(b.title)

        default:
          return 0
      }
    })

    return filtered
  }, [projects, searchQuery, selectedCategories, sortBy])
}

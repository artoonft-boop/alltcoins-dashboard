"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { Project } from "@/lib/types"

interface ProjectsContextType {
  userProjects: Project[]
  allProjects: Project[]
  addProject: (project: Project) => void
  updateProject: (id: string | number, updates: Partial<Project>) => void
  deleteProject: (id: string | number) => void
  addDonation: (projectId: string | number, amount: number) => void
  favorites: (string | number)[]
  toggleFavorite: (projectId: string | number) => void
  isFavorite: (projectId: string | number) => boolean
  isHydrated: boolean
}

const ProjectsContext = createContext<ProjectsContextType | undefined>(undefined)

const STORAGE_KEY_PROJECTS = "crowdfunding_user_projects"
const STORAGE_KEY_FAVORITES = "crowdfunding_favorites"
const STORAGE_KEY_DONATIONS = "crowdfunding_donations"

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [userProjects, setUserProjects] = useState<Project[]>([])
  const [favorites, setFavorites] = useState<(string | number)[]>([])
  const [isHydrated, setIsHydrated] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedProjects = localStorage.getItem(STORAGE_KEY_PROJECTS)
      const savedFavorites = localStorage.getItem(STORAGE_KEY_FAVORITES)
      
      if (savedProjects) {
        setUserProjects(JSON.parse(savedProjects))
      }
      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites))
      }
    } catch (error) {
      console.error("Error loading from localStorage:", error)
    }
    setIsHydrated(true)
  }, [])

  // Save projects to localStorage whenever they change
  useEffect(() => {
    if (isHydrated) {
      try {
        localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(userProjects))
      } catch (error) {
        console.error("Error saving projects to localStorage:", error)
      }
    }
  }, [userProjects, isHydrated])

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    if (isHydrated) {
      try {
        localStorage.setItem(STORAGE_KEY_FAVORITES, JSON.stringify(favorites))
      } catch (error) {
        console.error("Error saving favorites to localStorage:", error)
      }
    }
  }, [favorites, isHydrated])

  const addProject = (project: Project) => {
    setUserProjects((prev) => [project, ...prev])
  }

  const updateProject = (id: string | number, updates: Partial<Project>) => {
    setUserProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    )
  }

  const deleteProject = (id: string | number) => {
    setUserProjects((prev) => prev.filter((p) => p.id !== id))
  }

  const addDonation = (projectId: string | number, amount: number) => {
    setUserProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? { ...p, raised: p.raised + amount, backers: (p.backers || 0) + 1 }
          : p
      )
    )
  }

  const toggleFavorite = (projectId: string | number) => {
    setFavorites((prev) =>
      prev.includes(projectId)
        ? prev.filter((id) => id !== projectId)
        : [...prev, projectId]
    )
  }

  const isFavorite = (projectId: string | number) => favorites.includes(projectId)

  // Combine user projects with demo projects (hardcoded)
  const allProjects: Project[] = userProjects

  return (
    <ProjectsContext.Provider
      value={{
        userProjects,
        allProjects,
        addProject,
        updateProject,
        deleteProject,
        addDonation,
        favorites,
        toggleFavorite,
        isFavorite,
        isHydrated,
      }}
    >
      {children}
    </ProjectsContext.Provider>
  )
}

export function useProjects() {
  const context = useContext(ProjectsContext)
  if (context === undefined) {
    throw new Error("useProjects must be used within a ProjectsProvider")
  }
  return context
}

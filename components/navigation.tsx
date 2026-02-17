"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Users, Home, Heart, BarChart3, Briefcase } from "lucide-react"
import { StartProjectOverlay } from "@/components/start-project-overlay"
import { useProjects } from "@/contexts/projects-context"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isStartProjectOpen, setIsStartProjectOpen] = useState(false)
  const { favorites, isHydrated } = useProjects()

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <>
      <nav className="sticky top-0 z-50 bg-secondary/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span className="text-lg font-bold">Crowdfunding Central</span>
            </Link>
            <div className="hidden md:flex space-x-2 items-center">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/">Inicio</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild className="relative">
                <Link href="/favorites">
                  <Heart className="h-4 w-4 mr-1" />
                  Favoritos
                  {isHydrated && favorites.length > 0 && (
                    <span className="ml-1 bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
                      {favorites.length}
                    </span>
                  )}
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/analytics">
                  <BarChart3 className="h-4 w-4 mr-1" />
                  Analytics
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/my-projects">
                  <Briefcase className="h-4 w-4 mr-1" />
                  Mi Dashboard
                </Link>
              </Button>
              <Button variant="default" size="sm" onClick={() => setIsStartProjectOpen(true)}>
                Nuevo Proyecto
              </Button>
            </div>
            <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleMenu} aria-label="Toggle menu">
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        <StartProjectOverlay isOpen={isStartProjectOpen} onClose={() => setIsStartProjectOpen(false)} />
      </nav>

      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background md:hidden">
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            <Button variant="ghost" size="lg" asChild className="text-2xl" onClick={toggleMenu}>
              <Link href="/" className="flex items-center gap-3">
                <Home className="h-6 w-6" />
                Inicio
              </Link>
            </Button>
            <Button variant="ghost" size="lg" asChild className="text-2xl" onClick={toggleMenu}>
              <Link href="/favorites" className="flex items-center gap-3">
                <Heart className="h-6 w-6" />
                Favoritos
              </Link>
            </Button>
            <Button variant="ghost" size="lg" asChild className="text-2xl" onClick={toggleMenu}>
              <Link href="/analytics" className="flex items-center gap-3">
                <BarChart3 className="h-6 w-6" />
                Analytics
              </Link>
            </Button>
            <Button variant="ghost" size="lg" asChild className="text-2xl" onClick={toggleMenu}>
              <Link href="/my-projects" className="flex items-center gap-3">
                <Briefcase className="h-6 w-6" />
                Mi Dashboard
              </Link>
            </Button>
            <Button
              variant="default"
              size="lg"
              className="text-xl px-8"
              onClick={() => {
                setIsStartProjectOpen(true)
                setIsMenuOpen(false)
              }}
            >
              Nuevo Proyecto
            </Button>
            <Button variant="outline" size="lg" className="mt-8 bg-transparent" onClick={toggleMenu}>
              Cerrar Menú
            </Button>
          </div>
        </div>
      )}
    </>
  )
}

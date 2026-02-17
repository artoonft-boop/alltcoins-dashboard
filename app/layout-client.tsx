"use client"

import { ThemeProvider } from "@/components/theme-provider"
import { ProjectsProvider } from "@/contexts/projects-context"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CookieBanner } from "@/components/cookie-banner"
import type React from "react"

export function RootLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <ProjectsProvider>
        <div className="min-h-screen bg-background text-foreground flex flex-col">
          <Navigation />
          <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
            <div className="max-w-4xl mx-auto">{children}</div>
          </main>
          <Footer />
          <CookieBanner />
        </div>
      </ProjectsProvider>
    </ThemeProvider>
  )
}

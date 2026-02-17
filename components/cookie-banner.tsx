"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const consentGiven = localStorage.getItem("cookies_accepted")
    if (!consentGiven) {
      setIsVisible(true)
    }
  }, [])

  const handleAcceptAll = () => {
    localStorage.setItem("cookies_accepted", "all")
    localStorage.setItem("cookies_analytics", "true")
    localStorage.setItem("cookies_advertising", "true")
    setIsVisible(false)
  }

  const handleReject = () => {
    localStorage.setItem("cookies_accepted", "essential")
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-secondary/95 backdrop-blur-sm border-t border-border p-4 z-40">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex-1">
          <h3 className="font-semibold text-sm mb-1">Preferencias de Cookies</h3>
          <p className="text-sm text-muted-foreground">
            Usamos cookies esenciales, analíticas y publicitarias. Lee nuestra{" "}
            <Link href="/cookies" className="underline hover:text-foreground">
              política de cookies
            </Link>
            .
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <Button variant="outline" size="sm" onClick={handleReject}>
            Rechazar
          </Button>
          <Button size="sm" onClick={handleAcceptAll}>
            Aceptar todo
          </Button>
        </div>
        <button
          onClick={handleReject}
          className="absolute top-2 right-2 sm:hidden text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

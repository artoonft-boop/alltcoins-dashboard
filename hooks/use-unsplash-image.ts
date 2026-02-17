"use client"

import { useState, useEffect } from "react"

export function useUnsplashImage(searchTerm: string, size: "small" | "regular" = "small") {
  const [imageUrl, setImageUrl] = useState("/placeholder.svg")
  const [imageError, setImageError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!searchTerm || !searchTerm.trim()) {
      setIsLoading(false)
      return
    }

    async function fetchImage() {
      setIsLoading(true)
      setImageError(null)

      try {
        const response = await fetch(`/api/unsplash?query=${encodeURIComponent(searchTerm)}&per_page=1`)
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        const data = await response.json()
        if (data.results && data.results.length > 0) {
          setImageUrl(data.results[0].urls[size])
        } else {
          setImageError("No image found")
        }
      } catch (error) {
        console.error("Error fetching image:", error instanceof Error ? error.message : String(error))
        setImageError("Failed to load image")
      } finally {
        setIsLoading(false)
      }
    }

    fetchImage()
  }, [searchTerm, size])

  return { imageUrl, imageError, isLoading, setImageUrl }
}

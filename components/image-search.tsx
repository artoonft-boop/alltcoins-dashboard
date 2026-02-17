"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Loader2 } from "lucide-react"
import Image from "next/image"

interface UnsplashImage {
  id: string
  urls: {
    regular: string
    small: string
    thumb: string
  }
  alt_description: string
  user: {
    name: string
    username: string
  }
}

interface ImageSearchProps {
  onSelectImage: (imageUrl: string, credit: string) => void
}

export function ImageSearch({ onSelectImage }: ImageSearchProps) {
  const [query, setQuery] = useState("crowdfunding")
  const [images, setImages] = useState<UnsplashImage[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const searchImages = async () => {
    if (!query.trim()) return

    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/unsplash?query=${encodeURIComponent(query)}&per_page=12`)

      if (!response.ok) {
        throw new Error("Failed to fetch images")
      }

      const data = await response.json()
      setImages(data.results || [])
    } catch (err) {
      setError("Error fetching images. Please try again.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    searchImages()
  }, []) // Removed query from dependencies

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    searchImages()
  }

  const handleSelectImage = (image: UnsplashImage) => {
    const credit = `Photo by ${image.user.name} on Unsplash`
    onSelectImage(image.urls.regular, credit)
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for images..."
          className="flex-1"
        />
        <Button type="submit" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
        </Button>
      </form>

      {error && <p className="text-destructive text-sm">{error}</p>}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {images.map((image) => (
          <div
            key={image.id}
            className="relative aspect-video cursor-pointer rounded-md overflow-hidden border hover:border-primary"
            onClick={() => handleSelectImage(image)}
          >
            <Image
              src={image.urls.small || "/placeholder.svg"}
              alt={image.alt_description || "Unsplash image"}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {loading && (
        <div className="flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      )}

      {!loading && images.length === 0 && (
        <p className="text-center text-muted-foreground">No images found. Try a different search term.</p>
      )}

      <p className="text-xs text-muted-foreground text-center">Images powered by Unsplash</p>
    </div>
  )
}

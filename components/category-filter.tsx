"use client"

import { Button } from "@/components/ui/button"
import { categoryIcons, categoryColors } from "@/lib/constants"

interface CategoryFilterProps {
  categories: string[]
  selectedCategories?: string[]
  selectedCategory?: string
  onCategoryChange: (category: string) => void
}

export function CategoryFilter({
  categories,
  selectedCategories,
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  // Support both old and new API
  const isMultiSelect = selectedCategories !== undefined
  const selected = isMultiSelect ? selectedCategories : (selectedCategory ? [selectedCategory] : [])

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const Icon = categoryIcons[category as keyof typeof categoryIcons]
        const isSelected = selected.includes(category)

        return (
          <Button
            key={category}
            variant={isSelected ? "default" : "outline"}
            className="rounded-full px-3 py-1 text-sm"
            onClick={() => onCategoryChange(category)}
          >
            <Icon className={`w-3 h-3 mr-1 ${categoryColors[category as keyof typeof categoryColors]}`} />
            <span>{category}</span>
          </Button>
        )
      })}
    </div>
  )
}

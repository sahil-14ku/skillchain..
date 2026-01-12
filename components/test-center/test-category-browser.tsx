"use client"

import { Code, Palette, Server, Database, Cloud, Layout, Boxes, LayoutDashboard } from "lucide-react"
import { cn } from "@/lib/utils"
import type React from "react"

interface TestCategoryBrowserProps {
  categories: string[]
  selectedCategory: string | null
  onSelectCategory: (category: string | null) => void
}

const categoryIcons: Record<string, React.ElementType> = {
  Programming: Code,
  Frontend: Layout,
  Backend: Server,
  Database: Database,
  DevOps: Boxes,
  Cloud: Cloud,
  Design: Palette,
  Architecture: LayoutDashboard,
}

export function TestCategoryBrowser({ categories, selectedCategory, onSelectCategory }: TestCategoryBrowserProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={() => onSelectCategory(null)}
        className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-200",
          !selectedCategory
            ? "bg-primary text-primary-foreground border-primary"
            : "border-border hover:border-primary/50 text-muted-foreground hover:text-foreground",
        )}
      >
        All Categories
      </button>

      {categories.map((category) => {
        const Icon = categoryIcons[category] || Code
        const isSelected = selectedCategory === category

        return (
          <button
            key={category}
            onClick={() => onSelectCategory(isSelected ? null : category)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-200",
              isSelected
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border hover:border-primary/50 text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="w-4 h-4" />
            {category}
          </button>
        )
      })}
    </div>
  )
}

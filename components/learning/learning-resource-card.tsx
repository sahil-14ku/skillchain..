"use client"

import { Play, Clock, BookOpen, FileText, Download, Bookmark, CheckCircle2, Circle, FileCode } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { LearningResource } from "@/lib/types"
import { cn } from "@/lib/utils"

interface LearningResourceCardProps {
  resource: LearningResource
  onPlay?: () => void
  onToggleComplete: () => void
}

const typeConfig: Record<string, { icon: typeof Play; label: string; color: string }> = {
  video: { icon: Play, label: "Video", color: "bg-chart-1/20 text-chart-1" },
  article: { icon: BookOpen, label: "Article", color: "bg-chart-2/20 text-chart-2" },
  course: { icon: FileText, label: "Course", color: "bg-primary/20 text-primary" },
  cheatsheet: { icon: Download, label: "Cheatsheet", color: "bg-chart-4/20 text-chart-4" },
  documentation: { icon: FileCode, label: "Docs", color: "bg-chart-5/20 text-chart-5" },
}

const defaultTypeConfig = { icon: BookOpen, label: "Resource", color: "bg-muted text-muted-foreground" }

const levelConfig: Record<string, { color: string }> = {
  beginner: { color: "bg-chart-4/20 text-chart-4 border-chart-4/30" },
  intermediate: { color: "bg-chart-5/20 text-chart-5 border-chart-5/30" },
  advanced: { color: "bg-destructive/20 text-destructive border-destructive/30" },
}

const defaultLevelConfig = { color: "bg-muted text-muted-foreground border-muted" }

export function LearningResourceCard({ resource, onPlay, onToggleComplete }: LearningResourceCardProps) {
  const type = typeConfig[resource.type] || defaultTypeConfig
  const level = levelConfig[resource.level] || defaultLevelConfig
  const TypeIcon = type.icon

  return (
    <div
      className={cn(
        "bg-card border border-border rounded-xl overflow-hidden transition-all duration-200 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5",
        resource.completed && "opacity-75",
      )}
    >
      {/* Thumbnail for videos */}
      {resource.type === "video" && resource.thumbnail && (
        <div className="relative aspect-video bg-secondary">
          <img
            src={resource.thumbnail || "/placeholder.svg"}
            alt={resource.title}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onPlay}
            className="absolute inset-0 flex items-center justify-center bg-background/50 opacity-0 hover:opacity-100 transition-opacity"
          >
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
              <Play className="w-8 h-8 text-primary-foreground ml-1" />
            </div>
          </button>
          <div className="absolute bottom-2 right-2 px-2 py-1 bg-background/80 rounded text-xs text-foreground">
            {resource.duration}
          </div>
        </div>
      )}

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={cn("text-xs", type.color)}>
              <TypeIcon className="w-3 h-3 mr-1" />
              {type.label}
            </Badge>
            <Badge variant="outline" className={cn("text-xs", level.color)}>
              {resource.level}
            </Badge>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
            <Bookmark className="w-4 h-4" />
          </Button>
        </div>

        <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{resource.title}</h3>

        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Badge variant="secondary" className="text-xs">
            {resource.skill}
          </Badge>
          {resource.type !== "video" && (
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {resource.duration}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {resource.type === "video" && onPlay ? (
            <Button onClick={onPlay} size="sm" className="flex-1">
              <Play className="w-4 h-4 mr-2" />
              Watch Now
            </Button>
          ) : resource.type === "cheatsheet" ? (
            <Button size="sm" className="flex-1 bg-transparent" variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          ) : resource.type === "documentation" ? (
            <Button size="sm" className="flex-1 bg-transparent" variant="outline">
              <FileCode className="w-4 h-4 mr-2" />
              View Docs
            </Button>
          ) : (
            <Button size="sm" variant="outline" className="flex-1 bg-transparent">
              <BookOpen className="w-4 h-4 mr-2" />
              Read
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleComplete}
            className={cn("h-9 w-9", resource.completed ? "text-chart-4" : "text-muted-foreground")}
          >
            {resource.completed ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
          </Button>
        </div>
      </div>
    </div>
  )
}

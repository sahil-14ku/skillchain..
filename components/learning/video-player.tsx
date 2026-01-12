"use client"

import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { LearningResource } from "@/lib/types"

interface VideoPlayerProps {
  resource: LearningResource
  onClose: () => void
}

export function VideoPlayer({ resource, onClose }: VideoPlayerProps) {
  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-foreground">{resource.title}</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="aspect-video bg-secondary rounded-xl overflow-hidden">
          {/* Placeholder video player UI */}
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-primary" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="text-muted-foreground">Video player would embed here</p>
              <p className="text-sm text-muted-foreground mt-2">Duration: {resource.duration}</p>
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-card border border-border rounded-xl">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Skill: {resource.skill}</span>
            <span>Level: {resource.level}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

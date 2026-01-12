"use client"

import { CheckCircle2, Circle, Calendar, BookOpen } from "lucide-react"
import type { RoadmapMilestone } from "@/lib/types"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

interface RoadmapTimelineProps {
  milestones: RoadmapMilestone[]
  onToggleMilestone: (id: string) => void
}

export function RoadmapTimeline({ milestones, onToggleMilestone }: RoadmapTimelineProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h2 className="text-lg font-semibold text-foreground mb-6">Learning Timeline</h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-border" />

        <div className="space-y-6">
          {milestones.map((milestone, index) => {
            const isCompleted = milestone.completed
            const isNext = !isCompleted && index > 0 && milestones[index - 1].completed

            return (
              <div key={milestone.id} className="relative pl-14">
                {/* Timeline dot */}
                <button
                  onClick={() => onToggleMilestone(milestone.id)}
                  className={cn(
                    "absolute left-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200",
                    isCompleted
                      ? "bg-chart-4/20 text-chart-4"
                      : isNext
                        ? "bg-primary/20 text-primary ring-2 ring-primary ring-offset-2 ring-offset-background"
                        : "bg-secondary text-muted-foreground",
                  )}
                >
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                </button>

                {/* Milestone card */}
                <div
                  className={cn(
                    "p-4 rounded-xl border transition-all duration-200",
                    isCompleted
                      ? "bg-chart-4/5 border-chart-4/20"
                      : isNext
                        ? "bg-primary/5 border-primary/30"
                        : "bg-secondary/30 border-border",
                  )}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3
                        className={cn(
                          "font-semibold mb-1",
                          isCompleted ? "text-chart-4" : isNext ? "text-primary" : "text-foreground",
                        )}
                      >
                        {milestone.title}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {milestone.estimatedDate}
                      </div>
                    </div>
                    {isNext && <Badge className="bg-primary/20 text-primary border-primary/30">Up Next</Badge>}
                    {isCompleted && <Badge className="bg-chart-4/20 text-chart-4 border-chart-4/30">Completed</Badge>}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {milestone.skills.map((skill) => (
                      <div key={skill} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <BookOpen className="w-3.5 h-3.5" />
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

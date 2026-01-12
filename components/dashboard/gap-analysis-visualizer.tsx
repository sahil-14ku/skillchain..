"use client"

import type { SkillGap } from "@/lib/types"
import { cn } from "@/lib/utils"
import { CheckCircle2, AlertCircle, XCircle } from "lucide-react"

interface GapAnalysisVisualizerProps {
  gaps: SkillGap[]
  targetRole: string
}

export function GapAnalysisVisualizer({ gaps, targetRole }: GapAnalysisVisualizerProps) {
  const statusConfig = {
    proficient: {
      icon: CheckCircle2,
      color: "text-chart-4",
      bg: "bg-chart-4",
      label: "Proficient",
    },
    partial: {
      icon: AlertCircle,
      color: "text-chart-5",
      bg: "bg-chart-5",
      label: "Partial",
    },
    missing: {
      icon: XCircle,
      color: "text-destructive",
      bg: "bg-destructive",
      label: "Missing",
    },
  }

  const proficientCount = gaps.filter((g) => g.status === "proficient").length
  const partialCount = gaps.filter((g) => g.status === "partial").length
  const missingCount = gaps.filter((g) => g.status === "missing").length

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-2">Gap Analysis for {targetRole}</h2>
        <p className="text-sm text-muted-foreground">Comparison between your current skills and role requirements</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-chart-4/10 rounded-lg border border-chart-4/20">
          <div className="text-2xl font-bold text-chart-4">{proficientCount}</div>
          <div className="text-sm text-muted-foreground">Proficient</div>
        </div>
        <div className="p-4 bg-chart-5/10 rounded-lg border border-chart-5/20">
          <div className="text-2xl font-bold text-chart-5">{partialCount}</div>
          <div className="text-sm text-muted-foreground">Partial</div>
        </div>
        <div className="p-4 bg-destructive/10 rounded-lg border border-destructive/20">
          <div className="text-2xl font-bold text-destructive">{missingCount}</div>
          <div className="text-sm text-muted-foreground">Missing</div>
        </div>
      </div>

      {/* Skill Comparison Bars */}
      <div className="space-y-4">
        {gaps.map((gap) => {
          const config = statusConfig[gap.status]
          const StatusIcon = config.icon

          return (
            <div key={gap.skill} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <StatusIcon className={cn("w-4 h-4", config.color)} />
                  <span className="font-medium text-foreground">{gap.skill}</span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-muted-foreground">
                    You: <span className="text-foreground">{gap.yourLevel}%</span>
                  </span>
                  <span className="text-muted-foreground">
                    Required: <span className="text-foreground">{gap.requiredLevel}%</span>
                  </span>
                </div>
              </div>

              <div className="relative h-3 bg-secondary rounded-full overflow-hidden">
                {/* Required level indicator */}
                <div
                  className="absolute top-0 bottom-0 border-r-2 border-foreground/30"
                  style={{ left: `${gap.requiredLevel}%` }}
                />

                {/* Your level bar */}
                <div
                  className={cn("h-full rounded-full transition-all duration-500", config.bg)}
                  style={{ width: `${gap.yourLevel}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-6 border-t border-border flex flex-wrap gap-4">
        {Object.entries(statusConfig).map(([key, config]) => (
          <div key={key} className="flex items-center gap-2 text-sm">
            <div className={cn("w-3 h-3 rounded-full", config.bg)} />
            <span className="text-muted-foreground">{config.label}</span>
          </div>
        ))}
        <div className="flex items-center gap-2 text-sm">
          <div className="w-3 h-0.5 bg-foreground/30" />
          <span className="text-muted-foreground">Required Level</span>
        </div>
      </div>
    </div>
  )
}

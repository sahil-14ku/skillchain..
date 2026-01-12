"use client"

import type { SkillGap } from "@/lib/types"
import { cn } from "@/lib/utils"
import { TrendingUp, AlertTriangle, CheckCircle } from "lucide-react"

interface ReadinessScoreProps {
  score: number
  gaps: SkillGap[]
}

export function ReadinessScore({ score, gaps }: ReadinessScoreProps) {
  const missingSkills = gaps.filter((g) => g.status === "missing")
  const partialSkills = gaps.filter((g) => g.status === "partial")

  const getScoreColor = () => {
    if (score >= 80) return "text-chart-4"
    if (score >= 60) return "text-chart-5"
    return "text-destructive"
  }

  const getScoreLabel = () => {
    if (score >= 80) return "Excellent"
    if (score >= 60) return "Good"
    if (score >= 40) return "Fair"
    return "Needs Work"
  }

  const circumference = 2 * Math.PI * 45
  const strokeDashoffset = circumference - (score / 100) * circumference

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Readiness Score</h3>

      {/* Circular Progress */}
      <div className="flex justify-center mb-6">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-secondary"
            />
            <circle
              cx="64"
              cy="64"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              className={getScoreColor()}
              style={{
                strokeDasharray: circumference,
                strokeDashoffset: strokeDashoffset,
                transition: "stroke-dashoffset 1s ease-out",
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={cn("text-3xl font-bold", getScoreColor())}>{score}%</span>
            <span className="text-xs text-muted-foreground">{getScoreLabel()}</span>
          </div>
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-muted-foreground">{"What's Affecting Your Score"}</h4>

        {missingSkills.length > 0 && (
          <div className="p-3 bg-destructive/10 rounded-lg border border-destructive/20">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-destructive" />
              <span className="text-sm font-medium text-foreground">Missing Skills</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {missingSkills.map((skill) => (
                <span key={skill.skill} className="text-xs px-2 py-1 bg-destructive/20 rounded text-destructive">
                  {skill.skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {partialSkills.length > 0 && (
          <div className="p-3 bg-chart-5/10 rounded-lg border border-chart-5/20">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-chart-5" />
              <span className="text-sm font-medium text-foreground">Needs Improvement</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {partialSkills.map((skill) => (
                <span key={skill.skill} className="text-xs px-2 py-1 bg-chart-5/20 rounded text-chart-5">
                  {skill.skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {score >= 80 && (
          <div className="p-3 bg-chart-4/10 rounded-lg border border-chart-4/20">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-chart-4" />
              <span className="text-sm text-foreground">You&apos;re well-prepared for this role!</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

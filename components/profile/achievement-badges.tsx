"use client"

import type React from "react"

import { Award, Zap, Target, BookOpen, Star, Trophy } from "lucide-react"
import { cn } from "@/lib/utils"

interface Badge {
  id: string
  name: string
  description: string
  icon: React.ElementType
  earned: boolean
  color: string
}

const badges: Badge[] = [
  {
    id: "1",
    name: "First Steps",
    description: "Complete your first skill test",
    icon: Zap,
    earned: true,
    color: "text-chart-5",
  },
  {
    id: "2",
    name: "Quick Learner",
    description: "Complete 5 learning modules",
    icon: BookOpen,
    earned: true,
    color: "text-primary",
  },
  {
    id: "3",
    name: "Certified Pro",
    description: "Earn your first certificate",
    icon: Award,
    earned: true,
    color: "text-chart-4",
  },
  {
    id: "4",
    name: "Goal Setter",
    description: "Complete a roadmap milestone",
    icon: Target,
    earned: true,
    color: "text-chart-1",
  },
  {
    id: "5",
    name: "Rising Star",
    description: "Reach 75% readiness score",
    icon: Star,
    earned: true,
    color: "text-chart-5",
  },
  {
    id: "6",
    name: "Champion",
    description: "Earn 10 certificates",
    icon: Trophy,
    earned: false,
    color: "text-muted-foreground",
  },
]

export function AchievementBadges() {
  const earnedCount = badges.filter((b) => b.earned).length

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Achievements</h3>
        <span className="text-sm text-muted-foreground">
          {earnedCount}/{badges.length}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {badges.map((badge) => {
          const Icon = badge.icon
          return (
            <div
              key={badge.id}
              className={cn(
                "relative flex flex-col items-center p-3 rounded-lg border transition-all",
                badge.earned
                  ? "bg-secondary/50 border-border hover:border-primary/50"
                  : "bg-secondary/20 border-transparent opacity-50",
              )}
              title={badge.description}
            >
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center mb-2",
                  badge.earned ? "bg-background" : "bg-secondary",
                )}
              >
                <Icon className={cn("w-5 h-5", badge.earned ? badge.color : "text-muted-foreground")} />
              </div>
              <span className="text-xs text-center text-muted-foreground line-clamp-2">{badge.name}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

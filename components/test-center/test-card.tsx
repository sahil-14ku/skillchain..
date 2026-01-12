"use client"

import { Clock, HelpCircle, BarChart3, CheckCircle2, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Test {
  id: string
  name: string
  category: string
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert"
  questions: number
  duration: string
  description: string
  passed?: boolean
  bestScore?: number
}

interface TestCardProps {
  test: Test
  onStart: () => void
}

const difficultyConfig = {
  Beginner: { color: "bg-chart-4/20 text-chart-4 border-chart-4/30" },
  Intermediate: { color: "bg-chart-5/20 text-chart-5 border-chart-5/30" },
  Advanced: { color: "bg-primary/20 text-primary border-primary/30" },
  Expert: { color: "bg-destructive/20 text-destructive border-destructive/30" },
}

export function TestCard({ test, onStart }: TestCardProps) {
  const difficulty = difficultyConfig[test.difficulty]

  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-200 hover:shadow-lg hover:shadow-primary/5">
      <div className="flex items-start justify-between mb-4">
        <Badge variant="outline" className={cn("text-xs", difficulty.color)}>
          {test.difficulty}
        </Badge>
        {test.passed !== undefined && (
          <div className="flex items-center gap-1">
            {test.passed ? (
              <CheckCircle2 className="w-4 h-4 text-chart-4" />
            ) : (
              <XCircle className="w-4 h-4 text-destructive" />
            )}
          </div>
        )}
      </div>

      <h3 className="text-lg font-semibold text-foreground mb-2">{test.name}</h3>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{test.description}</p>

      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-4">
        <span className="flex items-center gap-1">
          <HelpCircle className="w-4 h-4" />
          {test.questions} questions
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          {test.duration}
        </span>
      </div>

      {test.bestScore !== undefined && (
        <div className="flex items-center gap-2 mb-4 p-3 bg-secondary/50 rounded-lg">
          <BarChart3 className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Best Score:</span>
          <span className={cn("text-sm font-medium", test.bestScore >= 70 ? "text-chart-4" : "text-destructive")}>
            {test.bestScore}%
          </span>
        </div>
      )}

      <Button onClick={onStart} className="w-full">
        {test.passed !== undefined ? "Retake Test" : "Start Test"}
      </Button>
    </div>
  )
}

import { Target, Calendar, BookOpen, TrendingUp } from "lucide-react"

interface RoadmapStatsProps {
  completedMilestones: number
  totalMilestones: number
  totalSkills: number
  estimatedCompletion: string
}

export function RoadmapStats({
  completedMilestones,
  totalMilestones,
  totalSkills,
  estimatedCompletion,
}: RoadmapStatsProps) {
  const progressPercentage = Math.round((completedMilestones / totalMilestones) * 100)

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="font-semibold text-foreground mb-4">Roadmap Overview</h3>

      {/* Progress Ring */}
      <div className="flex justify-center mb-6">
        <div className="relative w-28 h-28">
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="56"
              cy="56"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-secondary"
            />
            <circle
              cx="56"
              cy="56"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              className="text-primary"
              style={{
                strokeDasharray: 2 * Math.PI * 45,
                strokeDashoffset: 2 * Math.PI * 45 * (1 - progressPercentage / 100),
                transition: "stroke-dashoffset 1s ease-out",
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-foreground">{progressPercentage}%</span>
            <span className="text-xs text-muted-foreground">Complete</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Milestones</span>
          </div>
          <span className="font-medium text-foreground">
            {completedMilestones}/{totalMilestones}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Total Skills</span>
          </div>
          <span className="font-medium text-foreground">{totalSkills}</span>
        </div>

        <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Est. Completion</span>
          </div>
          <span className="font-medium text-foreground">{estimatedCompletion}</span>
        </div>

        <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg border border-primary/20">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary">On Track</span>
          </div>
        </div>
      </div>
    </div>
  )
}

"use client"

import { Play, Award, CheckCircle2, Target } from "lucide-react"

interface Activity {
  id: string
  type: "video" | "test" | "certificate" | "milestone"
  title: string
  description: string
  date: string
}

const mockActivities: Activity[] = [
  {
    id: "1",
    type: "certificate",
    title: "JavaScript Fundamentals",
    description: "Earned certificate with 85% score",
    date: "2 hours ago",
  },
  {
    id: "2",
    type: "video",
    title: "GraphQL Fundamentals",
    description: "Watched 45 minutes of content",
    date: "5 hours ago",
  },
  {
    id: "3",
    type: "test",
    title: "React Advanced Patterns",
    description: "Completed test with 78% score",
    date: "1 day ago",
  },
  {
    id: "4",
    type: "milestone",
    title: "Foundation Skills",
    description: "Completed roadmap milestone",
    date: "2 days ago",
  },
  {
    id: "5",
    type: "video",
    title: "Docker for Developers",
    description: "Started watching course",
    date: "3 days ago",
  },
]

const iconMap = {
  video: Play,
  test: CheckCircle2,
  certificate: Award,
  milestone: Target,
}

const colorMap = {
  video: "bg-chart-2/20 text-chart-2",
  test: "bg-primary/20 text-primary",
  certificate: "bg-chart-4/20 text-chart-4",
  milestone: "bg-chart-5/20 text-chart-5",
}

export function RecentActivity() {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="font-semibold text-foreground mb-6">Recent Activity</h3>

      <div className="space-y-4">
        {mockActivities.map((activity) => {
          const Icon = iconMap[activity.type]
          const color = colorMap[activity.type]

          return (
            <div
              key={activity.id}
              className="flex items-start gap-4 p-3 rounded-lg hover:bg-secondary/30 transition-colors"
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{activity.title}</p>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.date}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

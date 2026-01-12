"use client"

import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface ProgressPoint {
  date: string
  score: number
  change: number
}

const mockProgressData: ProgressPoint[] = [
  { date: "Oct 2025", score: 45, change: 0 },
  { date: "Nov 2025", score: 52, change: 7 },
  { date: "Dec 2025", score: 65, change: 13 },
  { date: "Jan 2026", score: 78, change: 13 },
]

export function ProgressTimeline() {
  const maxScore = Math.max(...mockProgressData.map((p) => p.score))

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="font-semibold text-foreground mb-6">Readiness Score Timeline</h3>

      {/* Chart */}
      <div className="relative h-48 mb-6">
        <div className="absolute inset-0 flex items-end justify-between gap-2">
          {mockProgressData.map((point, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              <div className="relative w-full flex justify-center">
                <div
                  className="w-full max-w-12 bg-primary/20 rounded-t-lg transition-all duration-500"
                  style={{ height: `${(point.score / maxScore) * 160}px` }}
                >
                  <div
                    className="absolute -top-8 left-1/2 -translate-x-1/2 text-sm font-medium text-foreground whitespace-nowrap"
                    style={{ top: `-${(point.score / maxScore) * 160 + 24}px` }}
                  >
                    {point.score}%
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Labels */}
      <div className="flex justify-between">
        {mockProgressData.map((point, index) => (
          <div key={index} className="flex-1 text-center">
            <p className="text-sm text-muted-foreground">{point.date}</p>
            {point.change !== 0 && (
              <div
                className={`flex items-center justify-center gap-1 text-xs ${point.change > 0 ? "text-chart-4" : "text-destructive"}`}
              >
                {point.change > 0 ? (
                  <TrendingUp className="w-3 h-3" />
                ) : point.change < 0 ? (
                  <TrendingDown className="w-3 h-3" />
                ) : (
                  <Minus className="w-3 h-3" />
                )}
                {point.change > 0 ? "+" : ""}
                {point.change}%
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

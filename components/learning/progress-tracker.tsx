interface ProgressTrackerProps {
  completed: number
  total: number
  percentage: number
}

export function ProgressTracker({ completed, total, percentage }: ProgressTrackerProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="font-semibold text-foreground mb-4">Your Progress</h3>

      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-muted-foreground">
          {completed} of {total} completed
        </span>
        <span className="text-sm font-medium text-primary">{percentage}%</span>
      </div>

      <div className="h-3 bg-secondary rounded-full overflow-hidden mb-4">
        <div
          className="h-full bg-primary rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">{total - completed}</div>
          <div className="text-xs text-muted-foreground">Remaining</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-chart-4">{completed}</div>
          <div className="text-xs text-muted-foreground">Completed</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">{percentage}%</div>
          <div className="text-xs text-muted-foreground">Progress</div>
        </div>
      </div>
    </div>
  )
}

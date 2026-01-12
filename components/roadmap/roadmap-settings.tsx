"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Clock, Calendar } from "lucide-react"

interface RoadmapSettingsProps {
  hoursPerWeek: number
  startDate: string
  onHoursChange: (hours: number) => void
  onStartDateChange: (date: string) => void
}

export function RoadmapSettings({ hoursPerWeek, startDate, onHoursChange, onStartDateChange }: RoadmapSettingsProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="font-semibold text-foreground mb-4">Roadmap Settings</h3>

      <div className="space-y-6">
        {/* Hours per week */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              Hours per Week
            </Label>
            <span className="text-sm font-medium text-foreground">{hoursPerWeek}h</span>
          </div>
          <Slider
            value={[hoursPerWeek]}
            onValueChange={([value]) => onHoursChange(value)}
            min={5}
            max={40}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>5h</span>
            <span>40h</span>
          </div>
        </div>

        {/* Start date */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            Start Date
          </Label>
          <Input type="date" value={startDate} onChange={(e) => onStartDateChange(e.target.value)} />
        </div>

        <div className="p-3 bg-secondary/30 rounded-lg text-sm text-muted-foreground">
          <p>
            Adjusting these settings will recalculate your milestone dates based on the estimated time required for each
            skill.
          </p>
        </div>
      </div>
    </div>
  )
}

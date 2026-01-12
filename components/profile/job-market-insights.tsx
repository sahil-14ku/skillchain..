"use client"

import { TrendingUp, DollarSign, Users, Briefcase } from "lucide-react"

export function JobMarketInsights() {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="font-semibold text-foreground mb-4">Job Market Insights</h3>
      <p className="text-sm text-muted-foreground mb-4">For Full Stack Developer role</p>

      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Demand</span>
          </div>
          <div className="flex items-center gap-1 text-chart-4">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">High</span>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Salary Range</span>
          </div>
          <span className="text-sm font-medium text-foreground">$90k - $150k</span>
        </div>

        <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Open Positions</span>
          </div>
          <span className="text-sm font-medium text-foreground">12,450+</span>
        </div>
      </div>

      <div className="mt-4 p-3 bg-primary/10 rounded-lg border border-primary/20">
        <p className="text-sm text-primary font-medium mb-1">Trending Skills</p>
        <div className="flex flex-wrap gap-1.5">
          {["TypeScript", "Next.js", "GraphQL", "AWS"].map((skill) => (
            <span key={skill} className="text-xs px-2 py-1 bg-background rounded text-muted-foreground">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { RoadmapTimeline } from "@/components/roadmap/roadmap-timeline"
import { RoadmapSettings } from "@/components/roadmap/roadmap-settings"
import { RoadmapStats } from "@/components/roadmap/roadmap-stats"
import { Button } from "@/components/ui/button"
import { Download, Share2, Printer, AlertCircle } from "lucide-react"
import { generateRoadmap, recalculateRoadmapDates } from "@/lib/roadmap-generator"
import type { RoadmapMilestone, ExtractedSkill, SkillGap } from "@/lib/types"

export default function RoadmapPage() {
  const [milestones, setMilestones] = useState<RoadmapMilestone[]>([])
  const [hoursPerWeek, setHoursPerWeek] = useState(10)
  const [startDate, setStartDate] = useState(new Date().toISOString().split("T")[0])
  const [targetRole, setTargetRole] = useState<string>("")
  const [totalWeeks, setTotalWeeks] = useState(0)
  const [estimatedCompletion, setEstimatedCompletion] = useState("")
  const [hasAnalysis, setHasAnalysis] = useState(false)

  useEffect(() => {
    // Load analysis from localStorage
    const analysisData = localStorage.getItem("skillchain_analysis")

    if (analysisData) {
      const analysis = JSON.parse(analysisData)
      setHasAnalysis(true)
      setTargetRole(analysis.targetRole || "")

      // Generate roadmap based on analysis
      const roleIdMap: Record<string, string> = {
        "Frontend Developer": "frontend-developer",
        "Full Stack Developer": "fullstack-developer",
        "Backend Developer": "backend-developer",
        "Data Scientist": "data-scientist",
        "DevOps Engineer": "devops-engineer",
        "Mobile Developer": "mobile-developer",
        "Machine Learning Engineer": "ml-engineer",
        "UX Designer": "ux-designer",
        "Product Manager": "product-manager",
        "Security Engineer": "security-engineer",
      }

      const roleId = roleIdMap[analysis.targetRole] || "frontend-developer"
      const roadmap = generateRoadmap(
        roleId,
        analysis.skills as ExtractedSkill[],
        analysis.gaps as SkillGap[],
        hoursPerWeek,
        new Date(startDate),
      )

      setMilestones(roadmap.milestones)
      setTotalWeeks(roadmap.totalWeeks)
      setEstimatedCompletion(roadmap.estimatedCompletionDate)
    }
  }, [])

  // Recalculate when hours or start date changes
  useEffect(() => {
    if (milestones.length > 0) {
      const updatedMilestones = recalculateRoadmapDates(milestones, hoursPerWeek, new Date(startDate))
      setMilestones(updatedMilestones)

      // Update estimated completion
      if (updatedMilestones.length > 0) {
        setEstimatedCompletion(updatedMilestones[updatedMilestones.length - 1].estimatedDate)
      }

      // Recalculate total weeks
      const weeks = Math.ceil(
        (new Date(updatedMilestones[updatedMilestones.length - 1]?.estimatedDate || Date.now()).getTime() -
          new Date(startDate).getTime()) /
          (7 * 24 * 60 * 60 * 1000),
      )
      setTotalWeeks(weeks)
    }
  }, [hoursPerWeek, startDate])

  const completedCount = milestones.filter((m) => m.completed).length
  const totalSkills = milestones.reduce((acc, m) => acc + m.skills.length, 0)

  const handleToggleMilestone = (id: string) => {
    setMilestones((prev) => prev.map((m) => (m.id === id ? { ...m, completed: !m.completed } : m)))

    // Save progress
    const analysisData = localStorage.getItem("skillchain_analysis")
    if (analysisData) {
      const analysis = JSON.parse(analysisData)
      analysis.roadmapProgress = milestones.map((m) => ({
        id: m.id,
        completed: m.id === id ? !m.completed : m.completed,
      }))
      localStorage.setItem("skillchain_analysis", JSON.stringify(analysis))
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const handleExport = () => {
    const data = {
      targetRole,
      milestones,
      totalWeeks,
      estimatedCompletion,
      hoursPerWeek,
      startDate,
      exportedAt: new Date().toISOString(),
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `skillchain-roadmap-${targetRole.toLowerCase().replace(/\s+/g, "-")}.json`
    a.click()
  }

  const handleShare = async () => {
    const shareData = {
      title: `My ${targetRole} Learning Roadmap`,
      text: `Check out my learning roadmap to become a ${targetRole}! ${completedCount}/${milestones.length} milestones completed.`,
      url: window.location.href,
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData)
      } catch (err) {
        console.log("Share cancelled")
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}\n${shareData.url}`)
      alert("Link copied to clipboard!")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16 flex">
        <DashboardSidebar />
        <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-64">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Skill Roadmap</h1>
                <p className="text-muted-foreground">
                  {targetRole
                    ? `Your personalized path to becoming a ${targetRole}`
                    : "Complete a skill analysis to generate your personalized roadmap"}
                </p>
              </div>
              {milestones.length > 0 && (
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent" onClick={handlePrint}>
                    <Printer className="w-4 h-4" />
                    Print
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent" onClick={handleExport}>
                    <Download className="w-4 h-4" />
                    Export
                  </Button>
                  <Button size="sm" className="gap-2" onClick={handleShare}>
                    <Share2 className="w-4 h-4" />
                    Share
                  </Button>
                </div>
              )}
            </div>

            {!hasAnalysis ? (
              <div className="bg-card border border-border rounded-xl p-8 text-center">
                <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">No Analysis Found</h3>
                <p className="text-muted-foreground mb-6">
                  Upload your CV and select a target role to generate a personalized learning roadmap.
                </p>
                <Button onClick={() => (window.location.href = "/dashboard")}>Go to Skill Analysis</Button>
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Main Timeline */}
                <div className="lg:col-span-2">
                  <RoadmapTimeline milestones={milestones} onToggleMilestone={handleToggleMilestone} />
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  <RoadmapStats
                    completedMilestones={completedCount}
                    totalMilestones={milestones.length}
                    totalSkills={totalSkills}
                    estimatedCompletion={estimatedCompletion || "TBD"}
                  />

                  <RoadmapSettings
                    hoursPerWeek={hoursPerWeek}
                    startDate={startDate}
                    onHoursChange={setHoursPerWeek}
                    onStartDateChange={setStartDate}
                  />

                  {/* Progress Summary */}
                  <div className="bg-card border border-border rounded-xl p-6">
                    <h3 className="font-semibold text-foreground mb-4">Progress Summary</h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Overall Progress</span>
                          <span className="font-medium text-foreground">
                            {milestones.length > 0 ? Math.round((completedCount / milestones.length) * 100) : 0}%
                          </span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all duration-500"
                            style={{
                              width: `${milestones.length > 0 ? (completedCount / milestones.length) * 100 : 0}%`,
                            }}
                          />
                        </div>
                      </div>
                      <div className="pt-4 border-t border-border">
                        <p className="text-sm text-muted-foreground">
                          {completedCount === 0
                            ? "Start your journey by completing your first milestone!"
                            : completedCount === milestones.length
                              ? "Congratulations! You've completed all milestones!"
                              : `${milestones.length - completedCount} milestones remaining`}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

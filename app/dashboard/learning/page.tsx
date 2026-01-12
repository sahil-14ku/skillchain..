"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { LearningResourceCard } from "@/components/learning/learning-resource-card"
import { VideoPlayer } from "@/components/learning/video-player"
import { ProgressTracker } from "@/components/learning/progress-tracker"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Filter, BookmarkPlus, AlertCircle } from "lucide-react"
import { generateLearningRecommendations } from "@/lib/learning-recommendations"
import { skillDatabase } from "@/lib/skill-database"
import type { LearningResource, SkillGap, ExtractedSkill } from "@/lib/types"

export default function LearningPage() {
  const [resources, setResources] = useState<(LearningResource & { skillGap?: string; priority?: string })[]>([])
  const [selectedVideo, setSelectedVideo] = useState<LearningResource | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [levelFilter, setLevelFilter] = useState<string>("all")
  const [prioritySkills, setPrioritySkills] = useState<string[]>([])
  const [hasAnalysis, setHasAnalysis] = useState(false)
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    // Load analysis from localStorage
    const analysisData = localStorage.getItem("skillchain_analysis")
    const completedData = localStorage.getItem("skillchain_completed_resources")

    if (completedData) {
      setCompletedIds(new Set(JSON.parse(completedData)))
    }

    if (analysisData) {
      const analysis = JSON.parse(analysisData)
      setHasAnalysis(true)

      // Generate personalized recommendations
      const plan = generateLearningRecommendations(analysis.gaps as SkillGap[], analysis.skills as ExtractedSkill[], 10)

      setPrioritySkills(plan.prioritySkills)

      // Convert recommendations to resources
      const recommendedResources: (LearningResource & { skillGap?: string; priority?: string })[] =
        plan.recommendations.map((rec) => ({
          id: rec.id,
          title: rec.title,
          type: rec.type as LearningResource["type"],
          duration: rec.duration,
          skill: rec.skillGap,
          level: rec.level,
          url: rec.url,
          completed: completedIds.has(rec.id),
          skillGap: rec.skillGap,
          priority: rec.priority,
        }))

      setResources(recommendedResources)
    } else {
      // Show default resources if no analysis
      const defaultResources = generateDefaultResources()
      setResources(defaultResources)
    }
  }, [])

  const generateDefaultResources = (): (LearningResource & { skillGap?: string; priority?: string })[] => {
    const defaults: (LearningResource & { skillGap?: string; priority?: string })[] = []

    const popularSkills = ["JavaScript", "React", "TypeScript", "Node.js", "Python", "Git"]

    for (const skill of popularSkills) {
      const skillInfo = skillDatabase[skill]
      if (skillInfo) {
        for (const resource of skillInfo.learningResources.slice(0, 1)) {
          defaults.push({
            id: resource.id,
            title: resource.title,
            type: resource.type as LearningResource["type"],
            duration: resource.duration,
            skill: skill,
            level: resource.level,
            url: resource.url,
            completed: false,
            skillGap: skill,
            priority: "medium",
          })
        }
      }
    }

    return defaults
  }

  const filteredResources = resources.filter((r) => {
    const matchesSearch =
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.skill.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesLevel = levelFilter === "all" || r.level === levelFilter
    return matchesSearch && matchesLevel
  })

  const handleToggleComplete = (id: string) => {
    setResources((prev) => prev.map((r) => (r.id === id ? { ...r, completed: !r.completed } : r)))

    setCompletedIds((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      localStorage.setItem("skillchain_completed_resources", JSON.stringify([...newSet]))
      return newSet
    })
  }

  const completedCount = resources.filter((r) => r.completed).length
  const progressPercentage = resources.length > 0 ? Math.round((completedCount / resources.length) * 100) : 0

  // Group by skill for focus areas
  const skillGroups = resources.reduce(
    (acc, r) => {
      if (!acc[r.skill]) acc[r.skill] = { total: 0, completed: 0 }
      acc[r.skill].total++
      if (r.completed) acc[r.skill].completed++
      return acc
    },
    {} as Record<string, { total: number; completed: number }>,
  )

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16 flex">
        <DashboardSidebar />
        <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-64">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Learning Path</h1>
              <p className="text-muted-foreground">
                {hasAnalysis
                  ? "Personalized resources based on your skill gaps to advance your career."
                  : "Complete a skill analysis to get personalized learning recommendations."}
              </p>
            </div>

            {/* Video Player Modal */}
            {selectedVideo && <VideoPlayer resource={selectedVideo} onClose={() => setSelectedVideo(null)} />}

            {!hasAnalysis && (
              <div className="bg-chart-5/10 border border-chart-5/20 rounded-xl p-4 mb-6 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-chart-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">No skill analysis found</p>
                  <p className="text-sm text-muted-foreground">
                    Upload your CV and select a target role to get personalized learning recommendations tailored to
                    your skill gaps.
                  </p>
                  <Button size="sm" className="mt-2" onClick={() => (window.location.href = "/dashboard")}>
                    Start Skill Analysis
                  </Button>
                </div>
              </div>
            )}

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Search and Filter */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search resources..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant={levelFilter === "all" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setLevelFilter("all")}
                      className={levelFilter !== "all" ? "bg-transparent" : ""}
                    >
                      All
                    </Button>
                    <Button
                      variant={levelFilter === "beginner" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setLevelFilter("beginner")}
                      className={levelFilter !== "beginner" ? "bg-transparent" : ""}
                    >
                      Beginner
                    </Button>
                    <Button
                      variant={levelFilter === "intermediate" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setLevelFilter("intermediate")}
                      className={levelFilter !== "intermediate" ? "bg-transparent" : ""}
                    >
                      Intermediate
                    </Button>
                    <Button
                      variant={levelFilter === "advanced" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setLevelFilter("advanced")}
                      className={levelFilter !== "advanced" ? "bg-transparent" : ""}
                    >
                      Advanced
                    </Button>
                  </div>
                </div>

                {/* Priority Skills Banner */}
                {prioritySkills.length > 0 && (
                  <div className="bg-primary/10 border border-primary/20 rounded-xl p-4">
                    <h3 className="font-semibold text-foreground mb-2">Priority Skills to Learn</h3>
                    <div className="flex flex-wrap gap-2">
                      {prioritySkills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Resource Tabs */}
                <Tabs defaultValue="all" className="w-full">
                  <TabsList className="grid w-full grid-cols-5 bg-secondary/50">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="video">Videos</TabsTrigger>
                    <TabsTrigger value="article">Articles</TabsTrigger>
                    <TabsTrigger value="course">Courses</TabsTrigger>
                    <TabsTrigger value="documentation">Docs</TabsTrigger>
                  </TabsList>

                  <TabsContent value="all" className="mt-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      {filteredResources.map((resource) => (
                        <LearningResourceCard
                          key={resource.id}
                          resource={resource}
                          onPlay={resource.type === "video" ? () => setSelectedVideo(resource) : undefined}
                          onToggleComplete={() => handleToggleComplete(resource.id)}
                        />
                      ))}
                      {filteredResources.length === 0 && (
                        <div className="col-span-2 text-center py-12 text-muted-foreground">
                          No resources found matching your search.
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  {["video", "article", "course", "documentation"].map((type) => (
                    <TabsContent key={type} value={type} className="mt-6">
                      <div className="grid sm:grid-cols-2 gap-4">
                        {filteredResources
                          .filter((r) => r.type === type)
                          .map((resource) => (
                            <LearningResourceCard
                              key={resource.id}
                              resource={resource}
                              onPlay={resource.type === "video" ? () => setSelectedVideo(resource) : undefined}
                              onToggleComplete={() => handleToggleComplete(resource.id)}
                            />
                          ))}
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <ProgressTracker completed={completedCount} total={resources.length} percentage={progressPercentage} />

                {/* Skill Focus Areas */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-4">Skill Focus Areas</h3>
                  <div className="space-y-3">
                    {Object.entries(skillGroups)
                      .slice(0, 5)
                      .map(([skill, { total, completed }]) => (
                        <div key={skill} className="space-y-1.5">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-foreground">{skill}</span>
                            <span className="text-muted-foreground">
                              {completed}/{total}
                            </span>
                          </div>
                          <div className="h-2 bg-secondary rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full transition-all duration-300"
                              style={{ width: `${total > 0 ? (completed / total) * 100 : 0}%` }}
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-4">Quick Actions</h3>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                      <BookmarkPlus className="w-4 h-4" />
                      View Saved Resources
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-2 bg-transparent"
                      onClick={() => setLevelFilter(levelFilter === "all" ? "beginner" : "all")}
                    >
                      <Filter className="w-4 h-4" />
                      {levelFilter === "all" ? "Show Beginners Only" : "Show All Levels"}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { Button } from "@/components/ui/button"
import {
  User,
  Mail,
  Calendar,
  Award,
  Target,
  TrendingUp,
  Briefcase,
  GraduationCap,
  Edit2,
  Share2,
  Download,
  CheckCircle2,
  Clock,
  BookOpen,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { ExtractedSkill, SkillGap, Certificate, WorkExperience } from "@/lib/types"

interface ProfileData {
  name: string
  email: string
  joinedDate: string
  targetRole: string
  readinessScore: number
  skills: ExtractedSkill[]
  gaps: SkillGap[]
  certificates: Certificate[]
  experience: WorkExperience[]
  completedResources: number
  totalResources: number
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [recentActivity, setRecentActivity] = useState<
    { type: string; title: string; date: string; icon: React.ElementType }[]
  >([])

  useEffect(() => {
    // Load all user data from localStorage
    const userData = localStorage.getItem("skillchain_user")
    const analysisData = localStorage.getItem("skillchain_analysis")
    const completedResources = localStorage.getItem("skillchain_completed_resources")
    const settingsData = localStorage.getItem("skillchain_settings")

    let name = "User"
    let email = ""
    const joinedDate = new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" })

    if (userData) {
      const user = JSON.parse(userData)
      name = user.name || "User"
      email = user.email || ""
    }

    if (settingsData) {
      const settings = JSON.parse(settingsData)
      if (settings.name) name = settings.name
      if (settings.email) email = settings.email
    }

    if (analysisData) {
      const analysis = JSON.parse(analysisData)
      const completedCount = completedResources ? JSON.parse(completedResources).length : 0

      setProfile({
        name,
        email,
        joinedDate,
        targetRole: analysis.targetRole || "Not selected",
        readinessScore: analysis.readinessScore || 0,
        skills: analysis.skills || [],
        gaps: analysis.gaps || [],
        certificates: [],
        experience: [],
        completedResources: completedCount,
        totalResources: 15,
      })

      // Generate recent activity based on analysis
      const activities: { type: string; title: string; date: string; icon: React.ElementType }[] = []

      if (analysis.analyzedAt) {
        activities.push({
          type: "analysis",
          title: `Completed skill analysis for ${analysis.targetRole}`,
          date: new Date(analysis.analyzedAt).toLocaleDateString(),
          icon: Target,
        })
      }

      if (completedCount > 0) {
        activities.push({
          type: "learning",
          title: `Completed ${completedCount} learning resources`,
          date: "Recently",
          icon: BookOpen,
        })
      }

      activities.push({
        type: "joined",
        title: "Joined Skillchain",
        date: joinedDate,
        icon: User,
      })

      setRecentActivity(activities)
    } else {
      setProfile({
        name,
        email,
        joinedDate,
        targetRole: "Not selected",
        readinessScore: 0,
        skills: [],
        gaps: [],
        certificates: [],
        experience: [],
        completedResources: 0,
        totalResources: 0,
      })
    }
  }, [])

  const handleExportProfile = () => {
    if (!profile) return

    const data = {
      profile: {
        name: profile.name,
        email: profile.email,
        targetRole: profile.targetRole,
        readinessScore: profile.readinessScore,
      },
      skills: profile.skills,
      exportedAt: new Date().toISOString(),
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `skillchain-profile-${profile.name.toLowerCase().replace(/\s+/g, "-")}.json`
    a.click()
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  // Calculate skill categories
  const skillsByCategory = profile.skills.reduce(
    (acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = []
      acc[skill.category].push(skill)
      return acc
    },
    {} as Record<string, ExtractedSkill[]>,
  )

  // Get proficient, partial, and missing counts
  const proficientCount = profile.gaps.filter((g) => g.status === "proficient").length
  const partialCount = profile.gaps.filter((g) => g.status === "partial").length
  const missingCount = profile.gaps.filter((g) => g.status === "missing").length

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16 flex">
        <DashboardSidebar />
        <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-64">
          <div className="max-w-5xl mx-auto">
            {/* Profile Header */}
            <div className="bg-card border border-border rounded-xl p-6 mb-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-3xl font-bold text-primary">
                    {profile.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-foreground">{profile.name}</h1>
                    <div className="flex items-center gap-2 text-muted-foreground mt-1">
                      <Mail className="w-4 h-4" />
                      <span>{profile.email || "No email set"}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground mt-1">
                      <Calendar className="w-4 h-4" />
                      <span>Joined {profile.joinedDate}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-transparent gap-2"
                    onClick={() => (window.location.href = "/dashboard/settings")}
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit Profile
                  </Button>
                  <Button variant="outline" size="sm" className="bg-transparent gap-2" onClick={handleExportProfile}>
                    <Download className="w-4 h-4" />
                    Export
                  </Button>
                  <Button size="sm" className="gap-2">
                    <Share2 className="w-4 h-4" />
                    Share
                  </Button>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-secondary/30 rounded-lg p-4 text-center">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-2">
                    <Target className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-2xl font-bold text-foreground">{profile.readinessScore}%</p>
                  <p className="text-sm text-muted-foreground">Readiness Score</p>
                </div>
                <div className="bg-secondary/30 rounded-lg p-4 text-center">
                  <div className="w-10 h-10 rounded-full bg-chart-4/20 flex items-center justify-center mx-auto mb-2">
                    <TrendingUp className="w-5 h-5 text-chart-4" />
                  </div>
                  <p className="text-2xl font-bold text-foreground">{profile.skills.length}</p>
                  <p className="text-sm text-muted-foreground">Skills</p>
                </div>
                <div className="bg-secondary/30 rounded-lg p-4 text-center">
                  <div className="w-10 h-10 rounded-full bg-chart-5/20 flex items-center justify-center mx-auto mb-2">
                    <Award className="w-5 h-5 text-chart-5" />
                  </div>
                  <p className="text-2xl font-bold text-foreground">{profile.certificates.length}</p>
                  <p className="text-sm text-muted-foreground">Certificates</p>
                </div>
                <div className="bg-secondary/30 rounded-lg p-4 text-center">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-2">
                    <Briefcase className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-2xl font-bold text-foreground">{profile.targetRole ? 1 : 0}</p>
                  <p className="text-sm text-muted-foreground">Target Role</p>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Target Role */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    Target Role
                  </h3>
                  <div className="flex items-center justify-between p-4 bg-primary/10 rounded-lg border border-primary/20">
                    <div>
                      <p className="font-semibold text-foreground text-lg">{profile.targetRole}</p>
                      <p className="text-sm text-muted-foreground">
                        {profile.readinessScore >= 80
                          ? "You're ready for this role!"
                          : profile.readinessScore >= 60
                            ? "Almost there, keep learning!"
                            : "Continue building your skills"}
                      </p>
                    </div>
                    <div
                      className={cn(
                        "text-3xl font-bold",
                        profile.readinessScore >= 80
                          ? "text-chart-4"
                          : profile.readinessScore >= 60
                            ? "text-chart-5"
                            : "text-destructive",
                      )}
                    >
                      {profile.readinessScore}%
                    </div>
                  </div>

                  {/* Gap Analysis Summary */}
                  {profile.gaps.length > 0 && (
                    <div className="mt-4 grid grid-cols-3 gap-3">
                      <div className="p-3 bg-chart-4/10 rounded-lg text-center border border-chart-4/20">
                        <p className="text-2xl font-bold text-chart-4">{proficientCount}</p>
                        <p className="text-xs text-muted-foreground">Proficient</p>
                      </div>
                      <div className="p-3 bg-chart-5/10 rounded-lg text-center border border-chart-5/20">
                        <p className="text-2xl font-bold text-chart-5">{partialCount}</p>
                        <p className="text-xs text-muted-foreground">Partial</p>
                      </div>
                      <div className="p-3 bg-destructive/10 rounded-lg text-center border border-destructive/20">
                        <p className="text-2xl font-bold text-destructive">{missingCount}</p>
                        <p className="text-xs text-muted-foreground">Missing</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Skills by Category */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    Skills Overview
                  </h3>

                  {Object.keys(skillsByCategory).length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">No skills analyzed yet</p>
                      <Button className="mt-4" onClick={() => (window.location.href = "/dashboard")}>
                        Start Skill Analysis
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {Object.entries(skillsByCategory).map(([category, skills]) => (
                        <div key={category}>
                          <h4 className="text-sm font-medium text-muted-foreground mb-3">{category}</h4>
                          <div className="space-y-2">
                            {skills.slice(0, 5).map((skill) => (
                              <div key={skill.name} className="space-y-1">
                                <div className="flex justify-between text-sm">
                                  <span className="text-foreground">{skill.name}</span>
                                  <span className="text-muted-foreground">{skill.confidence}%</span>
                                </div>
                                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                  <div
                                    className={cn(
                                      "h-full rounded-full transition-all duration-500",
                                      skill.confidence >= 80
                                        ? "bg-chart-4"
                                        : skill.confidence >= 60
                                          ? "bg-primary"
                                          : "bg-chart-5",
                                    )}
                                    style={{ width: `${skill.confidence}%` }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Learning Progress */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    Learning Progress
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Resources Completed</span>
                        <span className="font-medium text-foreground">
                          {profile.completedResources} / {profile.totalResources}
                        </span>
                      </div>
                      <div className="h-3 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-500"
                          style={{
                            width: `${profile.totalResources > 0 ? (profile.completedResources / profile.totalResources) * 100 : 0}%`,
                          }}
                        />
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      className="w-full bg-transparent"
                      onClick={() => (window.location.href = "/dashboard/learning")}
                    >
                      Continue Learning
                    </Button>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Recent Activity */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-4">Recent Activity</h3>
                  <div className="space-y-4">
                    {recentActivity.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No recent activity</p>
                    ) : (
                      recentActivity.map((activity, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div
                            className={cn(
                              "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                              activity.type === "analysis"
                                ? "bg-primary/20"
                                : activity.type === "learning"
                                  ? "bg-chart-4/20"
                                  : "bg-secondary",
                            )}
                          >
                            <activity.icon
                              className={cn(
                                "w-4 h-4",
                                activity.type === "analysis"
                                  ? "text-primary"
                                  : activity.type === "learning"
                                    ? "text-chart-4"
                                    : "text-muted-foreground",
                              )}
                            />
                          </div>
                          <div>
                            <p className="text-sm text-foreground">{activity.title}</p>
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {activity.date}
                            </p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-4">Quick Actions</h3>
                  <div className="space-y-2">
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-2 bg-transparent"
                      onClick={() => (window.location.href = "/dashboard")}
                    >
                      <Target className="w-4 h-4" />
                      New Skill Analysis
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-2 bg-transparent"
                      onClick={() => (window.location.href = "/test-center")}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Take a Skill Test
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-2 bg-transparent"
                      onClick={() => (window.location.href = "/dashboard/roadmap")}
                    >
                      <TrendingUp className="w-4 h-4" />
                      View Roadmap
                    </Button>
                  </div>
                </div>

                {/* Achievements */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-4">Achievements</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { name: "First Analysis", earned: profile.skills.length > 0 },
                      { name: "5 Skills", earned: profile.skills.length >= 5 },
                      { name: "10 Skills", earned: profile.skills.length >= 10 },
                      { name: "Learning Started", earned: profile.completedResources > 0 },
                      { name: "50% Ready", earned: profile.readinessScore >= 50 },
                      { name: "Role Ready", earned: profile.readinessScore >= 80 },
                    ].map((achievement) => (
                      <div
                        key={achievement.name}
                        className={cn(
                          "aspect-square rounded-lg flex flex-col items-center justify-center p-2 text-center",
                          achievement.earned
                            ? "bg-primary/20 border border-primary/30"
                            : "bg-secondary/30 border border-border opacity-50",
                        )}
                      >
                        <Award
                          className={cn("w-6 h-6 mb-1", achievement.earned ? "text-primary" : "text-muted-foreground")}
                        />
                        <span className="text-xs text-foreground">{achievement.name}</span>
                      </div>
                    ))}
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

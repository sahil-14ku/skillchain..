"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { CVUploadZone } from "@/components/dashboard/cv-upload-zone"
import { SkillExtractionDisplay } from "@/components/dashboard/skill-extraction-display"
import { RoleSelector } from "@/components/dashboard/role-selector"
import { GapAnalysisVisualizer } from "@/components/dashboard/gap-analysis-visualizer"
import { ReadinessScore } from "@/components/dashboard/readiness-score"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { LoginModal } from "@/components/auth/login-modal"
import { parseCV } from "@/lib/cv-parser"
import { roleRequirements, calculateGapAnalysis, calculateReadinessScore } from "@/lib/role-requirements"
import type { ExtractedSkill, SelectedRole, SkillGap, ParsedCV } from "@/lib/types"

export default function DashboardPage() {
  const [user, setUser] = useState<{ name: string; email: string; type: "user" | "company" } | null>(null)
  const [showLogin, setShowLogin] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [extractedSkills, setExtractedSkills] = useState<ExtractedSkill[]>([])
  const [selectedRole, setSelectedRole] = useState<SelectedRole | null>(null)
  const [skillGaps, setSkillGaps] = useState<SkillGap[]>([])
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [parsedCV, setParsedCV] = useState<ParsedCV | null>(null)
  const [readinessScore, setReadinessScore] = useState(0)

  useEffect(() => {
    const storedUser = localStorage.getItem("skillchain_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    } else {
      setShowLogin(true)
    }
  }, [])

  const handleLogin = (userData: { name: string; email: string; type: "user" | "company" }) => {
    setUser(userData)
    localStorage.setItem("skillchain_user", JSON.stringify(userData))
    setShowLogin(false)
    if (userData.type === "company") {
      window.location.href = "/company"
    }
  }

  const handleFileUpload = async (file: File) => {
    setUploadedFile(file)
    setIsAnalyzing(true)
    setSelectedRole(null)
    setSkillGaps([])
    setReadinessScore(0)

    try {
      const text = await readFileAsText(file)

      // Simulate AI processing time
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const parsed = parseCV(text)
      setParsedCV(parsed)
      setExtractedSkills(parsed.skills)

      // Update user name if found in CV
      if (parsed.name && user) {
        const updatedUser = { ...user, name: parsed.name }
        setUser(updatedUser)
        localStorage.setItem("skillchain_user", JSON.stringify(updatedUser))
      }
    } catch (error) {
      console.error("Error parsing CV:", error)
    }

    setIsAnalyzing(false)
  }

  const readFileAsText = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => resolve(e.target?.result as string)
      reader.onerror = reject
      reader.readAsText(file)
    })
  }

  const handleRoleSelect = async (role: SelectedRole) => {
    setSelectedRole(role)

    // Map role title to role ID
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

    const roleId = roleIdMap[role.title] || "frontend-developer"
    const requirements = roleRequirements.find((r) => r.roleId === roleId)

    if (requirements) {
      // Simulate analysis time
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const gaps = calculateGapAnalysis(extractedSkills, requirements.requiredSkills)
      setSkillGaps(gaps)

      const score = calculateReadinessScore(gaps)
      setReadinessScore(score)

      // Save analysis to localStorage for profile
      localStorage.setItem(
        "skillchain_analysis",
        JSON.stringify({
          skills: extractedSkills,
          targetRole: role.title,
          gaps,
          readinessScore: score,
          analyzedAt: new Date().toISOString(),
        }),
      )
    }
  }

  const handleSkillUpdate = (skills: ExtractedSkill[]) => {
    setExtractedSkills(skills)

    // Recalculate gap analysis if role is selected
    if (selectedRole) {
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

      const roleId = roleIdMap[selectedRole.title] || "frontend-developer"
      const requirements = roleRequirements.find((r) => r.roleId === roleId)

      if (requirements) {
        const gaps = calculateGapAnalysis(skills, requirements.requiredSkills)
        setSkillGaps(gaps)
        setReadinessScore(calculateReadinessScore(gaps))
      }
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} onLoginClick={() => setShowLogin(true)} />
      <div className="pt-16 flex">
        <DashboardSidebar />
        <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-64">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Skill Analysis Dashboard</h1>
              <p className="text-muted-foreground">Upload your CV and discover your skill gaps for your dream role.</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Main Content - CV Upload & Skills */}
              <div className="lg:col-span-2 space-y-6">
                <CVUploadZone onFileUpload={handleFileUpload} isAnalyzing={isAnalyzing} uploadedFile={uploadedFile} />

                {parsedCV && extractedSkills.length > 0 && (
                  <div className="bg-card border border-border rounded-xl p-6">
                    <h3 className="font-semibold text-foreground mb-4">CV Summary</h3>
                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                      {parsedCV.name && (
                        <div>
                          <span className="text-muted-foreground">Name: </span>
                          <span className="text-foreground font-medium">{parsedCV.name}</span>
                        </div>
                      )}
                      {parsedCV.email && (
                        <div>
                          <span className="text-muted-foreground">Email: </span>
                          <span className="text-foreground font-medium">{parsedCV.email}</span>
                        </div>
                      )}
                      <div>
                        <span className="text-muted-foreground">Skills Found: </span>
                        <span className="text-primary font-medium">{extractedSkills.length}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Certifications: </span>
                        <span className="text-foreground font-medium">
                          {parsedCV.certifications.length || "None detected"}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {extractedSkills.length > 0 && (
                  <SkillExtractionDisplay skills={extractedSkills} onSkillsUpdate={handleSkillUpdate} />
                )}

                {extractedSkills.length > 0 && (
                  <RoleSelector onRoleSelect={handleRoleSelect} selectedRole={selectedRole} />
                )}

                {skillGaps.length > 0 && selectedRole && (
                  <GapAnalysisVisualizer gaps={skillGaps} targetRole={selectedRole.title} />
                )}
              </div>

              {/* Sidebar - Readiness Score */}
              <div className="space-y-6">
                {skillGaps.length > 0 && <ReadinessScore score={readinessScore} gaps={skillGaps} />}

                {!extractedSkills.length && (
                  <div className="bg-card border border-border rounded-xl p-6">
                    <h3 className="font-semibold text-foreground mb-3">Quick Start</h3>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                          1
                        </span>
                        <span>Upload your CV in PDF, DOCX, or TXT format</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                          2
                        </span>
                        <span>Review and edit your extracted skills</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                          3
                        </span>
                        <span>Select your target role for gap analysis</span>
                      </li>
                    </ul>
                  </div>
                )}

                {skillGaps.length > 0 && (
                  <div className="bg-card border border-border rounded-xl p-6">
                    <h3 className="font-semibold text-foreground mb-4">Recommendations</h3>
                    <div className="space-y-3">
                      {skillGaps
                        .filter((g) => g.status === "missing")
                        .slice(0, 3)
                        .map((gap) => (
                          <div
                            key={gap.skill}
                            className="p-3 bg-destructive/10 rounded-lg border border-destructive/20"
                          >
                            <p className="text-sm font-medium text-foreground">{gap.skill}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              Priority skill - Consider taking courses or certifications
                            </p>
                          </div>
                        ))}
                      {skillGaps
                        .filter((g) => g.status === "partial")
                        .slice(0, 2)
                        .map((gap) => (
                          <div key={gap.skill} className="p-3 bg-chart-5/10 rounded-lg border border-chart-5/20">
                            <p className="text-sm font-medium text-foreground">{gap.skill}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              Improve from {gap.yourLevel}% to {gap.requiredLevel}%
                            </p>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>

      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} onLogin={handleLogin} />
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { LoginModal } from "@/components/auth/login-modal"
import {
  Building2,
  Users,
  Award,
  Shield,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  Download,
  TrendingUp,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import type { CompanyUser, VerificationRequest } from "@/lib/types"

// Mock data for company dashboard
const mockUsers: CompanyUser[] = [
  {
    id: "1",
    name: "John Smith",
    email: "john.smith@email.com",
    skills: [
      { name: "React", confidence: 92, category: "Frontend" },
      { name: "TypeScript", confidence: 88, category: "Frontend" },
      { name: "Node.js", confidence: 85, category: "Backend" },
      { name: "PostgreSQL", confidence: 78, category: "Database" },
      { name: "Docker", confidence: 72, category: "DevOps" },
    ],
    certificates: [
      {
        id: "cert-1",
        name: "React Advanced Developer",
        skill: "React",
        score: 92,
        date: "2025-12-15",
        hash: "0x7a3b9c4d5e6f1a2b3c4d5e6f7a8b9c0d1e2f3a4b",
        verified: true,
      },
      {
        id: "cert-2",
        name: "TypeScript Professional",
        skill: "TypeScript",
        score: 88,
        date: "2025-11-20",
        hash: "0x8b4c0d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c",
        verified: true,
      },
    ],
    experience: [
      {
        title: "Senior Frontend Developer",
        company: "TechCorp Inc.",
        duration: "2022 - Present",
        description: "Led frontend development team",
        technologies: ["React", "TypeScript", "Next.js"],
      },
      {
        title: "Frontend Developer",
        company: "StartupXYZ",
        duration: "2020 - 2022",
        description: "Built web applications",
        technologies: ["React", "JavaScript", "CSS"],
      },
    ],
    readinessScore: 87,
    targetRole: "Full Stack Developer",
    verificationStatus: "verified",
    lastActive: "2025-01-10",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    skills: [
      { name: "Python", confidence: 95, category: "Backend" },
      { name: "Machine Learning", confidence: 90, category: "Data Science" },
      { name: "TensorFlow", confidence: 85, category: "Data Science" },
      { name: "SQL", confidence: 82, category: "Database" },
    ],
    certificates: [
      {
        id: "cert-3",
        name: "Machine Learning Expert",
        skill: "Machine Learning",
        score: 94,
        date: "2025-12-01",
        hash: "0x9c5d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d",
        verified: true,
      },
    ],
    experience: [
      {
        title: "Data Scientist",
        company: "AI Solutions",
        duration: "2021 - Present",
        description: "Developed ML models",
        technologies: ["Python", "TensorFlow", "PyTorch"],
      },
    ],
    readinessScore: 91,
    targetRole: "Machine Learning Engineer",
    verificationStatus: "verified",
    lastActive: "2025-01-11",
  },
  {
    id: "3",
    name: "Mike Chen",
    email: "mike.chen@email.com",
    skills: [
      { name: "JavaScript", confidence: 75, category: "Frontend" },
      { name: "React", confidence: 68, category: "Frontend" },
      { name: "CSS", confidence: 80, category: "Frontend" },
    ],
    certificates: [],
    experience: [
      {
        title: "Junior Developer",
        company: "WebAgency",
        duration: "2024 - Present",
        description: "Frontend development",
        technologies: ["HTML", "CSS", "JavaScript"],
      },
    ],
    readinessScore: 62,
    targetRole: "Frontend Developer",
    verificationStatus: "pending",
    lastActive: "2025-01-09",
  },
]

const mockVerificationRequests: VerificationRequest[] = [
  {
    id: "vr-1",
    userId: "3",
    userName: "Mike Chen",
    certificateId: "cert-pending-1",
    certificateName: "JavaScript Fundamentals",
    requestedAt: "2025-01-11T10:30:00",
    status: "pending",
  },
  {
    id: "vr-2",
    userId: "1",
    userName: "John Smith",
    certificateId: "cert-1",
    certificateName: "React Advanced Developer",
    requestedAt: "2025-01-10T14:20:00",
    status: "verified",
  },
]

export default function CompanyDashboardPage() {
  const [user, setUser] = useState<{ name: string; email: string; type: "user" | "company" } | null>(null)
  const [showLogin, setShowLogin] = useState(false)
  const [activeTab, setActiveTab] = useState<"overview" | "candidates" | "verification" | "analytics">("overview")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedUser, setSelectedUser] = useState<CompanyUser | null>(null)
  const [skillFilter, setSkillFilter] = useState("")

  useEffect(() => {
    const storedUser = localStorage.getItem("skillchain_user")
    if (storedUser) {
      const parsed = JSON.parse(storedUser)
      if (parsed.type !== "company") {
        window.location.href = "/dashboard"
        return
      }
      setUser(parsed)
    } else {
      setShowLogin(true)
    }
  }, [])

  const handleLogin = (userData: { name: string; email: string; type: "user" | "company" }) => {
    if (userData.type !== "company") {
      window.location.href = "/dashboard"
      return
    }
    setUser(userData)
    localStorage.setItem("skillchain_user", JSON.stringify(userData))
    setShowLogin(false)
  }

  const filteredUsers = mockUsers.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.targetRole.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesSkill = !skillFilter || u.skills.some((s) => s.name.toLowerCase().includes(skillFilter.toLowerCase()))

    return matchesSearch && matchesSkill
  })

  const stats = {
    totalCandidates: mockUsers.length,
    verifiedCandidates: mockUsers.filter((u) => u.verificationStatus === "verified").length,
    pendingVerifications: mockVerificationRequests.filter((r) => r.status === "pending").length,
    avgReadiness: Math.round(mockUsers.reduce((acc, u) => acc + u.readinessScore, 0) / mockUsers.length),
  }

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} onLoginClick={() => setShowLogin(true)} />
      <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <Building2 className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Company Dashboard</h1>
              <p className="text-muted-foreground">Verify candidates and manage skill assessments</p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.totalCandidates}</p>
                <p className="text-sm text-muted-foreground">Total Candidates</p>
              </div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-chart-4/20 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-chart-4" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.verifiedCandidates}</p>
                <p className="text-sm text-muted-foreground">Verified</p>
              </div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-chart-5/20 flex items-center justify-center">
                <Clock className="w-5 h-5 text-chart-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.pendingVerifications}</p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.avgReadiness}%</p>
                <p className="text-sm text-muted-foreground">Avg. Readiness</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { id: "overview", label: "Overview", icon: Building2 },
            { id: "candidates", label: "Candidates", icon: Users },
            { id: "verification", label: "Verification Requests", icon: Shield },
            { id: "analytics", label: "Analytics", icon: TrendingUp },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap",
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === "candidates" && (
          <div className="space-y-6">
            {/* Search & Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search candidates by name, email, or role..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="relative w-full sm:w-48">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Filter by skill..."
                  value={skillFilter}
                  onChange={(e) => setSkillFilter(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Candidates Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredUsers.map((candidate) => (
                <div
                  key={candidate.id}
                  className="bg-card border border-border rounded-xl p-5 hover:border-primary/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedUser(candidate)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-lg font-bold text-primary">
                        {candidate.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{candidate.name}</h3>
                        <p className="text-sm text-muted-foreground">{candidate.targetRole}</p>
                      </div>
                    </div>
                    <span
                      className={cn(
                        "px-2 py-1 rounded-full text-xs font-medium",
                        candidate.verificationStatus === "verified"
                          ? "bg-chart-4/20 text-chart-4"
                          : candidate.verificationStatus === "pending"
                            ? "bg-chart-5/20 text-chart-5"
                            : "bg-destructive/20 text-destructive",
                      )}
                    >
                      {candidate.verificationStatus}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Readiness Score</span>
                      <span
                        className={cn(
                          "font-semibold",
                          candidate.readinessScore >= 80
                            ? "text-chart-4"
                            : candidate.readinessScore >= 60
                              ? "text-chart-5"
                              : "text-destructive",
                        )}
                      >
                        {candidate.readinessScore}%
                      </span>
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground mb-2">Top Skills</p>
                      <div className="flex flex-wrap gap-1.5">
                        {candidate.skills.slice(0, 4).map((skill) => (
                          <span key={skill.name} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-md">
                            {skill.name}
                          </span>
                        ))}
                        {candidate.skills.length > 4 && (
                          <span className="text-xs px-2 py-1 bg-secondary text-muted-foreground rounded-md">
                            +{candidate.skills.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Certificates</span>
                      <span className="font-medium text-foreground flex items-center gap-1">
                        <Award className="w-4 h-4 text-primary" />
                        {candidate.certificates.length}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "verification" && (
          <div className="space-y-4">
            {mockVerificationRequests.map((request) => (
              <div key={request.id} className="bg-card border border-border rounded-xl p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center",
                        request.status === "pending"
                          ? "bg-chart-5/20"
                          : request.status === "verified"
                            ? "bg-chart-4/20"
                            : "bg-destructive/20",
                      )}
                    >
                      {request.status === "pending" ? (
                        <Clock className="w-5 h-5 text-chart-5" />
                      ) : request.status === "verified" ? (
                        <CheckCircle2 className="w-5 h-5 text-chart-4" />
                      ) : (
                        <XCircle className="w-5 h-5 text-destructive" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{request.certificateName}</h3>
                      <p className="text-sm text-muted-foreground">
                        Requested by {request.userName} on {new Date(request.requestedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  {request.status === "pending" && (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="bg-transparent text-chart-4 border-chart-4 hover:bg-chart-4/10"
                      >
                        <CheckCircle2 className="w-4 h-4 mr-1" />
                        Verify
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="bg-transparent text-destructive border-destructive hover:bg-destructive/10"
                      >
                        <XCircle className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "overview" && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Candidates */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4">Recent Candidates</h3>
              <div className="space-y-4">
                {mockUsers.slice(0, 3).map((candidate) => (
                  <div key={candidate.id} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-semibold text-primary">
                        {candidate.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{candidate.name}</p>
                        <p className="text-sm text-muted-foreground">{candidate.targetRole}</p>
                      </div>
                    </div>
                    <Button size="sm" variant="ghost" onClick={() => setSelectedUser(candidate)}>
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Pending Verifications */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4">Pending Verifications</h3>
              <div className="space-y-4">
                {mockVerificationRequests.filter((r) => r.status === "pending").length === 0 ? (
                  <p className="text-muted-foreground text-sm">No pending verifications</p>
                ) : (
                  mockVerificationRequests
                    .filter((r) => r.status === "pending")
                    .map((request) => (
                      <div
                        key={request.id}
                        className="flex items-center justify-between p-3 bg-chart-5/10 rounded-lg border border-chart-5/20"
                      >
                        <div>
                          <p className="font-medium text-foreground">{request.certificateName}</p>
                          <p className="text-sm text-muted-foreground">{request.userName}</p>
                        </div>
                        <Button size="sm" className="bg-chart-5 hover:bg-chart-5/90">
                          Review
                        </Button>
                      </div>
                    ))
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "analytics" && (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4">Skills Distribution</h3>
              <div className="space-y-3">
                {["React", "Python", "TypeScript", "Node.js", "Machine Learning"].map((skill) => {
                  const count = mockUsers.filter((u) => u.skills.some((s) => s.name === skill)).length
                  const percentage = (count / mockUsers.length) * 100
                  return (
                    <div key={skill} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground">{skill}</span>
                        <span className="text-muted-foreground">{count} candidates</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${percentage}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4">Readiness Overview</h3>
              <div className="space-y-3">
                {[
                  {
                    label: "High Readiness (80%+)",
                    count: mockUsers.filter((u) => u.readinessScore >= 80).length,
                    color: "bg-chart-4",
                  },
                  {
                    label: "Medium Readiness (60-79%)",
                    count: mockUsers.filter((u) => u.readinessScore >= 60 && u.readinessScore < 80).length,
                    color: "bg-chart-5",
                  },
                  {
                    label: "Needs Improvement (<60%)",
                    count: mockUsers.filter((u) => u.readinessScore < 60).length,
                    color: "bg-destructive",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={cn("w-3 h-3 rounded-full", item.color)} />
                      <span className="text-foreground">{item.label}</span>
                    </div>
                    <span className="font-semibold text-foreground">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* User Detail Modal */}
        {selectedUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setSelectedUser(null)} />
            <div className="relative bg-card border border-border rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary">
                    {selectedUser.name.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">{selectedUser.name}</h2>
                    <p className="text-muted-foreground">{selectedUser.email}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setSelectedUser(null)}>
                  <XCircle className="w-5 h-5" />
                </Button>
              </div>

              <div className="p-6 space-y-6">
                {/* Status & Score */}
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="bg-secondary/30 rounded-lg p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Status</p>
                    <span
                      className={cn(
                        "px-3 py-1 rounded-full text-sm font-medium",
                        selectedUser.verificationStatus === "verified"
                          ? "bg-chart-4/20 text-chart-4"
                          : "bg-chart-5/20 text-chart-5",
                      )}
                    >
                      {selectedUser.verificationStatus}
                    </span>
                  </div>
                  <div className="bg-secondary/30 rounded-lg p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Readiness</p>
                    <p className="text-2xl font-bold text-primary">{selectedUser.readinessScore}%</p>
                  </div>
                  <div className="bg-secondary/30 rounded-lg p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Target Role</p>
                    <p className="font-semibold text-foreground">{selectedUser.targetRole}</p>
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Skills & Proficiency</h3>
                  <div className="space-y-3">
                    {selectedUser.skills.map((skill) => (
                      <div key={skill.name} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-foreground">{skill.name}</span>
                          <span className="text-muted-foreground">{skill.confidence}%</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className={cn(
                              "h-full rounded-full",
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

                {/* Certificates */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Blockchain Certificates</h3>
                  {selectedUser.certificates.length === 0 ? (
                    <p className="text-muted-foreground text-sm">No certificates yet</p>
                  ) : (
                    <div className="space-y-3">
                      {selectedUser.certificates.map((cert) => (
                        <div key={cert.id} className="bg-secondary/30 rounded-lg p-4 border border-border">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <Award className="w-5 h-5 text-primary" />
                              <span className="font-medium text-foreground">{cert.name}</span>
                            </div>
                            {cert.verified && (
                              <span className="flex items-center gap-1 text-xs text-chart-4">
                                <Shield className="w-3 h-3" />
                                Verified
                              </span>
                            )}
                          </div>
                          <div className="text-sm text-muted-foreground space-y-1">
                            <p>Score: {cert.score}%</p>
                            <p>Date: {new Date(cert.date).toLocaleDateString()}</p>
                            <p className="font-mono text-xs break-all">Hash: {cert.hash}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Experience */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Work Experience</h3>
                  <div className="space-y-3">
                    {selectedUser.experience.map((exp, idx) => (
                      <div key={idx} className="bg-secondary/30 rounded-lg p-4">
                        <p className="font-medium text-foreground">{exp.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {exp.company} · {exp.duration}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {exp.technologies.map((tech) => (
                            <span key={tech} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-md">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button className="flex-1">
                    <Download className="w-4 h-4 mr-2" />
                    Export Profile
                  </Button>
                  {selectedUser.verificationStatus === "pending" && (
                    <Button
                      variant="outline"
                      className="flex-1 bg-transparent text-chart-4 border-chart-4 hover:bg-chart-4/10"
                    >
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Verify User
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} onLogin={handleLogin} />
    </div>
  )
}

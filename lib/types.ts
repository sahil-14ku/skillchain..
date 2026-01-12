export interface ExtractedSkill {
  name: string
  confidence: number
  category: string
}

export interface SelectedRole {
  id: string
  title: string
  category: string
  icon?: string
}

export interface SkillGap {
  skill: string
  yourLevel: number
  requiredLevel: number
  status: "proficient" | "partial" | "missing"
}

export interface LearningResource {
  id: string
  title: string
  type: "video" | "article" | "course" | "cheatsheet"
  duration: string
  skill: string
  level: "beginner" | "intermediate" | "advanced"
  url: string
  thumbnail?: string
  completed?: boolean
}

export interface RoadmapMilestone {
  id: string
  title: string
  skills: string[]
  estimatedDate: string
  completed: boolean
}

export interface TestResult {
  id: string
  testName: string
  category: string
  score: number
  totalQuestions: number
  correctAnswers: number
  date: string
  passed: boolean
}

export interface Certificate {
  id: string
  name: string
  skill: string
  score: number
  date: string
  hash: string
  verified: boolean
}

export interface UserProfile {
  name: string
  email: string
  avatar?: string
  readinessScore: number
  certificatesCount: number
  skillsCount: number
  joinedDate: string
}

export interface Note {
  id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
  tags: string[]
}

export interface ParsedCV {
  rawText: string
  name?: string
  email?: string
  phone?: string
  experience: WorkExperience[]
  education: Education[]
  skills: ExtractedSkill[]
  certifications: string[]
  summary?: string
}

export interface WorkExperience {
  title: string
  company: string
  duration: string
  description: string
  technologies: string[]
}

export interface Education {
  degree: string
  institution: string
  year: string
}

export interface RoleRequirement {
  roleId: string
  roleTitle: string
  category: string
  requiredSkills: RequiredSkill[]
  description: string
}

export interface RequiredSkill {
  name: string
  level: number
  priority: "essential" | "important" | "nice-to-have"
}

export interface CompanyUser {
  id: string
  name: string
  email: string
  avatar?: string
  skills: ExtractedSkill[]
  certificates: Certificate[]
  experience: WorkExperience[]
  readinessScore: number
  targetRole: string
  verificationStatus: "pending" | "verified" | "rejected"
  lastActive: string
}

export interface VerificationRequest {
  id: string
  userId: string
  userName: string
  certificateId: string
  certificateName: string
  requestedAt: string
  status: "pending" | "verified" | "rejected"
}

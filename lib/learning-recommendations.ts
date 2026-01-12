import { skillDatabase, type LearningResource } from "./skill-database"
import type { SkillGap, ExtractedSkill } from "./types"

export interface RecommendedResource extends LearningResource {
  skillGap: string
  priority: "high" | "medium" | "low"
  estimatedTimeToLearn: string
  reason: string
}

export interface LearningPlan {
  totalEstimatedHours: number
  prioritySkills: string[]
  recommendations: RecommendedResource[]
  weeklyPlan: WeeklyMilestone[]
}

export interface WeeklyMilestone {
  week: number
  skills: string[]
  resources: string[]
  goals: string[]
  hoursRequired: number
}

export function generateLearningRecommendations(
  skillGaps: SkillGap[],
  userSkills: ExtractedSkill[],
  hoursPerWeek = 10,
): LearningPlan {
  const recommendations: RecommendedResource[] = []
  const prioritySkills: string[] = []

  // Sort gaps by priority - missing essential skills first
  const sortedGaps = [...skillGaps].sort((a, b) => {
    const priorityOrder = { essential: 0, important: 1, "nice-to-have": 2 }
    const pA = priorityOrder[(a as any).priority as keyof typeof priorityOrder] ?? 2
    const pB = priorityOrder[(b as any).priority as keyof typeof priorityOrder] ?? 2
    if (pA !== pB) return pA - pB
    return b.requiredLevel - b.yourLevel - (a.requiredLevel - a.yourLevel)
  })

  // Generate recommendations for each gap
  for (const gap of sortedGaps) {
    if (gap.status === "proficient") continue

    const skillInfo = skillDatabase[gap.skill]
    if (!skillInfo) continue

    // Determine user's current level and what resources to recommend
    const currentLevel = gap.yourLevel
    let targetLevel: "beginner" | "intermediate" | "advanced"

    if (currentLevel < 40) {
      targetLevel = "beginner"
    } else if (currentLevel < 70) {
      targetLevel = "intermediate"
    } else {
      targetLevel = "advanced"
    }

    // Get appropriate resources
    const appropriateResources = skillInfo.learningResources.filter((r) => {
      if (currentLevel < 30) return r.level === "beginner"
      if (currentLevel < 50) return r.level === "beginner" || r.level === "intermediate"
      if (currentLevel < 70) return r.level === "intermediate"
      return r.level === "intermediate" || r.level === "advanced"
    })

    // Determine priority
    let priority: "high" | "medium" | "low" = "low"
    if (gap.status === "missing" && (gap as any).priority === "essential") {
      priority = "high"
      prioritySkills.push(gap.skill)
    } else if (gap.status === "missing" || (gap as any).priority === "important") {
      priority = "medium"
    }

    // Calculate estimated time to learn
    const levelGap = gap.requiredLevel - gap.yourLevel
    const estimatedHours = Math.ceil(levelGap / 10) * 5 // Rough estimate: 5 hours per 10% improvement
    const estimatedTimeToLearn =
      estimatedHours < 10
        ? `${estimatedHours} hours`
        : estimatedHours < 40
          ? `${Math.ceil(estimatedHours / 10)} weeks`
          : `${Math.ceil(estimatedHours / 40)} months`

    // Generate reason
    const reason = generateLearningReason(gap, skillInfo)

    // Add resources with enhanced info
    for (const resource of appropriateResources.slice(0, 2)) {
      recommendations.push({
        ...resource,
        skillGap: gap.skill,
        priority,
        estimatedTimeToLearn,
        reason,
      })
    }
  }

  // Calculate total estimated hours
  const totalEstimatedHours = recommendations.reduce((total, rec) => {
    const hours = parseHours(rec.duration)
    return total + hours
  }, 0)

  // Generate weekly plan
  const weeklyPlan = generateWeeklyPlan(recommendations, prioritySkills, hoursPerWeek)

  return {
    totalEstimatedHours,
    prioritySkills,
    recommendations: recommendations.slice(0, 15), // Limit to top 15
    weeklyPlan,
  }
}

function generateLearningReason(gap: SkillGap, skillInfo: any): string {
  if (gap.status === "missing") {
    return `${gap.skill} is a required skill for your target role. Start with fundamentals to build a strong foundation.`
  }

  const improvementNeeded = gap.requiredLevel - gap.yourLevel
  if (improvementNeeded > 30) {
    return `Your ${gap.skill} skills need significant improvement. Focus on practical projects and advanced concepts.`
  }

  return `Level up your ${gap.skill} skills from ${gap.yourLevel}% to ${gap.requiredLevel}% to meet role requirements.`
}

function parseHours(duration: string): number {
  const hourMatch = duration.match(/(\d+)\s*h/)
  if (hourMatch) return Number.parseInt(hourMatch[1])

  const minuteMatch = duration.match(/(\d+)\s*m/)
  if (minuteMatch) return Math.ceil(Number.parseInt(minuteMatch[1]) / 60)

  // Default for "Self-paced" or unknown
  return 10
}

function generateWeeklyPlan(
  recommendations: RecommendedResource[],
  prioritySkills: string[],
  hoursPerWeek: number,
): WeeklyMilestone[] {
  const weeklyPlan: WeeklyMilestone[] = []

  // Group recommendations by skill
  const bySkill = recommendations.reduce(
    (acc, rec) => {
      if (!acc[rec.skillGap]) acc[rec.skillGap] = []
      acc[rec.skillGap].push(rec)
      return acc
    },
    {} as Record<string, RecommendedResource[]>,
  )

  // Prioritize high priority skills first
  const skillOrder = [...prioritySkills, ...Object.keys(bySkill).filter((s) => !prioritySkills.includes(s))]

  let currentWeek = 1
  let currentHours = 0
  let currentSkills: string[] = []
  let currentResources: string[] = []
  let currentGoals: string[] = []

  for (const skill of skillOrder) {
    const skillResources = bySkill[skill] || []

    for (const resource of skillResources) {
      const resourceHours = parseHours(resource.duration)

      // Check if adding this resource would exceed weekly hours
      if (currentHours + resourceHours > hoursPerWeek && currentHours > 0) {
        // Save current week
        weeklyPlan.push({
          week: currentWeek,
          skills: [...new Set(currentSkills)],
          resources: currentResources,
          goals: currentGoals,
          hoursRequired: currentHours,
        })

        currentWeek++
        currentHours = 0
        currentSkills = []
        currentResources = []
        currentGoals = []
      }

      currentHours += resourceHours
      currentSkills.push(skill)
      currentResources.push(resource.title)
      currentGoals.push(`Complete ${resource.title} for ${skill}`)
    }
  }

  // Don't forget last week
  if (currentHours > 0) {
    weeklyPlan.push({
      week: currentWeek,
      skills: [...new Set(currentSkills)],
      resources: currentResources,
      goals: currentGoals,
      hoursRequired: currentHours,
    })
  }

  return weeklyPlan.slice(0, 12) // Limit to 12 weeks
}

export function getSkillLearningPath(skillName: string, currentLevel: number): LearningResource[] {
  const skillInfo = skillDatabase[skillName]
  if (!skillInfo) return []

  // Return resources appropriate for user's level
  return skillInfo.learningResources.filter((r) => {
    if (currentLevel < 30) return r.level === "beginner"
    if (currentLevel < 60) return r.level === "beginner" || r.level === "intermediate"
    return true
  })
}

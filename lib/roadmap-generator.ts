import type { SkillGap, ExtractedSkill, RoadmapMilestone } from "./types"
import { roleRequirements } from "./role-requirements"

export interface GeneratedRoadmap {
  milestones: RoadmapMilestone[]
  totalWeeks: number
  estimatedCompletionDate: string
  targetRole: string
  roleDescription: string
}

export function generateRoadmap(
  targetRoleId: string,
  userSkills: ExtractedSkill[],
  skillGaps: SkillGap[],
  hoursPerWeek = 10,
  startDate: Date = new Date(),
): GeneratedRoadmap {
  const role = roleRequirements.find((r) => r.roleId === targetRoleId)
  if (!role) {
    return {
      milestones: [],
      totalWeeks: 0,
      estimatedCompletionDate: "Unknown",
      targetRole: "Unknown",
      roleDescription: "",
    }
  }

  // Group skills by learning phase
  const phases = groupSkillsByPhase(skillGaps, role.requiredSkills)

  // Generate milestones
  const milestones: RoadmapMilestone[] = []
  let currentDate = new Date(startDate)
  let milestoneId = 1

  for (const phase of phases) {
    // Calculate weeks needed for this phase
    const weeksNeeded = Math.ceil(phase.estimatedHours / hoursPerWeek)

    // Add milestone date
    const milestoneDate = new Date(currentDate)
    milestoneDate.setDate(milestoneDate.getDate() + weeksNeeded * 7)

    milestones.push({
      id: String(milestoneId),
      title: phase.title,
      skills: phase.skills,
      estimatedDate: milestoneDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      completed: phase.skills.every((skill) => {
        const userSkill = userSkills.find((s) => s.name === skill)
        const requirement = role.requiredSkills.find((r) => r.name === skill)
        return userSkill && requirement && userSkill.confidence >= requirement.level
      }),
    })

    currentDate = milestoneDate
    milestoneId++
  }

  // Add final "Role Ready" milestone
  const finalDate = new Date(currentDate)
  finalDate.setDate(finalDate.getDate() + 14)

  milestones.push({
    id: String(milestoneId),
    title: "Role Ready",
    skills: ["Interview Prep", "Portfolio Review", "Mock Interviews"],
    estimatedDate: finalDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    completed: false,
  })

  const totalWeeks = Math.ceil((finalDate.getTime() - startDate.getTime()) / (7 * 24 * 60 * 60 * 1000))

  return {
    milestones,
    totalWeeks,
    estimatedCompletionDate: finalDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    targetRole: role.roleTitle,
    roleDescription: role.description,
  }
}

interface LearningPhase {
  title: string
  skills: string[]
  estimatedHours: number
  priority: number
}

function groupSkillsByPhase(
  skillGaps: SkillGap[],
  requiredSkills: { name: string; level: number; priority: string }[],
): LearningPhase[] {
  const phases: LearningPhase[] = []

  // Get missing/partial skills grouped by priority
  const missingEssential = skillGaps
    .filter((g) => g.status === "missing" && requiredSkills.find((r) => r.name === g.skill)?.priority === "essential")
    .map((g) => g.skill)

  const partialEssential = skillGaps
    .filter((g) => g.status === "partial" && requiredSkills.find((r) => r.name === g.skill)?.priority === "essential")
    .map((g) => g.skill)

  const missingImportant = skillGaps
    .filter((g) => g.status === "missing" && requiredSkills.find((r) => r.name === g.skill)?.priority === "important")
    .map((g) => g.skill)

  const partialImportant = skillGaps
    .filter((g) => g.status === "partial" && requiredSkills.find((r) => r.name === g.skill)?.priority === "important")
    .map((g) => g.skill)

  const niceToHave = skillGaps
    .filter(
      (g) =>
        (g.status === "missing" || g.status === "partial") &&
        requiredSkills.find((r) => r.name === g.skill)?.priority === "nice-to-have",
    )
    .map((g) => g.skill)

  // Phase 1: Foundation - Missing essential skills
  if (missingEssential.length > 0) {
    phases.push({
      title: "Foundation Skills",
      skills: missingEssential.slice(0, 4),
      estimatedHours: missingEssential.length * 15,
      priority: 1,
    })
  }

  // Phase 2: Core Development - Partial essential + missing important
  const coreSkills = [...partialEssential, ...missingImportant.slice(0, 2)]
  if (coreSkills.length > 0) {
    phases.push({
      title: "Core Development",
      skills: coreSkills.slice(0, 4),
      estimatedHours: coreSkills.length * 12,
      priority: 2,
    })
  }

  // Phase 3: Skill Enhancement - Remaining important skills
  const enhancementSkills = [...missingImportant.slice(2), ...partialImportant]
  if (enhancementSkills.length > 0) {
    phases.push({
      title: "Skill Enhancement",
      skills: enhancementSkills.slice(0, 4),
      estimatedHours: enhancementSkills.length * 10,
      priority: 3,
    })
  }

  // Phase 4: Advanced Topics - Nice to have skills
  if (niceToHave.length > 0) {
    phases.push({
      title: "Advanced Topics",
      skills: niceToHave.slice(0, 3),
      estimatedHours: niceToHave.length * 8,
      priority: 4,
    })
  }

  // Phase 5: Practical Application
  phases.push({
    title: "Practical Application",
    skills: ["Project Building", "Code Review Practice", "Technical Documentation"],
    estimatedHours: 20,
    priority: 5,
  })

  return phases
}

export function recalculateRoadmapDates(
  milestones: RoadmapMilestone[],
  hoursPerWeek: number,
  startDate: Date,
): RoadmapMilestone[] {
  const currentDate = new Date(startDate)

  return milestones.map((milestone, index) => {
    // Estimate hours for each milestone based on number of skills
    const estimatedHours = milestone.skills.length * 10
    const weeksNeeded = Math.max(1, Math.ceil(estimatedHours / hoursPerWeek))

    currentDate.setDate(currentDate.getDate() + weeksNeeded * 7)

    return {
      ...milestone,
      estimatedDate: currentDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    }
  })
}

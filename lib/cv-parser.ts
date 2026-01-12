import type { ParsedCV, ExtractedSkill, WorkExperience, Education } from "./types"
import { skillDatabase } from "./skill-database"

// Experience level indicators for proficiency estimation
const expertIndicators = [
  "expert",
  "advanced",
  "senior",
  "lead",
  "principal",
  "architect",
  "5+ years",
  "6+ years",
  "7+ years",
  "extensive experience",
  "deep knowledge",
  "mastery",
  "specialist",
]
const intermediateIndicators = [
  "intermediate",
  "proficient",
  "3+ years",
  "4+ years",
  "2+ years",
  "solid experience",
  "strong",
  "good understanding",
  "professional",
]
const beginnerIndicators = [
  "beginner",
  "basic",
  "familiar",
  "junior",
  "entry",
  "1 year",
  "learning",
  "exposure",
  "some experience",
]

// Project/achievement indicators that boost confidence
const achievementIndicators = [
  "built",
  "developed",
  "created",
  "implemented",
  "designed",
  "architected",
  "led",
  "managed",
  "optimized",
  "deployed",
  "launched",
  "scaled",
  "reduced",
  "increased",
  "improved",
]

export function parseCV(text: string): ParsedCV {
  const lowerText = text.toLowerCase()
  const lines = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)

  // Extract contact info
  const emailMatch = text.match(/[\w.-]+@[\w.-]+\.\w+/)
  const phoneMatch = text.match(/[+]?[(]?[0-9]{1,3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}/)

  // Extract name - usually first non-empty line that's not a header
  const nameMatch = extractName(lines)

  // Extract skills with enhanced confidence calculation
  const extractedSkills = extractSkillsFromText(text, lowerText)

  // Extract work experience
  const experience = extractExperience(text)

  // Extract education
  const education = extractEducation(text)

  // Extract certifications
  const certifications = extractCertifications(text)

  // Extract summary
  const summary = extractSummary(text)

  return {
    rawText: text,
    name: nameMatch,
    email: emailMatch?.[0],
    phone: phoneMatch?.[0],
    skills: extractedSkills.sort((a, b) => b.confidence - a.confidence),
    experience,
    education,
    certifications,
    summary,
  }
}

function extractName(lines: string[]): string | undefined {
  // Skip common headers
  const skipPatterns = /^(resume|cv|curriculum vitae|contact|profile|summary|experience|education|skills)/i

  for (const line of lines.slice(0, 5)) {
    if (!skipPatterns.test(line) && line.length > 2 && line.length < 50) {
      // Check if it looks like a name (2-4 words, mostly letters)
      const words = line.split(/\s+/)
      if (words.length >= 1 && words.length <= 4) {
        const isLikelyName = words.every((word) => /^[A-Za-z'-]+$/.test(word))
        if (isLikelyName) {
          return line
        }
      }
    }
  }
  return undefined
}

function extractSkillsFromText(text: string, lowerText: string): ExtractedSkill[] {
  const extractedSkills: ExtractedSkill[] = []
  const skillMentions: Record<string, { count: number; contexts: string[] }> = {}

  // First pass: Find all skill mentions and their contexts
  for (const [skillName, skillInfo] of Object.entries(skillDatabase)) {
    for (const keyword of skillInfo.keywords) {
      const regex = new RegExp(`\\b${keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi")
      let match

      while ((match = regex.exec(lowerText)) !== null) {
        if (!skillMentions[skillName]) {
          skillMentions[skillName] = { count: 0, contexts: [] }
        }
        skillMentions[skillName].count++

        // Extract context (100 chars before and after)
        const contextStart = Math.max(0, match.index - 100)
        const contextEnd = Math.min(lowerText.length, match.index + keyword.length + 100)
        skillMentions[skillName].contexts.push(lowerText.slice(contextStart, contextEnd))
      }
    }
  }

  // Second pass: Calculate confidence based on mentions and context
  for (const [skillName, { count, contexts }] of Object.entries(skillMentions)) {
    const skillInfo = skillDatabase[skillName]
    let confidence = 50 // Base confidence

    // Boost for multiple mentions
    confidence += Math.min(count * 8, 25)

    // Check contexts for experience level indicators
    let hasExpertContext = false
    let hasIntermediateContext = false
    let hasBeginnerContext = false
    let hasAchievementContext = false

    for (const context of contexts) {
      if (expertIndicators.some((ind) => context.includes(ind))) hasExpertContext = true
      if (intermediateIndicators.some((ind) => context.includes(ind))) hasIntermediateContext = true
      if (beginnerIndicators.some((ind) => context.includes(ind))) hasBeginnerContext = true
      if (achievementIndicators.some((ind) => context.includes(ind))) hasAchievementContext = true
    }

    // Adjust confidence based on context
    if (hasExpertContext) confidence += 20
    else if (hasIntermediateContext) confidence += 10
    else if (hasBeginnerContext) confidence -= 15

    if (hasAchievementContext) confidence += 10

    // Check if skill appears in a skills section (higher weight)
    if (lowerText.includes("skills") && isNearSection(lowerText, "skills", skillInfo.keywords[0])) {
      confidence += 10
    }

    // Check for related skills to boost confidence
    const relatedFound = skillInfo.relatedSkills.filter((related) => skillMentions[related] !== undefined).length
    confidence += relatedFound * 3

    // Clamp confidence between 30 and 98
    confidence = Math.max(30, Math.min(98, confidence))

    extractedSkills.push({
      name: skillName,
      confidence,
      category: skillInfo.category,
    })
  }

  return extractedSkills
}

function isNearSection(text: string, sectionName: string, keyword: string): boolean {
  const sectionIndex = text.indexOf(sectionName)
  const keywordIndex = text.indexOf(keyword.toLowerCase())

  if (sectionIndex === -1 || keywordIndex === -1) return false

  // Check if keyword is within 500 chars after section header
  return keywordIndex > sectionIndex && keywordIndex - sectionIndex < 500
}

function extractExperience(text: string): WorkExperience[] {
  const experiences: WorkExperience[] = []
  const lines = text.split("\n")

  // Patterns for job titles
  const titlePatterns = [
    /(senior|junior|lead|principal|staff|mid-level|entry-level)?\s*(software|web|frontend|front-end|backend|back-end|fullstack|full-stack|full stack|mobile|ios|android|devops|cloud|data|machine learning|ml|ai)\s*(developer|engineer|architect|consultant|specialist)/gi,
    /(software|web|frontend|backend|fullstack|mobile)\s*(developer|engineer)/gi,
    /(react|node|python|java|go|rust|angular|vue)\s*developer/gi,
    /(product|project|engineering)\s*manager/gi,
    /(data|ml|machine learning)\s*(scientist|engineer|analyst)/gi,
    /(ux|ui|ux\/ui)\s*(designer|developer|engineer)/gi,
  ]

  // Find experience section
  const expSectionIndex = text.toLowerCase().indexOf("experience")
  if (expSectionIndex === -1) return experiences

  const expSection = text.slice(expSectionIndex, expSectionIndex + 3000)
  const expLines = expSection.split("\n")

  let currentExp: Partial<WorkExperience> | null = null

  for (let i = 0; i < expLines.length && experiences.length < 5; i++) {
    const line = expLines[i].trim()
    if (!line) continue

    // Check for job title
    for (const pattern of titlePatterns) {
      const match = line.match(pattern)
      if (match) {
        // Save previous experience
        if (currentExp?.title) {
          experiences.push({
            title: currentExp.title,
            company: currentExp.company || "Company",
            duration: currentExp.duration || "Present",
            description: currentExp.description || "",
            technologies: currentExp.technologies || [],
          })
        }

        // Start new experience
        currentExp = {
          title: match[0],
          description: "",
          technologies: [],
        }

        // Try to find company name (often on same or next line)
        const companyMatch =
          line.match(/(?:at|@|-)\s*([A-Z][A-Za-z0-9\s&.,]+)/) || expLines[i + 1]?.match(/^([A-Z][A-Za-z0-9\s&.,]+)$/)
        if (companyMatch) {
          currentExp.company = companyMatch[1].trim()
        }

        // Try to find duration
        const durationMatch =
          line.match(/(?:20\d{2})\s*[-–to]\s*(?:20\d{2}|present|current)/i) ||
          expLines[i + 1]?.match(/(?:20\d{2})\s*[-–to]\s*(?:20\d{2}|present|current)/i)
        if (durationMatch) {
          currentExp.duration = durationMatch[0]
        }

        break
      }
    }

    // Add description and find technologies
    if (currentExp && !line.match(/^(education|skills|projects|certifications)/i)) {
      if (currentExp.description && currentExp.description.length < 500) {
        currentExp.description += " " + line
      }

      // Extract technologies from description
      for (const [skillName, skillInfo] of Object.entries(skillDatabase)) {
        for (const keyword of skillInfo.keywords) {
          if (line.toLowerCase().includes(keyword) && !currentExp.technologies?.includes(skillName)) {
            currentExp.technologies = [...(currentExp.technologies || []), skillName]
          }
        }
      }
    }
  }

  // Don't forget last experience
  if (currentExp?.title) {
    experiences.push({
      title: currentExp.title,
      company: currentExp.company || "Company",
      duration: currentExp.duration || "Present",
      description: (currentExp.description || "").slice(0, 300),
      technologies: (currentExp.technologies || []).slice(0, 8),
    })
  }

  return experiences
}

function extractEducation(text: string): Education[] {
  const education: Education[] = []
  const lowerText = text.toLowerCase()

  const degreePatterns = [
    { pattern: /bachelor'?s?\s*(?:of\s*)?(?:science|arts|engineering)\s*(?:in\s*)?([a-z\s]+)?/gi, type: "Bachelor's" },
    {
      pattern: /master'?s?\s*(?:of\s*)?(?:science|arts|engineering|business)\s*(?:in\s*)?([a-z\s]+)?/gi,
      type: "Master's",
    },
    {
      pattern: /b\.?s\.?c?\.?\s*(?:in)?\s*(computer science|software|information technology|it|engineering)/gi,
      type: "B.Sc",
    },
    {
      pattern: /m\.?s\.?c?\.?\s*(?:in)?\s*(computer science|software|information technology|data science)/gi,
      type: "M.Sc",
    },
    { pattern: /ph\.?d\.?\s*(?:in)?\s*([a-z\s]+)?/gi, type: "Ph.D" },
    { pattern: /mba/gi, type: "MBA" },
  ]

  for (const { pattern, type } of degreePatterns) {
    const match = lowerText.match(pattern)
    if (match && !education.find((e) => e.degree === type)) {
      // Try to find year near the degree mention
      const degreeIndex = lowerText.indexOf(match[0])
      const nearbyText = text.slice(Math.max(0, degreeIndex - 50), degreeIndex + 200)
      const yearMatch = nearbyText.match(/20\d{2}|19\d{2}/)

      // Try to find institution
      const institutionMatch = nearbyText.match(
        /(?:from|at)\s*([A-Z][A-Za-z\s]+(?:University|College|Institute|School))/i,
      )

      education.push({
        degree: type,
        institution: institutionMatch?.[1] || "University",
        year: yearMatch?.[0] || "Unknown",
      })
    }
  }

  return education
}

function extractCertifications(text: string): string[] {
  const certs: string[] = []
  const lowerText = text.toLowerCase()

  const certPatterns = [
    {
      pattern:
        /aws\s*(?:certified)?\s*(solutions architect|developer|sysops|devops|cloud practitioner|machine learning)/gi,
      name: "AWS",
    },
    {
      pattern: /google\s*(?:cloud)?\s*(?:certified)?\s*(professional|associate)?\s*(cloud|data|machine learning)/gi,
      name: "Google Cloud",
    },
    { pattern: /azure\s*(?:certified)?\s*(fundamentals|administrator|developer|solutions architect)/gi, name: "Azure" },
    { pattern: /certified\s*scrum\s*(master|product owner|developer)/gi, name: "Scrum" },
    { pattern: /pmp|project management professional/gi, name: "PMP" },
    { pattern: /cissp/gi, name: "CISSP" },
    { pattern: /cka|certified kubernetes administrator/gi, name: "CKA" },
    { pattern: /ckad|certified kubernetes application developer/gi, name: "CKAD" },
    { pattern: /comptia\s*(a\+|network\+|security\+)/gi, name: "CompTIA" },
  ]

  for (const { pattern, name } of certPatterns) {
    const match = text.match(pattern)
    if (match && !certs.find((c) => c.includes(name))) {
      certs.push(match[0])
    }
  }

  return certs
}

function extractSummary(text: string): string | undefined {
  const lines = text.split("\n").filter((l) => l.trim().length > 30)

  // Look for summary/about/profile section
  const summaryHeaders = ["summary", "about", "profile", "objective", "professional summary"]

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].toLowerCase()
    if (summaryHeaders.some((header) => line.includes(header))) {
      // Return next few lines as summary
      return lines
        .slice(i + 1, i + 4)
        .join(" ")
        .slice(0, 500)
    }
  }

  // Fallback: return first substantial paragraph
  const firstParagraph = lines.find((l) => l.length > 100)
  return firstParagraph?.slice(0, 500)
}

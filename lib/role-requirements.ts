import type { RoleRequirement } from "./types"

export const roleRequirements: RoleRequirement[] = [
  {
    roleId: "frontend-developer",
    roleTitle: "Frontend Developer",
    category: "Engineering",
    description: "Build user interfaces and client-side applications",
    requiredSkills: [
      { name: "JavaScript", level: 90, priority: "essential" },
      { name: "React", level: 85, priority: "essential" },
      { name: "TypeScript", level: 80, priority: "essential" },
      { name: "HTML", level: 90, priority: "essential" },
      { name: "CSS", level: 85, priority: "essential" },
      { name: "Tailwind CSS", level: 70, priority: "important" },
      { name: "Redux", level: 65, priority: "important" },
      { name: "Next.js", level: 70, priority: "important" },
      { name: "Git", level: 80, priority: "essential" },
      { name: "Jest", level: 60, priority: "nice-to-have" },
      { name: "Webpack", level: 55, priority: "nice-to-have" },
      { name: "REST APIs", level: 75, priority: "important" },
    ],
  },
  {
    roleId: "fullstack-developer",
    roleTitle: "Full Stack Developer",
    category: "Engineering",
    description: "Develop both frontend and backend of web applications",
    requiredSkills: [
      { name: "JavaScript", level: 90, priority: "essential" },
      { name: "TypeScript", level: 80, priority: "essential" },
      { name: "React", level: 80, priority: "essential" },
      { name: "Node.js", level: 85, priority: "essential" },
      { name: "SQL", level: 75, priority: "essential" },
      { name: "MongoDB", level: 65, priority: "important" },
      { name: "Express.js", level: 70, priority: "important" },
      { name: "REST APIs", level: 85, priority: "essential" },
      { name: "Git", level: 80, priority: "essential" },
      { name: "Docker", level: 60, priority: "important" },
      { name: "AWS", level: 55, priority: "nice-to-have" },
      { name: "CI/CD", level: 50, priority: "nice-to-have" },
    ],
  },
  {
    roleId: "backend-developer",
    roleTitle: "Backend Developer",
    category: "Engineering",
    description: "Build server-side logic and APIs",
    requiredSkills: [
      { name: "Node.js", level: 85, priority: "essential" },
      { name: "Python", level: 75, priority: "important" },
      { name: "SQL", level: 85, priority: "essential" },
      { name: "PostgreSQL", level: 75, priority: "essential" },
      { name: "REST APIs", level: 90, priority: "essential" },
      { name: "GraphQL", level: 65, priority: "important" },
      { name: "Docker", level: 70, priority: "important" },
      { name: "Redis", level: 60, priority: "important" },
      { name: "Git", level: 80, priority: "essential" },
      { name: "Linux", level: 70, priority: "important" },
      { name: "AWS", level: 65, priority: "important" },
      { name: "CI/CD", level: 60, priority: "nice-to-have" },
    ],
  },
  {
    roleId: "data-scientist",
    roleTitle: "Data Scientist",
    category: "Data",
    description: "Analyze data and build predictive models",
    requiredSkills: [
      { name: "Python", level: 90, priority: "essential" },
      { name: "Machine Learning", level: 85, priority: "essential" },
      { name: "Pandas", level: 85, priority: "essential" },
      { name: "NumPy", level: 80, priority: "essential" },
      { name: "Scikit-learn", level: 80, priority: "essential" },
      { name: "TensorFlow", level: 70, priority: "important" },
      { name: "PyTorch", level: 65, priority: "important" },
      { name: "SQL", level: 75, priority: "essential" },
      { name: "Data Analysis", level: 85, priority: "essential" },
      { name: "Git", level: 65, priority: "important" },
    ],
  },
  {
    roleId: "devops-engineer",
    roleTitle: "DevOps Engineer",
    category: "Engineering",
    description: "Manage infrastructure and deployment pipelines",
    requiredSkills: [
      { name: "Docker", level: 90, priority: "essential" },
      { name: "Kubernetes", level: 85, priority: "essential" },
      { name: "AWS", level: 85, priority: "essential" },
      { name: "Linux", level: 90, priority: "essential" },
      { name: "CI/CD", level: 90, priority: "essential" },
      { name: "Terraform", level: 75, priority: "important" },
      { name: "Python", level: 70, priority: "important" },
      { name: "Git", level: 85, priority: "essential" },
      { name: "Nginx", level: 65, priority: "important" },
      { name: "Redis", level: 55, priority: "nice-to-have" },
    ],
  },
  {
    roleId: "mobile-developer",
    roleTitle: "Mobile Developer",
    category: "Engineering",
    description: "Build mobile applications for iOS and Android",
    requiredSkills: [
      { name: "React Native", level: 85, priority: "essential" },
      { name: "JavaScript", level: 85, priority: "essential" },
      { name: "TypeScript", level: 75, priority: "important" },
      { name: "Flutter", level: 70, priority: "important" },
      { name: "Swift", level: 65, priority: "nice-to-have" },
      { name: "Kotlin", level: 65, priority: "nice-to-have" },
      { name: "REST APIs", level: 80, priority: "essential" },
      { name: "Git", level: 75, priority: "essential" },
      { name: "Firebase", level: 70, priority: "important" },
    ],
  },
  {
    roleId: "ml-engineer",
    roleTitle: "Machine Learning Engineer",
    category: "Data",
    description: "Build and deploy machine learning models",
    requiredSkills: [
      { name: "Python", level: 90, priority: "essential" },
      { name: "Machine Learning", level: 90, priority: "essential" },
      { name: "TensorFlow", level: 85, priority: "essential" },
      { name: "PyTorch", level: 80, priority: "essential" },
      { name: "Docker", level: 75, priority: "important" },
      { name: "AWS", level: 70, priority: "important" },
      { name: "Kubernetes", level: 60, priority: "nice-to-have" },
      { name: "SQL", level: 70, priority: "important" },
      { name: "Git", level: 75, priority: "essential" },
    ],
  },
  {
    roleId: "ux-designer",
    roleTitle: "UX Designer",
    category: "Design",
    description: "Design user experiences and interfaces",
    requiredSkills: [
      { name: "Figma", level: 90, priority: "essential" },
      { name: "HTML", level: 65, priority: "important" },
      { name: "CSS", level: 60, priority: "important" },
      { name: "Communication", level: 85, priority: "essential" },
      { name: "Problem Solving", level: 80, priority: "essential" },
    ],
  },
  {
    roleId: "product-manager",
    roleTitle: "Product Manager",
    category: "Management",
    description: "Define product strategy and roadmap",
    requiredSkills: [
      { name: "Agile", level: 85, priority: "essential" },
      { name: "Communication", level: 90, priority: "essential" },
      { name: "Leadership", level: 80, priority: "essential" },
      { name: "Data Analysis", level: 70, priority: "important" },
      { name: "Project Management", level: 85, priority: "essential" },
      { name: "Problem Solving", level: 85, priority: "essential" },
    ],
  },
  {
    roleId: "security-engineer",
    roleTitle: "Security Engineer",
    category: "Engineering",
    description: "Protect systems and data from security threats",
    requiredSkills: [
      { name: "Linux", level: 85, priority: "essential" },
      { name: "Python", level: 75, priority: "important" },
      { name: "AWS", level: 75, priority: "important" },
      { name: "Docker", level: 70, priority: "important" },
      { name: "CI/CD", level: 65, priority: "important" },
      { name: "Git", level: 70, priority: "essential" },
    ],
  },
  {
    roleId: "cloud-architect",
    roleTitle: "Cloud Architect",
    category: "Engineering",
    description: "Design and oversee cloud computing strategy and infrastructure",
    requiredSkills: [
      { name: "AWS", level: 95, priority: "essential" },
      { name: "Azure", level: 85, priority: "essential" },
      { name: "GCP", level: 75, priority: "important" },
      { name: "Kubernetes", level: 90, priority: "essential" },
      { name: "Docker", level: 85, priority: "essential" },
      { name: "Terraform", level: 90, priority: "essential" },
      { name: "Linux", level: 85, priority: "essential" },
      { name: "CI/CD", level: 80, priority: "important" },
      { name: "Python", level: 70, priority: "important" },
      { name: "Networking", level: 80, priority: "essential" },
      { name: "Security", level: 75, priority: "important" },
      { name: "Cost Optimization", level: 70, priority: "important" },
    ],
  },
  {
    roleId: "blockchain-developer",
    roleTitle: "Blockchain Developer",
    category: "Engineering",
    description: "Build decentralized applications and smart contracts",
    requiredSkills: [
      { name: "Solidity", level: 90, priority: "essential" },
      { name: "JavaScript", level: 85, priority: "essential" },
      { name: "TypeScript", level: 75, priority: "important" },
      { name: "Web3.js", level: 85, priority: "essential" },
      { name: "Ethereum", level: 90, priority: "essential" },
      { name: "Smart Contracts", level: 90, priority: "essential" },
      { name: "React", level: 70, priority: "important" },
      { name: "Node.js", level: 70, priority: "important" },
      { name: "Git", level: 75, priority: "essential" },
      { name: "Cryptography", level: 70, priority: "important" },
      { name: "Rust", level: 55, priority: "nice-to-have" },
      { name: "DeFi Protocols", level: 65, priority: "important" },
    ],
  },
  {
    roleId: "cybersecurity-analyst",
    roleTitle: "Cybersecurity Analyst",
    category: "Security",
    description: "Monitor, detect, and respond to security threats",
    requiredSkills: [
      { name: "Network Security", level: 90, priority: "essential" },
      { name: "Linux", level: 85, priority: "essential" },
      { name: "Python", level: 80, priority: "essential" },
      { name: "SIEM Tools", level: 85, priority: "essential" },
      { name: "Penetration Testing", level: 75, priority: "important" },
      { name: "Vulnerability Assessment", level: 85, priority: "essential" },
      { name: "Incident Response", level: 80, priority: "essential" },
      { name: "Firewalls", level: 80, priority: "essential" },
      { name: "Encryption", level: 75, priority: "important" },
      { name: "Compliance", level: 70, priority: "important" },
      { name: "Cloud Security", level: 65, priority: "important" },
      { name: "Forensics", level: 60, priority: "nice-to-have" },
    ],
  },
  {
    roleId: "qa-engineer",
    roleTitle: "QA Engineer",
    category: "Engineering",
    description: "Ensure software quality through testing and automation",
    requiredSkills: [
      { name: "Test Automation", level: 90, priority: "essential" },
      { name: "Selenium", level: 85, priority: "essential" },
      { name: "JavaScript", level: 75, priority: "important" },
      { name: "Python", level: 70, priority: "important" },
      { name: "Jest", level: 80, priority: "essential" },
      { name: "Cypress", level: 80, priority: "essential" },
      { name: "API Testing", level: 85, priority: "essential" },
      { name: "Performance Testing", level: 70, priority: "important" },
      { name: "Git", level: 75, priority: "essential" },
      { name: "CI/CD", level: 70, priority: "important" },
      { name: "SQL", level: 60, priority: "nice-to-have" },
      { name: "Agile", level: 75, priority: "important" },
    ],
  },
  {
    roleId: "data-engineer",
    roleTitle: "Data Engineer",
    category: "Data",
    description: "Build and maintain data pipelines and infrastructure",
    requiredSkills: [
      { name: "Python", level: 90, priority: "essential" },
      { name: "SQL", level: 95, priority: "essential" },
      { name: "Apache Spark", level: 85, priority: "essential" },
      { name: "Apache Kafka", level: 80, priority: "essential" },
      { name: "Airflow", level: 80, priority: "essential" },
      { name: "AWS", level: 75, priority: "important" },
      { name: "Hadoop", level: 70, priority: "important" },
      { name: "ETL", level: 90, priority: "essential" },
      { name: "PostgreSQL", level: 80, priority: "essential" },
      { name: "Docker", level: 70, priority: "important" },
      { name: "Git", level: 75, priority: "essential" },
      { name: "Data Modeling", level: 80, priority: "essential" },
    ],
  },
  {
    roleId: "ai-research-scientist",
    roleTitle: "AI Research Scientist",
    category: "Data",
    description: "Conduct cutting-edge research in artificial intelligence",
    requiredSkills: [
      { name: "Python", level: 95, priority: "essential" },
      { name: "Machine Learning", level: 95, priority: "essential" },
      { name: "Deep Learning", level: 95, priority: "essential" },
      { name: "PyTorch", level: 90, priority: "essential" },
      { name: "TensorFlow", level: 85, priority: "essential" },
      { name: "Natural Language Processing", level: 85, priority: "essential" },
      { name: "Computer Vision", level: 80, priority: "important" },
      { name: "Mathematics", level: 90, priority: "essential" },
      { name: "Statistics", level: 85, priority: "essential" },
      { name: "Research Methods", level: 85, priority: "essential" },
      { name: "Git", level: 70, priority: "important" },
      { name: "Technical Writing", level: 75, priority: "important" },
    ],
  },
  {
    roleId: "site-reliability-engineer",
    roleTitle: "Site Reliability Engineer",
    category: "Engineering",
    description: "Ensure system reliability, scalability, and performance",
    requiredSkills: [
      { name: "Linux", level: 95, priority: "essential" },
      { name: "Python", level: 85, priority: "essential" },
      { name: "Go", level: 70, priority: "important" },
      { name: "Kubernetes", level: 90, priority: "essential" },
      { name: "Docker", level: 85, priority: "essential" },
      { name: "AWS", level: 85, priority: "essential" },
      { name: "Prometheus", level: 80, priority: "essential" },
      { name: "Grafana", level: 80, priority: "essential" },
      { name: "Terraform", level: 75, priority: "important" },
      { name: "CI/CD", level: 85, priority: "essential" },
      { name: "Incident Management", level: 80, priority: "essential" },
      { name: "Networking", level: 75, priority: "important" },
    ],
  },
  {
    roleId: "technical-lead",
    roleTitle: "Technical Lead",
    category: "Management",
    description: "Lead development teams and make architectural decisions",
    requiredSkills: [
      { name: "JavaScript", level: 90, priority: "essential" },
      { name: "TypeScript", level: 85, priority: "essential" },
      { name: "System Design", level: 90, priority: "essential" },
      { name: "Code Review", level: 90, priority: "essential" },
      { name: "Leadership", level: 85, priority: "essential" },
      { name: "Communication", level: 90, priority: "essential" },
      { name: "Agile", level: 85, priority: "essential" },
      { name: "Git", level: 85, priority: "essential" },
      { name: "CI/CD", level: 75, priority: "important" },
      { name: "AWS", level: 70, priority: "important" },
      { name: "Docker", level: 70, priority: "important" },
      { name: "Mentoring", level: 80, priority: "essential" },
    ],
  },
]

export function getRoleRequirements(roleId: string): RoleRequirement | undefined {
  return roleRequirements.find((r) => r.roleId === roleId)
}

export function calculateGapAnalysis(
  userSkills: { name: string; confidence: number }[],
  roleRequirements: { name: string; level: number; priority: string }[],
) {
  return roleRequirements
    .map((req) => {
      const userSkill = userSkills.find((s) => s.name.toLowerCase() === req.name.toLowerCase())
      const yourLevel = userSkill ? userSkill.confidence : 0

      let status: "proficient" | "partial" | "missing"
      if (yourLevel >= req.level) {
        status = "proficient"
      } else if (yourLevel >= req.level * 0.6) {
        status = "partial"
      } else {
        status = "missing"
      }

      return {
        skill: req.name,
        yourLevel,
        requiredLevel: req.level,
        status,
        priority: req.priority,
      }
    })
    .sort((a, b) => {
      // Sort by priority then by gap size
      const priorityOrder = { essential: 0, important: 1, "nice-to-have": 2 }
      const pDiff =
        priorityOrder[a.priority as keyof typeof priorityOrder] -
        priorityOrder[b.priority as keyof typeof priorityOrder]
      if (pDiff !== 0) return pDiff
      return b.requiredLevel - b.yourLevel - (a.requiredLevel - a.yourLevel)
    })
}

export function calculateReadinessScore(
  gaps: { yourLevel: number; requiredLevel: number; status: string; priority?: string }[],
) {
  if (gaps.length === 0) return 0

  // Weight by priority
  let totalWeight = 0
  let weightedScore = 0

  gaps.forEach((gap) => {
    const weight = gap.priority === "essential" ? 3 : gap.priority === "important" ? 2 : 1
    totalWeight += weight
    const skillScore = Math.min(gap.yourLevel / gap.requiredLevel, 1) * 100
    weightedScore += skillScore * weight
  })

  return Math.round(weightedScore / totalWeight)
}

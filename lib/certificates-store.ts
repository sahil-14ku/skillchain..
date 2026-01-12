import type { Certificate } from "./types"

const CERTIFICATES_KEY = "skillchain_certificates"
const TEST_RESULTS_KEY = "skillchain_test_results"

export interface TestResult {
  testId: string
  testName: string
  skill: string
  score: number
  passed: boolean
  date: string
  answers: { questionId: string; correct: boolean }[]
}

export function getTestResults(): TestResult[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(TEST_RESULTS_KEY)
  return stored ? JSON.parse(stored) : []
}

export function saveTestResult(result: Omit<TestResult, "date">): TestResult {
  const results = getTestResults()
  const newResult: TestResult = {
    ...result,
    date: new Date().toISOString(),
  }
  results.unshift(newResult)
  localStorage.setItem(TEST_RESULTS_KEY, JSON.stringify(results))
  return newResult
}

export function getBestScoreForTest(testId: string): number | undefined {
  const results = getTestResults()
  const testResults = results.filter((r) => r.testId === testId)
  if (testResults.length === 0) return undefined
  return Math.max(...testResults.map((r) => r.score))
}

export function hasPassedTest(testId: string): boolean {
  const results = getTestResults()
  return results.some((r) => r.testId === testId && r.passed)
}

export function getCertificates(): Certificate[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(CERTIFICATES_KEY)
  return stored ? JSON.parse(stored) : []
}

export function saveCertificate(testName: string, skill: string, score: number): Certificate {
  const certificates = getCertificates()

  // Generate blockchain-style hash
  const hashData = `${testName}-${skill}-${score}-${Date.now()}-${Math.random()}`
  const hash = generateHash(hashData)

  const newCertificate: Certificate = {
    id: crypto.randomUUID(),
    name: testName,
    skill,
    score,
    date: new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    hash: `0x${hash}`,
    verified: true,
  }

  certificates.unshift(newCertificate)
  localStorage.setItem(CERTIFICATES_KEY, JSON.stringify(certificates))

  return newCertificate
}

function generateHash(data: string): string {
  let hash = 0
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash
  }

  // Convert to hex and pad
  const hexHash = Math.abs(hash).toString(16).padStart(8, "0")

  // Generate a longer hash for realism
  return (
    hexHash +
    Array(56)
      .fill(0)
      .map(() => Math.floor(Math.random() * 16).toString(16))
      .join("")
  )
}

export function verifyCertificate(hash: string): Certificate | null {
  const certificates = getCertificates()
  return certificates.find((c) => c.hash === hash) || null
}

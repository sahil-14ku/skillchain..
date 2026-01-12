"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { TestCategoryBrowser } from "@/components/test-center/test-category-browser"
import { TestCard } from "@/components/test-center/test-card"
import { TestInterface } from "@/components/test-center/test-interface"
import { TestResults } from "@/components/test-center/test-results"
import { Input } from "@/components/ui/input"
import { Search, AlertCircle } from "lucide-react"
import { testDefinitions, getQuestionsForTest, type Question } from "@/lib/test-questions"
import { getBestScoreForTest, hasPassedTest, saveTestResult, saveCertificate } from "@/lib/certificates-store"

interface Test {
  id: string
  name: string
  skill: string
  category: string
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert"
  questions: number
  duration: string
  description: string
  passingScore: number
  passed?: boolean
  bestScore?: number
}

export default function TestCenterPage() {
  const [tests, setTests] = useState<Test[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTest, setActiveTest] = useState<Test | null>(null)
  const [testQuestions, setTestQuestions] = useState<Question[]>([])
  const [testResults, setTestResults] = useState<{
    score: number
    correct: number
    total: number
    passed: boolean
    answers: { questionId: string; selected: number; correct: boolean }[]
  } | null>(null)
  const [recommendedSkills, setRecommendedSkills] = useState<string[]>([])

  useEffect(() => {
    // Load tests with user's progress
    const loadedTests: Test[] = testDefinitions.map((def) => ({
      ...def,
      passed: hasPassedTest(def.id),
      bestScore: getBestScoreForTest(def.id),
    }))
    setTests(loadedTests)

    // Load recommended skills from analysis
    const analysisData = localStorage.getItem("skillchain_analysis")
    if (analysisData) {
      const analysis = JSON.parse(analysisData)
      const gaps = analysis.gaps || []
      const missingSkills = gaps
        .filter((g: any) => g.status === "missing" || g.status === "partial")
        .map((g: any) => g.skill)
        .slice(0, 5)
      setRecommendedSkills(missingSkills)
    }
  }, [])

  const categories = Array.from(new Set(tests.map((t) => t.category)))

  const filteredTests = tests.filter((test) => {
    const matchesCategory = !selectedCategory || test.category === selectedCategory
    const matchesSearch =
      test.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      test.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      test.skill.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleStartTest = (test: Test) => {
    const questions = getQuestionsForTest(test.skill, test.questions)
    setTestQuestions(questions)
    setActiveTest(test)
    setTestResults(null)
  }

  const handleTestComplete = (answers: number[]) => {
    if (!activeTest) return

    const results = answers.map((answer, index) => ({
      questionId: testQuestions[index].id,
      selected: answer,
      correct: answer === testQuestions[index].correctAnswer,
    }))

    const correct = results.filter((r) => r.correct).length
    const score = Math.round((correct / testQuestions.length) * 100)
    const passed = score >= activeTest.passingScore

    // Save test result
    saveTestResult({
      testId: activeTest.id,
      testName: activeTest.name,
      skill: activeTest.skill,
      score,
      passed,
      answers: results.map((r) => ({ questionId: r.questionId, correct: r.correct })),
    })

    // Award certificate if passed
    if (passed) {
      saveCertificate(activeTest.name, activeTest.skill, score)
    }

    // Update tests list
    setTests((prev) =>
      prev.map((t) =>
        t.id === activeTest.id
          ? {
              ...t,
              passed: passed || t.passed,
              bestScore: Math.max(score, t.bestScore || 0),
            }
          : t,
      ),
    )

    setTestResults({
      score,
      correct,
      total: testQuestions.length,
      passed,
      answers: results,
    })
  }

  const handleCloseResults = () => {
    setActiveTest(null)
    setTestResults(null)
    setTestQuestions([])
  }

  // Show test interface when taking a test
  if (activeTest && !testResults && testQuestions.length > 0) {
    return <TestInterface test={activeTest} questions={testQuestions} onComplete={handleTestComplete} />
  }

  // Show results after completing a test
  if (activeTest && testResults) {
    return (
      <TestResults
        test={activeTest}
        results={testResults}
        questions={testQuestions}
        onClose={handleCloseResults}
        onRetry={() => {
          setTestResults(null)
          const questions = getQuestionsForTest(activeTest.skill, activeTest.questions)
          setTestQuestions(questions)
        }}
      />
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Skill Test Center</h1>
            <p className="text-muted-foreground">Validate your skills and earn blockchain-verified certificates.</p>
          </div>

          {/* Recommended Tests Banner */}
          {recommendedSkills.length > 0 && (
            <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 mb-8">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-medium text-foreground mb-1">Recommended Tests Based on Your Skill Gaps</h3>
                  <div className="flex flex-wrap gap-2">
                    {recommendedSkills.map((skill) => {
                      const test = tests.find((t) => t.skill === skill)
                      if (!test) return null
                      return (
                        <button
                          key={skill}
                          onClick={() => handleStartTest(test)}
                          className="px-3 py-1.5 bg-primary/20 hover:bg-primary/30 text-primary rounded-full text-sm font-medium transition-colors"
                        >
                          {skill}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Search */}
          <div className="relative max-w-md mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search tests by name or skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Category Browser */}
          <TestCategoryBrowser
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          {/* Test Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {filteredTests.map((test) => (
              <TestCard key={test.id} test={test} onStart={() => handleStartTest(test)} />
            ))}
          </div>

          {filteredTests.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No tests found matching your criteria.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

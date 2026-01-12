"use client"

import { CheckCircle2, XCircle, Award, RotateCcw, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface Test {
  id: string
  name: string
  category: string
}

interface Question {
  id: string
  text: string
  options: string[]
  correctAnswer: number
  explanation: string
}

interface TestResultsProps {
  test: Test
  results: {
    score: number
    correct: number
    total: number
    answers: { questionId: string; selected: number; correct: boolean }[]
  }
  questions: Question[]
  onClose: () => void
  onRetry: () => void
}

export function TestResults({ test, results, questions, onClose, onRetry }: TestResultsProps) {
  const passed = results.score >= 70

  return (
    <div className="min-h-screen bg-background py-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Results Header */}
        <div className="bg-card border border-border rounded-xl p-8 text-center mb-8">
          <div
            className={cn(
              "w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center",
              passed ? "bg-chart-4/20" : "bg-destructive/20",
            )}
          >
            {passed ? <Award className="w-10 h-10 text-chart-4" /> : <XCircle className="w-10 h-10 text-destructive" />}
          </div>

          <h1 className="text-2xl font-bold text-foreground mb-2">
            {passed ? "Congratulations!" : "Keep Practicing!"}
          </h1>
          <p className="text-muted-foreground mb-6">
            {passed
              ? "You passed the test and can now earn a certificate."
              : "You need 70% to pass. Review the answers below and try again."}
          </p>

          {/* Score Display */}
          <div className="flex items-center justify-center gap-8 mb-6">
            <div>
              <div className={cn("text-5xl font-bold", passed ? "text-chart-4" : "text-destructive")}>
                {results.score}%
              </div>
              <div className="text-sm text-muted-foreground">Your Score</div>
            </div>
            <div className="h-16 w-px bg-border" />
            <div>
              <div className="text-5xl font-bold text-foreground">
                {results.correct}/{results.total}
              </div>
              <div className="text-sm text-muted-foreground">Correct Answers</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            {passed ? (
              <Link href="/dashboard/certificates">
                <Button className="gap-2">
                  <Award className="w-4 h-4" />
                  Claim Certificate
                </Button>
              </Link>
            ) : (
              <Button onClick={onRetry} className="gap-2">
                <RotateCcw className="w-4 h-4" />
                Try Again
              </Button>
            )}
            <Button variant="outline" onClick={onClose} className="gap-2 bg-transparent">
              <Home className="w-4 h-4" />
              Back to Test Center
            </Button>
          </div>
        </div>

        {/* Answer Review */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="text-lg font-semibold text-foreground mb-6">Answer Review</h2>

          <div className="space-y-6">
            {questions.map((question, index) => {
              const answer = results.answers[index]
              const isCorrect = answer.correct

              return (
                <div
                  key={question.id}
                  className={cn(
                    "p-4 rounded-lg border",
                    isCorrect ? "bg-chart-4/5 border-chart-4/20" : "bg-destructive/5 border-destructive/20",
                  )}
                >
                  <div className="flex items-start gap-3 mb-3">
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-chart-4 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-destructive mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-foreground mb-2">
                        {index + 1}. {question.text}
                      </p>

                      <div className="space-y-2 mb-3">
                        {question.options.map((option, optionIndex) => {
                          const isSelected = answer.selected === optionIndex
                          const isCorrectOption = question.correctAnswer === optionIndex

                          return (
                            <div
                              key={optionIndex}
                              className={cn(
                                "flex items-center gap-2 text-sm p-2 rounded",
                                isCorrectOption
                                  ? "bg-chart-4/20 text-chart-4"
                                  : isSelected
                                    ? "bg-destructive/20 text-destructive"
                                    : "text-muted-foreground",
                              )}
                            >
                              <span className="font-medium">{String.fromCharCode(65 + optionIndex)}.</span>
                              <span>{option}</span>
                              {isCorrectOption && <CheckCircle2 className="w-4 h-4 ml-auto" />}
                              {isSelected && !isCorrectOption && <XCircle className="w-4 h-4 ml-auto" />}
                            </div>
                          )
                        })}
                      </div>

                      <div className="p-3 bg-secondary/50 rounded-lg">
                        <p className="text-sm text-muted-foreground">
                          <span className="font-medium text-foreground">Explanation:</span> {question.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

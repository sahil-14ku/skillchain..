"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { Clock, ChevronLeft, ChevronRight, Flag } from "lucide-react"

interface Test {
  id: string
  name: string
  category: string
  difficulty: string
  questions: number
  duration: string
}

interface Question {
  id: string
  text: string
  options: string[]
  correctAnswer: number
  explanation: string
}

interface TestInterfaceProps {
  test: Test
  questions: Question[]
  onComplete: (answers: number[]) => void
}

export function TestInterface({ test, questions, onComplete }: TestInterfaceProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>(new Array(questions.length).fill(-1))
  const [timeLeft, setTimeLeft] = useState(() => {
    const minutes = Number.parseInt(test.duration)
    return minutes * 60
  })

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          onComplete(answers)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [answers, onComplete])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleSelectAnswer = (optionIndex: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = optionIndex
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1)
    }
  }

  const handleSubmit = () => {
    onComplete(answers)
  }

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100
  const answeredCount = answers.filter((a) => a !== -1).length

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 bg-card border-b border-border z-50">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="font-semibold text-foreground">{test.name}</h1>
              <p className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </p>
            </div>
            <div
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg",
                timeLeft < 60 ? "bg-destructive/20 text-destructive" : "bg-secondary text-foreground",
              )}
            >
              <Clock className="w-4 h-4" />
              <span className="font-mono font-medium">{formatTime(timeLeft)}</span>
            </div>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* Question Content */}
      <main className="pt-32 pb-32 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Question */}
          <div className="bg-card border border-border rounded-xl p-6 mb-6">
            <h2 className="text-xl font-medium text-foreground mb-6">{question.text}</h2>

            {/* Options */}
            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = answers[currentQuestion] === index

                return (
                  <button
                    key={index}
                    onClick={() => handleSelectAnswer(index)}
                    className={cn(
                      "w-full p-4 rounded-lg border text-left transition-all duration-200",
                      isSelected
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50 hover:bg-secondary/50",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                          isSelected ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground",
                        )}
                      >
                        {String.fromCharCode(65 + index)}
                      </div>
                      <span className={cn("flex-1", isSelected ? "text-foreground" : "text-muted-foreground")}>
                        {option}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Question Navigator */}
          <div className="bg-card border border-border rounded-xl p-4">
            <div className="flex flex-wrap gap-2">
              {questions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  className={cn(
                    "w-10 h-10 rounded-lg text-sm font-medium transition-all duration-200",
                    currentQuestion === index
                      ? "bg-primary text-primary-foreground"
                      : answers[index] !== -1
                        ? "bg-chart-4/20 text-chart-4 border border-chart-4/30"
                        : "bg-secondary text-muted-foreground hover:bg-secondary/80",
                  )}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="gap-2 bg-transparent"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>

            <div className="text-sm text-muted-foreground">
              {answeredCount} of {questions.length} answered
            </div>

            {currentQuestion === questions.length - 1 ? (
              <Button onClick={handleSubmit} className="gap-2">
                <Flag className="w-4 h-4" />
                Submit Test
              </Button>
            ) : (
              <Button onClick={handleNext} className="gap-2">
                Next
                <ChevronRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

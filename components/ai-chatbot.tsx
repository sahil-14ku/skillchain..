"use client"

import { useState, useRef, useEffect } from "react"
import { MessageSquare, X, Send, Loader2, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

const presetPrompts = [
  "How can I improve my score?",
  "What's next in my roadmap?",
  "Which skills are most in demand?",
  "Recommend learning resources",
]

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hi! I'm your AI career mentor. I can help you understand your skill gaps, suggest learning resources, and guide your career development. How can I help you today?",
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI response
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const responses: Record<string, string> = {
      "How can I improve my score?":
        "Based on your profile, I'd recommend focusing on these areas:\n\n1. **GraphQL** - You're at 30% proficiency but the target role requires 75%. Start with the GraphQL Fundamentals course.\n\n2. **Docker** - Container skills are essential. The Docker for Developers course is a great starting point.\n\n3. **Testing** - Improving from 60% to 80% will significantly boost your readiness. Focus on React Testing Library.",
      "What's next in my roadmap?":
        "Your next milestone is **API Development** which includes:\n\n• GraphQL basics and schema design\n• REST best practices\n• API authentication patterns\n\nEstimated completion: March 1, 2026\n\nI recommend starting with the GraphQL Fundamentals video course - it's about 2.5 hours and covers everything you need.",
      "Which skills are most in demand?":
        "For Full Stack Developers in 2026, the most in-demand skills are:\n\n1. **TypeScript** - 92% of job postings mention it\n2. **React/Next.js** - Core frontend requirement\n3. **Cloud (AWS/GCP)** - 78% demand increase\n4. **GraphQL** - Growing 45% year over year\n5. **Docker/K8s** - Essential for modern deployment\n\nYou're strong in TypeScript and React. I'd focus on Cloud and GraphQL next.",
      "Recommend learning resources":
        "Based on your skill gaps, here are my top recommendations:\n\n**For GraphQL:**\n• GraphQL Fundamentals Course (2.5h video)\n• Building APIs with GraphQL (article)\n\n**For Docker:**\n• Docker for Developers (1.75h video)\n• Kubernetes Basics (3h course)\n\n**For AWS:**\n• AWS Cloud Practitioner Essentials (6h)\n\nWould you like me to add any of these to your learning path?",
    }

    const aiResponse: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content:
        responses[input] ||
        "I understand you're looking for career guidance. Based on your current skill profile and the Full Stack Developer role you're targeting, I'd recommend:\n\n1. Continue with your current learning path\n2. Focus on filling the skill gaps identified in your analysis\n3. Take practice tests to validate your knowledge\n\nIs there something specific you'd like help with?",
    }

    setMessages((prev) => [...prev, aiResponse])
    setIsLoading(false)
  }

  const handlePresetClick = (prompt: string) => {
    setInput(prompt)
  }

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-6 right-6 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-all duration-200 flex items-center justify-center z-40",
          isOpen && "scale-0 opacity-0",
        )}
      >
        <MessageSquare className="w-6 h-6" />
      </button>

      {/* Chat Window */}
      <div
        className={cn(
          "fixed bottom-6 right-6 w-96 max-w-[calc(100vw-3rem)] h-[600px] max-h-[calc(100vh-6rem)] bg-card border border-border rounded-2xl shadow-2xl flex flex-col z-50 transition-all duration-300",
          isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">AI Mentor</h3>
              <p className="text-xs text-muted-foreground">Always here to help</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-3 text-sm",
                  message.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-secondary text-foreground rounded-bl-sm",
                )}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-secondary rounded-2xl rounded-bl-sm px-4 py-3">
                <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Preset Prompts */}
        {messages.length === 1 && (
          <div className="px-4 pb-2">
            <div className="flex flex-wrap gap-2">
              {presetPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handlePresetClick(prompt)}
                  className="text-xs px-3 py-1.5 rounded-full bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              disabled={isLoading}
            />
            <Button onClick={handleSend} disabled={isLoading || !input.trim()} size="icon">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

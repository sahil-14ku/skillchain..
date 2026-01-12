"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { FeaturesSection } from "@/components/features-section"
import { StatsSection } from "@/components/stats-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { AIChatbot } from "@/components/ai-chatbot"
import { LoginModal } from "@/components/auth/login-modal"

export default function Home() {
  const [showLogin, setShowLogin] = useState(false)
  const [user, setUser] = useState<{ name: string; email: string; type: "user" | "company" } | null>(null)

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem("skillchain_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    } else {
      // Show login modal after a short delay on first visit
      const timer = setTimeout(() => {
        setShowLogin(true)
      }, 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleLogin = (userData: { name: string; email: string; type: "user" | "company" }) => {
    setUser(userData)
    localStorage.setItem("skillchain_user", JSON.stringify(userData))
    setShowLogin(false)

    // Redirect company users to company dashboard
    if (userData.type === "company") {
      window.location.href = "/company"
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Header user={user} onLoginClick={() => setShowLogin(true)} />
      <HeroSection />
      <StatsSection />
      <HowItWorksSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
      <AIChatbot />

      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} onLogin={handleLogin} />
    </main>
  )
}

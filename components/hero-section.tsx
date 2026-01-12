"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Upload, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-chart-2/20 rounded-full blur-3xl animate-pulse-glow"
          style={{ animationDelay: "1.5s" }}
        />

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />

        {/* Floating tech icons */}
        <div className="absolute top-1/3 left-[15%] animate-float opacity-20">
          <div className="w-12 h-12 border border-primary/50 rounded-lg rotate-12" />
        </div>
        <div className="absolute top-1/2 right-[20%] animate-float opacity-20" style={{ animationDelay: "2s" }}>
          <div className="w-8 h-8 border border-chart-2/50 rounded-full" />
        </div>
        <div className="absolute bottom-1/3 left-[25%] animate-float opacity-20" style={{ animationDelay: "3s" }}>
          <div className="w-10 h-10 border border-primary/50 rounded-md rotate-45" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border mb-8">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground">AI-Powered Career Development</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight text-balance mb-6">
          Bridge Your Skill Gaps
          <br />
          <span className="text-primary">with AI-Powered Analysis</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground mb-10 text-pretty">
          Upload your CV, analyze skill gaps, get personalized learning paths, and earn blockchain-verified certificates
          that prove your expertise.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/dashboard">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 text-lg gap-2"
            >
              <Upload className="w-5 h-5" />
              Upload CV & Analyze
            </Button>
          </Link>
          <Link href="#features">
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-lg gap-2 border-border text-foreground hover:bg-secondary bg-transparent"
            >
              Explore Features
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-16 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
          <div className="relative mx-auto max-w-5xl rounded-xl border border-border overflow-hidden shadow-2xl shadow-primary/10">
            <div className="bg-card p-4 border-b border-border flex items-center gap-2">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive/50" />
                <div className="w-3 h-3 rounded-full bg-chart-4/50" />
                <div className="w-3 h-3 rounded-full bg-chart-4/50" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="bg-secondary px-4 py-1 rounded-full text-xs text-muted-foreground">
                  skillchain.app/dashboard
                </div>
              </div>
            </div>
            <div className="bg-card/50 p-8">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 bg-secondary/50 rounded-lg p-6 border border-border">
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-4 w-32 bg-muted rounded" />
                    <div className="h-8 w-24 bg-primary/20 rounded" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="h-6 w-6 rounded-full bg-primary/30" />
                      <div className="h-3 flex-1 bg-muted rounded" />
                      <div className="h-3 w-16 bg-chart-4/50 rounded" />
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-6 w-6 rounded-full bg-chart-2/30" />
                      <div className="h-3 flex-1 bg-muted rounded" />
                      <div className="h-3 w-16 bg-primary/50 rounded" />
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-6 w-6 rounded-full bg-destructive/30" />
                      <div className="h-3 flex-1 bg-muted rounded" />
                      <div className="h-3 w-16 bg-destructive/50 rounded" />
                    </div>
                  </div>
                </div>
                <div className="bg-secondary/50 rounded-lg p-6 border border-border flex flex-col items-center justify-center">
                  <div className="w-24 h-24 rounded-full border-4 border-primary/50 flex items-center justify-center mb-3">
                    <span className="text-2xl font-bold text-primary">78%</span>
                  </div>
                  <div className="h-3 w-20 bg-muted rounded" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

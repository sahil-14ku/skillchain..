"use client"

import { Camera, Settings, Award, Brain, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { UserProfile } from "@/lib/types"
import Link from "next/link"

interface ProfileHeaderProps {
  profile: UserProfile
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  const circumference = 2 * Math.PI * 45
  const strokeDashoffset = circumference - (profile.readinessScore / 100) * circumference

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex flex-col md:flex-row md:items-center gap-6">
        {/* Avatar */}
        <div className="relative">
          <Avatar className="w-24 h-24">
            <AvatarImage src={profile.avatar || "/placeholder.svg"} alt={profile.name} />
            <AvatarFallback className="text-2xl">
              {profile.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors">
            <Camera className="w-4 h-4" />
          </button>
        </div>

        {/* Info */}
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">{profile.name}</h1>
              <p className="text-muted-foreground">{profile.email}</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Joined {profile.joinedDate}
                </span>
              </div>
            </div>
            <Link href="/settings">
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Settings className="w-4 h-4" />
                Edit Profile
              </Button>
            </Link>
          </div>
        </div>

        {/* Readiness Score */}
        <div className="flex items-center gap-6">
          <div className="relative w-24 h-24">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="48"
                cy="48"
                r="45"
                stroke="currentColor"
                strokeWidth="6"
                fill="none"
                className="text-secondary"
              />
              <circle
                cx="48"
                cy="48"
                r="45"
                stroke="currentColor"
                strokeWidth="6"
                fill="none"
                strokeLinecap="round"
                className="text-primary"
                style={{
                  strokeDasharray: circumference,
                  strokeDashoffset: strokeDashoffset,
                  transition: "stroke-dashoffset 1s ease-out",
                }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-foreground">{profile.readinessScore}%</span>
              <span className="text-xs text-muted-foreground">Ready</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
        <div className="text-center p-4 bg-secondary/30 rounded-lg">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Award className="w-5 h-5 text-primary" />
            <span className="text-2xl font-bold text-foreground">{profile.certificatesCount}</span>
          </div>
          <p className="text-sm text-muted-foreground">Certificates</p>
        </div>
        <div className="text-center p-4 bg-secondary/30 rounded-lg">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Brain className="w-5 h-5 text-primary" />
            <span className="text-2xl font-bold text-foreground">{profile.skillsCount}</span>
          </div>
          <p className="text-sm text-muted-foreground">Skills</p>
        </div>
        <div className="text-center p-4 bg-secondary/30 rounded-lg">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="text-2xl font-bold text-foreground">12</span>
          </div>
          <p className="text-sm text-muted-foreground">Tests Taken</p>
        </div>
      </div>
    </div>
  )
}

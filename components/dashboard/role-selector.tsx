"use client"

import type React from "react"

import { useState } from "react"
import { Search, Code, BarChart3, Palette, Megaphone, Server, Brain, Shield, Smartphone } from "lucide-react"
import { Input } from "@/components/ui/input"
import type { SelectedRole } from "@/lib/types"
import { cn } from "@/lib/utils"

interface RoleSelectorProps {
  onRoleSelect: (role: SelectedRole) => void
  selectedRole: SelectedRole | null
}

const popularRoles: SelectedRole[] = [
  { id: "1", title: "Frontend Developer", category: "Engineering", icon: "code" },
  { id: "2", title: "Full Stack Developer", category: "Engineering", icon: "server" },
  { id: "3", title: "Data Scientist", category: "Data", icon: "chart" },
  { id: "4", title: "UX Designer", category: "Design", icon: "palette" },
  { id: "5", title: "Product Manager", category: "Management", icon: "brain" },
  { id: "6", title: "Digital Marketer", category: "Marketing", icon: "megaphone" },
  { id: "7", title: "DevOps Engineer", category: "Engineering", icon: "server" },
  { id: "8", title: "Mobile Developer", category: "Engineering", icon: "smartphone" },
  { id: "9", title: "Security Engineer", category: "Engineering", icon: "shield" },
  { id: "10", title: "Machine Learning Engineer", category: "Data", icon: "brain" },
]

const iconMap: Record<string, React.ElementType> = {
  code: Code,
  server: Server,
  chart: BarChart3,
  palette: Palette,
  megaphone: Megaphone,
  brain: Brain,
  shield: Shield,
  smartphone: Smartphone,
}

export function RoleSelector({ onRoleSelect, selectedRole }: RoleSelectorProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredRoles = popularRoles.filter(
    (role) =>
      role.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      role.category.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-2">Select Target Role</h2>
        <p className="text-sm text-muted-foreground">Choose the role you want to pursue for skill gap analysis</p>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search roles..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Popular Roles Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredRoles.map((role) => {
          const IconComponent = iconMap[role.icon || "code"]
          const isSelected = selectedRole?.id === role.id

          return (
            <button
              key={role.id}
              onClick={() => onRoleSelect(role)}
              className={cn(
                "flex items-center gap-3 p-4 rounded-lg border transition-all duration-200 text-left",
                isSelected
                  ? "border-primary bg-primary/10"
                  : "border-border bg-secondary/30 hover:border-primary/50 hover:bg-secondary/50",
              )}
            >
              <div
                className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center",
                  isSelected ? "bg-primary/20" : "bg-background",
                )}
              >
                <IconComponent className={cn("w-5 h-5", isSelected ? "text-primary" : "text-muted-foreground")} />
              </div>
              <div className="flex-1 min-w-0">
                <p className={cn("font-medium truncate", isSelected ? "text-primary" : "text-foreground")}>
                  {role.title}
                </p>
                <p className="text-xs text-muted-foreground">{role.category}</p>
              </div>
            </button>
          )
        })}
      </div>

      {filteredRoles.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">No roles found matching &quot;{searchQuery}&quot;</div>
      )}
    </div>
  )
}

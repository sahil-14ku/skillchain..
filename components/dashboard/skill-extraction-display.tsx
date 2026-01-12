"use client"

import { useState } from "react"
import { Plus, X, Edit2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import type { ExtractedSkill } from "@/lib/types"
import { cn } from "@/lib/utils"

interface SkillExtractionDisplayProps {
  skills: ExtractedSkill[]
  onSkillsUpdate: (skills: ExtractedSkill[]) => void
}

export function SkillExtractionDisplay({ skills, onSkillsUpdate }: SkillExtractionDisplayProps) {
  const [editingSkill, setEditingSkill] = useState<string | null>(null)
  const [editValue, setEditValue] = useState("")
  const [isAddingSkill, setIsAddingSkill] = useState(false)
  const [newSkill, setNewSkill] = useState("")

  const categories = Array.from(new Set(skills.map((s) => s.category)))

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 85) return "bg-chart-4/20 text-chart-4 border-chart-4/30"
    if (confidence >= 70) return "bg-primary/20 text-primary border-primary/30"
    return "bg-chart-5/20 text-chart-5 border-chart-5/30"
  }

  const handleEditSkill = (skill: ExtractedSkill) => {
    setEditingSkill(skill.name)
    setEditValue(skill.name)
  }

  const handleSaveEdit = (oldName: string) => {
    if (editValue.trim()) {
      const updated = skills.map((s) => (s.name === oldName ? { ...s, name: editValue.trim() } : s))
      onSkillsUpdate(updated)
    }
    setEditingSkill(null)
    setEditValue("")
  }

  const handleRemoveSkill = (skillName: string) => {
    onSkillsUpdate(skills.filter((s) => s.name !== skillName))
  }

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      onSkillsUpdate([...skills, { name: newSkill.trim(), confidence: 100, category: "Custom" }])
      setNewSkill("")
      setIsAddingSkill(false)
    }
  }

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Extracted Skills</h2>
          <p className="text-sm text-muted-foreground">{skills.length} skills detected from your CV</p>
        </div>
        <Button variant="outline" size="sm" className="gap-2 bg-transparent" onClick={() => setIsAddingSkill(true)}>
          <Plus className="w-4 h-4" />
          Add Skill
        </Button>
      </div>

      {isAddingSkill && (
        <div className="flex items-center gap-2 mb-4 p-3 bg-secondary/50 rounded-lg">
          <Input
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            placeholder="Enter skill name..."
            className="flex-1"
            onKeyDown={(e) => e.key === "Enter" && handleAddSkill()}
          />
          <Button size="sm" onClick={handleAddSkill}>
            Add
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setIsAddingSkill(false)
              setNewSkill("")
            }}
          >
            Cancel
          </Button>
        </div>
      )}

      {/* Skill Cloud */}
      <div className="flex flex-wrap gap-2 mb-6">
        {skills.map((skill) => (
          <div key={skill.name} className="group relative">
            {editingSkill === skill.name ? (
              <div className="flex items-center gap-1">
                <Input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="h-8 w-32 text-sm"
                  autoFocus
                  onKeyDown={(e) => e.key === "Enter" && handleSaveEdit(skill.name)}
                />
                <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleSaveEdit(skill.name)}>
                  <Check className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <Badge
                variant="outline"
                className={cn(
                  "px-3 py-1.5 text-sm font-medium cursor-default transition-all",
                  getConfidenceColor(skill.confidence),
                )}
              >
                {skill.name}
                <span className="ml-2 text-xs opacity-70">{skill.confidence}%</span>
                <button
                  className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity hover:text-foreground"
                  onClick={() => handleEditSkill(skill)}
                >
                  <Edit2 className="w-3 h-3" />
                </button>
                <button
                  className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity hover:text-destructive"
                  onClick={() => handleRemoveSkill(skill.name)}
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
          </div>
        ))}
      </div>

      {/* Skills by Category */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-muted-foreground">By Category</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {categories.map((category) => (
            <div key={category} className="p-4 bg-secondary/30 rounded-lg border border-border">
              <h4 className="text-sm font-medium text-foreground mb-2">{category}</h4>
              <div className="flex flex-wrap gap-1.5">
                {skills
                  .filter((s) => s.category === category)
                  .map((skill) => (
                    <span key={skill.name} className="text-xs px-2 py-1 bg-background rounded-md text-muted-foreground">
                      {skill.name}
                    </span>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

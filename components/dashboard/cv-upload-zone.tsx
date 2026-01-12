"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Upload, FileText, Loader2, CheckCircle2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CVUploadZoneProps {
  onFileUpload: (file: File) => void
  isAnalyzing: boolean
  uploadedFile: File | null
}

export function CVUploadZone({ onFileUpload, isAnalyzing, uploadedFile }: CVUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      const file = e.dataTransfer.files[0]
      if (file && isValidFile(file)) {
        onFileUpload(file)
      }
    },
    [onFileUpload],
  )

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file && isValidFile(file)) {
        onFileUpload(file)
      }
    },
    [onFileUpload],
  )

  const isValidFile = (file: File) => {
    const validTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ]
    return (
      validTypes.includes(file.type) ||
      file.name.endsWith(".pdf") ||
      file.name.endsWith(".docx") ||
      file.name.endsWith(".txt")
    )
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  }

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h2 className="text-lg font-semibold text-foreground mb-4">Upload Your CV</h2>

      {isAnalyzing ? (
        <div className="border-2 border-dashed border-primary/50 rounded-xl p-12 text-center bg-primary/5">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
              <div className="absolute inset-0 w-12 h-12 rounded-full border-2 border-primary/20" />
            </div>
            <div>
              <p className="text-foreground font-medium">Analyzing your CV...</p>
              <p className="text-sm text-muted-foreground mt-1">Our AI is extracting your skills and experience</p>
            </div>
            <div className="w-48 h-2 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full animate-pulse w-2/3" />
            </div>
          </div>
        </div>
      ) : uploadedFile ? (
        <div className="border-2 border-dashed border-primary/50 rounded-xl p-8 bg-primary/5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">{uploadedFile.name}</p>
              <p className="text-sm text-muted-foreground">{formatFileSize(uploadedFile.size)}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground"
              onClick={() => window.location.reload()}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            "border-2 border-dashed rounded-xl p-12 text-center transition-all duration-200 cursor-pointer",
            isDragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-card/50",
          )}
        >
          <input type="file" accept=".pdf,.docx,.txt" onChange={handleFileSelect} className="hidden" id="cv-upload" />
          <label htmlFor="cv-upload" className="cursor-pointer">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="text-foreground font-medium">
                  Drag & drop your CV here, or <span className="text-primary">browse</span>
                </p>
                <p className="text-sm text-muted-foreground mt-1">Supports PDF, DOCX, and TXT files up to 10MB</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <FileText className="w-4 h-4" />
                <span>Your data is encrypted and secure</span>
              </div>
            </div>
          </label>
        </div>
      )}
    </div>
  )
}

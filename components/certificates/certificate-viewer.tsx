"use client"

import { X, Download, CheckCircle2, Copy, Linkedin, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Certificate } from "@/lib/types"
import { useState } from "react"

interface CertificateViewerProps {
  certificate: Certificate
  onClose: () => void
}

export function CertificateViewer({ certificate, onClose }: CertificateViewerProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyHash = () => {
    navigator.clipboard.writeText(certificate.hash)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-foreground">Certificate Details</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Certificate Display */}
        <div className="bg-card border border-border rounded-xl overflow-hidden mb-6">
          {/* Certificate Design */}
          <div className="relative aspect-[16/10] bg-gradient-to-br from-primary/10 via-background to-chart-2/10 p-8 flex items-center justify-center">
            <div className="absolute inset-0 border-[16px] border-primary/5" />
            <div className="absolute inset-4 border border-primary/20 rounded-sm" />

            <div className="relative z-10 text-center max-w-lg">
              {/* Logo */}
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">SC</span>
                </div>
                <span className="text-lg font-bold text-foreground">Skillchain</span>
              </div>

              <p className="text-sm text-muted-foreground uppercase tracking-widest mb-2">Certificate of Achievement</p>

              <h1 className="text-3xl font-bold text-foreground mb-4">{certificate.name}</h1>

              <p className="text-muted-foreground mb-6">
                This certifies that the holder has successfully demonstrated proficiency in
              </p>

              <Badge className="text-lg px-4 py-1 mb-6">{certificate.skill}</Badge>

              <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
                <div>
                  <p className="font-medium text-foreground">{certificate.score}%</p>
                  <p>Score</p>
                </div>
                <div className="h-8 w-px bg-border" />
                <div>
                  <p className="font-medium text-foreground">{certificate.date}</p>
                  <p>Date Issued</p>
                </div>
              </div>

              {/* Verified Badge */}
              {certificate.verified && (
                <div className="absolute bottom-6 right-6">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-chart-4/20 rounded-full border border-chart-4/30">
                    <CheckCircle2 className="w-4 h-4 text-chart-4" />
                    <span className="text-xs font-medium text-chart-4">Blockchain Verified</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Blockchain Details */}
        <div className="bg-card border border-border rounded-xl p-6 mb-6">
          <h3 className="font-semibold text-foreground mb-4">Blockchain Verification</h3>

          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground">Certificate Hash</label>
              <div className="flex items-center gap-2 mt-1">
                <code className="flex-1 p-3 bg-secondary rounded-lg text-xs text-foreground font-mono truncate">
                  {certificate.hash}
                </code>
                <Button variant="outline" size="sm" onClick={handleCopyHash} className="gap-2 bg-transparent">
                  <Copy className="w-4 h-4" />
                  {copied ? "Copied!" : "Copy"}
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 bg-chart-4/10 rounded-lg border border-chart-4/20">
              <CheckCircle2 className="w-5 h-5 text-chart-4" />
              <div>
                <p className="text-sm font-medium text-chart-4">Verified on Blockchain</p>
                <p className="text-xs text-muted-foreground">
                  This certificate is permanently recorded and tamper-proof
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button className="flex-1 gap-2">
            <Download className="w-4 h-4" />
            Download Certificate
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Linkedin className="w-4 h-4" />
            Share on LinkedIn
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Twitter className="w-4 h-4" />
            Share on Twitter
          </Button>
        </div>
      </div>
    </div>
  )
}

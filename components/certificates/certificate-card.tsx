"use client"

import { Award, Calendar, CheckCircle2, ExternalLink, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Certificate } from "@/lib/types"

interface CertificateCardProps {
  certificate: Certificate
  onView: () => void
}

export function CertificateCard({ certificate, onView }: CertificateCardProps) {
  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-200 hover:shadow-lg hover:shadow-primary/5">
      {/* Certificate Preview */}
      <div className="relative aspect-[4/3] bg-gradient-to-br from-primary/20 via-background to-chart-2/20 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
            <Award className="w-8 h-8 text-primary" />
          </div>
          <h3 className="font-bold text-foreground">{certificate.name}</h3>
          <p className="text-sm text-muted-foreground">Certificate of Completion</p>
        </div>

        {/* Verified Badge */}
        {certificate.verified && (
          <div className="absolute top-3 right-3">
            <Badge className="bg-chart-4/20 text-chart-4 border-chart-4/30 gap-1">
              <CheckCircle2 className="w-3 h-3" />
              Verified
            </Badge>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <Badge variant="secondary">{certificate.skill}</Badge>
          <span className="text-sm font-medium text-primary">{certificate.score}%</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Calendar className="w-4 h-4" />
          {certificate.date}
        </div>

        <div className="flex items-center gap-2">
          <Button onClick={onView} className="flex-1 gap-2">
            <ExternalLink className="w-4 h-4" />
            View
          </Button>
          <Button variant="outline" size="icon" className="bg-transparent">
            <Share2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

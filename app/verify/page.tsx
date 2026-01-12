"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, QrCode, CheckCircle2, XCircle, Shield, Camera } from "lucide-react"
import { cn } from "@/lib/utils"

interface VerificationResult {
  valid: boolean
  certificate?: {
    name: string
    skill: string
    score: number
    date: string
    holder: string
  }
}

export default function VerifyPage() {
  const [hashInput, setHashInput] = useState("")
  const [isVerifying, setIsVerifying] = useState(false)
  const [result, setResult] = useState<VerificationResult | null>(null)
  const [showScanner, setShowScanner] = useState(false)

  const handleVerify = async () => {
    if (!hashInput.trim()) return

    setIsVerifying(true)
    setResult(null)

    // Simulate verification
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock result - in production this would query the blockchain
    if (hashInput.startsWith("0x")) {
      setResult({
        valid: true,
        certificate: {
          name: "JavaScript Fundamentals",
          skill: "JavaScript",
          score: 85,
          date: "Jan 5, 2026",
          holder: "John Doe",
        },
      })
    } else {
      setResult({ valid: false })
    }

    setIsVerifying(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-4">Verify Certificate</h1>
            <p className="text-muted-foreground">
              Enter a certificate hash or scan a QR code to verify the authenticity of a Skillchain certificate.
            </p>
          </div>

          {/* Verification Methods */}
          <div className="bg-card border border-border rounded-xl p-6 mb-8">
            <div className="space-y-6">
              {/* Hash Input */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Certificate Hash</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Enter certificate hash (0x...)"
                      value={hashInput}
                      onChange={(e) => setHashInput(e.target.value)}
                      className="pl-10 font-mono text-sm"
                    />
                  </div>
                  <Button onClick={handleVerify} disabled={isVerifying || !hashInput.trim()}>
                    {isVerifying ? "Verifying..." : "Verify"}
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">or</span>
                </div>
              </div>

              {/* QR Scanner */}
              <div>
                <Button
                  variant="outline"
                  className="w-full gap-2 h-24 flex-col bg-transparent"
                  onClick={() => setShowScanner(!showScanner)}
                >
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                    {showScanner ? <Camera className="w-6 h-6" /> : <QrCode className="w-6 h-6" />}
                  </div>
                  <span>{showScanner ? "Close Scanner" : "Scan QR Code"}</span>
                </Button>

                {showScanner && (
                  <div className="mt-4 aspect-square max-w-sm mx-auto bg-secondary rounded-xl flex items-center justify-center">
                    <div className="text-center">
                      <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Camera access would be requested here</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Verification Result */}
          {result && (
            <div
              className={cn(
                "rounded-xl p-6 border",
                result.valid ? "bg-chart-4/10 border-chart-4/20" : "bg-destructive/10 border-destructive/20",
              )}
            >
              <div className="flex items-start gap-4">
                <div
                  className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center",
                    result.valid ? "bg-chart-4/20" : "bg-destructive/20",
                  )}
                >
                  {result.valid ? (
                    <CheckCircle2 className="w-6 h-6 text-chart-4" />
                  ) : (
                    <XCircle className="w-6 h-6 text-destructive" />
                  )}
                </div>

                <div className="flex-1">
                  <h3 className={cn("text-lg font-semibold mb-1", result.valid ? "text-chart-4" : "text-destructive")}>
                    {result.valid ? "Certificate Verified" : "Certificate Not Found"}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {result.valid
                      ? "This certificate is authentic and recorded on the blockchain."
                      : "The hash provided does not match any certificate in our records."}
                  </p>

                  {result.valid && result.certificate && (
                    <div className="grid grid-cols-2 gap-4 p-4 bg-background rounded-lg">
                      <div>
                        <p className="text-xs text-muted-foreground">Certificate</p>
                        <p className="font-medium text-foreground">{result.certificate.name}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Skill</p>
                        <p className="font-medium text-foreground">{result.certificate.skill}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Score</p>
                        <p className="font-medium text-foreground">{result.certificate.score}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Date Issued</p>
                        <p className="font-medium text-foreground">{result.certificate.date}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-xs text-muted-foreground">Certificate Holder</p>
                        <p className="font-medium text-foreground">{result.certificate.holder}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Info Section */}
          <div className="mt-12 text-center">
            <h2 className="text-lg font-semibold text-foreground mb-4">How Verification Works</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="p-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <span className="font-semibold text-primary">1</span>
                </div>
                <p className="text-sm text-muted-foreground">Enter the certificate hash or scan the QR code</p>
              </div>
              <div className="p-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <span className="font-semibold text-primary">2</span>
                </div>
                <p className="text-sm text-muted-foreground">We query the blockchain for the certificate record</p>
              </div>
              <div className="p-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <span className="font-semibold text-primary">3</span>
                </div>
                <p className="text-sm text-muted-foreground">Instantly see if the certificate is authentic</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { CertificateCard } from "@/components/certificates/certificate-card"
import { CertificateViewer } from "@/components/certificates/certificate-viewer"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Filter, Award, ArrowRight } from "lucide-react"
import { getCertificates } from "@/lib/certificates-store"
import type { Certificate } from "@/lib/types"

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null)

  useEffect(() => {
    // Load certificates from localStorage
    const loadedCertificates = getCertificates()
    setCertificates(loadedCertificates)
  }, [])

  const filteredCertificates = certificates.filter(
    (cert) =>
      cert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.skill.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // Group certificates by category
  const programmingCerts = filteredCertificates.filter((c) =>
    ["JavaScript", "TypeScript", "Python", "Java", "Node.js"].includes(c.skill),
  )
  const frontendCerts = filteredCertificates.filter((c) =>
    ["React", "Vue.js", "Angular", "CSS", "HTML", "Next.js"].includes(c.skill),
  )
  const recentCerts = filteredCertificates.slice(0, 3)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16 flex">
        <DashboardSidebar />
        <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-64">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">My Certificates</h1>
                <p className="text-muted-foreground">Blockchain-verified credentials that prove your expertise.</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-lg border border-primary/20">
                <Award className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-primary">{certificates.length} Certificates Earned</span>
              </div>
            </div>

            {/* Certificate Viewer Modal */}
            {selectedCertificate && (
              <CertificateViewer certificate={selectedCertificate} onClose={() => setSelectedCertificate(null)} />
            )}

            {/* No Certificates State */}
            {certificates.length === 0 ? (
              <div className="bg-card border border-border rounded-xl p-12 text-center">
                <Award className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">No Certificates Yet</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Take skill tests to earn blockchain-verified certificates that prove your expertise to employers.
                </p>
                <Button onClick={() => (window.location.href = "/test-center")} className="gap-2">
                  Go to Test Center
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <>
                {/* Search and Filter */}
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search certificates..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button variant="outline" className="gap-2 bg-transparent">
                    <Filter className="w-4 h-4" />
                    Filter
                  </Button>
                </div>

                {/* Certificates Tabs */}
                <Tabs defaultValue="all" className="w-full">
                  <TabsList className="bg-secondary/50">
                    <TabsTrigger value="all">All ({certificates.length})</TabsTrigger>
                    <TabsTrigger value="recent">Recent ({recentCerts.length})</TabsTrigger>
                    <TabsTrigger value="programming">Programming ({programmingCerts.length})</TabsTrigger>
                    <TabsTrigger value="frontend">Frontend ({frontendCerts.length})</TabsTrigger>
                  </TabsList>

                  <TabsContent value="all" className="mt-6">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredCertificates.map((certificate) => (
                        <CertificateCard
                          key={certificate.id}
                          certificate={certificate}
                          onView={() => setSelectedCertificate(certificate)}
                        />
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="recent" className="mt-6">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {recentCerts.map((certificate) => (
                        <CertificateCard
                          key={certificate.id}
                          certificate={certificate}
                          onView={() => setSelectedCertificate(certificate)}
                        />
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="programming" className="mt-6">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {programmingCerts.map((certificate) => (
                        <CertificateCard
                          key={certificate.id}
                          certificate={certificate}
                          onView={() => setSelectedCertificate(certificate)}
                        />
                      ))}
                    </div>
                    {programmingCerts.length === 0 && (
                      <p className="text-center text-muted-foreground py-8">
                        No programming certificates yet. Take a test to earn one!
                      </p>
                    )}
                  </TabsContent>

                  <TabsContent value="frontend" className="mt-6">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {frontendCerts.map((certificate) => (
                        <CertificateCard
                          key={certificate.id}
                          certificate={certificate}
                          onView={() => setSelectedCertificate(certificate)}
                        />
                      ))}
                    </div>
                    {frontendCerts.length === 0 && (
                      <p className="text-center text-muted-foreground py-8">
                        No frontend certificates yet. Take a test to earn one!
                      </p>
                    )}
                  </TabsContent>
                </Tabs>

                {filteredCertificates.length === 0 && searchQuery && (
                  <div className="text-center py-16">
                    <Award className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No certificates found matching "{searchQuery}".</p>
                  </div>
                )}
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Link2, User, LogOut, Building2, StickyNote } from "lucide-react"
import { NotesPanel } from "@/components/notes/notes-panel"

interface HeaderProps {
  user?: { name: string; email: string; type: "user" | "company" } | null
  onLoginClick?: () => void
}

export function Header({ user, onLoginClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showNotes, setShowNotes] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem("skillchain_user")
    window.location.href = "/"
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Link2 className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Skillchain</span>
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </Link>
              <Link href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
                How It Works
              </Link>
              <Link href="/test-center" className="text-muted-foreground hover:text-foreground transition-colors">
                Test Center
              </Link>
              <Link href="/verify" className="text-muted-foreground hover:text-foreground transition-colors">
                Verify Certificate
              </Link>
              {user?.type === "company" && (
                <Link href="/company" className="text-primary hover:text-primary/80 transition-colors font-medium">
                  Company Dashboard
                </Link>
              )}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              {user && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowNotes(true)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <StickyNote className="w-5 h-5" />
                </Button>
              )}

              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-secondary/50 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      {user.type === "company" ? (
                        <Building2 className="w-4 h-4 text-primary" />
                      ) : (
                        <User className="w-4 h-4 text-primary" />
                      )}
                    </div>
                    <span className="text-sm font-medium text-foreground">{user.name}</span>
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-xl shadow-lg py-2">
                      <Link
                        href={user.type === "company" ? "/company" : "/dashboard"}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-secondary/50"
                      >
                        <User className="w-4 h-4" />
                        {user.type === "company" ? "Company Dashboard" : "My Dashboard"}
                      </Link>
                      <button
                        onClick={() => setShowNotes(true)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-secondary/50 w-full"
                      >
                        <StickyNote className="w-4 h-4" />
                        My Notes
                      </button>
                      <hr className="my-2 border-border" />
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-destructive hover:bg-destructive/10 w-full"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Button variant="ghost" className="text-foreground" onClick={onLoginClick}>
                    Sign In
                  </Button>
                  <Link href="/dashboard">
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Get Started</Button>
                  </Link>
                </>
              )}
            </div>

            <button
              className="md:hidden p-2 text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-border">
              <nav className="flex flex-col gap-4">
                <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                  Features
                </Link>
                <Link href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
                  How It Works
                </Link>
                <Link href="/test-center" className="text-muted-foreground hover:text-foreground transition-colors">
                  Test Center
                </Link>
                <Link href="/verify" className="text-muted-foreground hover:text-foreground transition-colors">
                  Verify Certificate
                </Link>
                {user && (
                  <button
                    onClick={() => setShowNotes(true)}
                    className="text-left text-muted-foreground hover:text-foreground transition-colors"
                  >
                    My Notes
                  </button>
                )}
                <div className="flex flex-col gap-2 pt-4 border-t border-border">
                  {user ? (
                    <>
                      <Link href={user.type === "company" ? "/company" : "/dashboard"}>
                        <Button variant="ghost" className="w-full text-foreground">
                          {user.type === "company" ? "Company Dashboard" : "My Dashboard"}
                        </Button>
                      </Link>
                      <Button variant="ghost" className="w-full text-destructive" onClick={handleLogout}>
                        Sign Out
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button variant="ghost" className="w-full text-foreground" onClick={onLoginClick}>
                        Sign In
                      </Button>
                      <Link href="/dashboard">
                        <Button className="w-full bg-primary text-primary-foreground">Get Started</Button>
                      </Link>
                    </>
                  )}
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Notes Panel */}
      <NotesPanel isOpen={showNotes} onClose={() => setShowNotes(false)} />
    </>
  )
}

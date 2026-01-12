"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  User,
  Bell,
  Shield,
  Palette,
  Save,
  Camera,
  Lock,
  Trash2,
  Download,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface UserSettings {
  name: string
  email: string
  avatar: string
  jobTitle: string
  company: string
  location: string
  bio: string
  linkedIn: string
  github: string
  portfolio: string
  notifications: {
    email: boolean
    push: boolean
    weeklyDigest: boolean
    newCourses: boolean
    certExpiry: boolean
    jobAlerts: boolean
  }
  privacy: {
    profilePublic: boolean
    showSkills: boolean
    showCertificates: boolean
    allowRecruiterContact: boolean
  }
  preferences: {
    theme: "light" | "dark" | "system"
    language: string
    timezone: string
    hoursPerWeek: number
  }
}

const defaultSettings: UserSettings = {
  name: "",
  email: "",
  avatar: "",
  jobTitle: "",
  company: "",
  location: "",
  bio: "",
  linkedIn: "",
  github: "",
  portfolio: "",
  notifications: {
    email: true,
    push: true,
    weeklyDigest: true,
    newCourses: true,
    certExpiry: true,
    jobAlerts: false,
  },
  privacy: {
    profilePublic: true,
    showSkills: true,
    showCertificates: true,
    allowRecruiterContact: true,
  },
  preferences: {
    theme: "dark",
    language: "en",
    timezone: "UTC",
    hoursPerWeek: 10,
  },
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings>(defaultSettings)
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  useEffect(() => {
    // Load settings from localStorage
    const storedUser = localStorage.getItem("skillchain_user")
    const storedSettings = localStorage.getItem("skillchain_settings")

    if (storedUser) {
      const user = JSON.parse(storedUser)
      setSettings((prev) => ({
        ...prev,
        name: user.name || "",
        email: user.email || "",
      }))
    }

    if (storedSettings) {
      setSettings((prev) => ({ ...prev, ...JSON.parse(storedSettings) }))
    }
  }, [])

  const handleSave = async () => {
    setIsSaving(true)

    // Simulate save
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Save to localStorage
    localStorage.setItem("skillchain_settings", JSON.stringify(settings))

    // Update user info
    const storedUser = localStorage.getItem("skillchain_user")
    if (storedUser) {
      const user = JSON.parse(storedUser)
      user.name = settings.name
      user.email = settings.email
      localStorage.setItem("skillchain_user", JSON.stringify(user))
    }

    setIsSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleExportData = () => {
    const data = {
      settings,
      analysis: localStorage.getItem("skillchain_analysis"),
      notes: localStorage.getItem("skillchain_notes"),
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "skillchain-data.json"
    a.click()
  }

  const handleDeleteAccount = () => {
    if (confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      localStorage.removeItem("skillchain_user")
      localStorage.removeItem("skillchain_settings")
      localStorage.removeItem("skillchain_analysis")
      localStorage.removeItem("skillchain_notes")
      window.location.href = "/"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16 flex">
        <DashboardSidebar />
        <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-64">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
                <p className="text-muted-foreground">Manage your account and preferences</p>
              </div>
              <Button onClick={handleSave} disabled={isSaving} className="gap-2">
                {isSaving ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Saving...
                  </>
                ) : saved ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Saved!
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>

            <Tabs defaultValue="profile" className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-secondary/50 mb-8">
                <TabsTrigger value="profile" className="gap-2">
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">Profile</span>
                </TabsTrigger>
                <TabsTrigger value="notifications" className="gap-2">
                  <Bell className="w-4 h-4" />
                  <span className="hidden sm:inline">Notifications</span>
                </TabsTrigger>
                <TabsTrigger value="privacy" className="gap-2">
                  <Shield className="w-4 h-4" />
                  <span className="hidden sm:inline">Privacy</span>
                </TabsTrigger>
                <TabsTrigger value="preferences" className="gap-2">
                  <Palette className="w-4 h-4" />
                  <span className="hidden sm:inline">Preferences</span>
                </TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile" className="space-y-6">
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-6">Profile Information</h3>

                  {/* Avatar */}
                  <div className="flex items-center gap-6 mb-8">
                    <div className="relative">
                      <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-3xl font-bold text-primary">
                        {settings.name?.charAt(0) || "U"}
                      </div>
                      <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors">
                        <Camera className="w-4 h-4" />
                      </button>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Profile Photo</p>
                      <p className="text-sm text-muted-foreground mb-2">JPG, PNG or GIF. Max 2MB.</p>
                      <Button variant="outline" size="sm" className="bg-transparent">
                        Upload Photo
                      </Button>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={settings.name}
                        onChange={(e) => setSettings((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={settings.email}
                        onChange={(e) => setSettings((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="jobTitle">Job Title</Label>
                      <Input
                        id="jobTitle"
                        value={settings.jobTitle}
                        onChange={(e) => setSettings((prev) => ({ ...prev, jobTitle: e.target.value }))}
                        placeholder="Software Developer"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company</Label>
                      <Input
                        id="company"
                        value={settings.company}
                        onChange={(e) => setSettings((prev) => ({ ...prev, company: e.target.value }))}
                        placeholder="Tech Corp"
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="bio">Bio</Label>
                      <textarea
                        id="bio"
                        value={settings.bio}
                        onChange={(e) => setSettings((prev) => ({ ...prev, bio: e.target.value }))}
                        placeholder="Tell us about yourself..."
                        className="w-full min-h-[100px] px-3 py-2 bg-background border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-6">Social Links</h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="linkedin">LinkedIn</Label>
                      <Input
                        id="linkedin"
                        value={settings.linkedIn}
                        onChange={(e) => setSettings((prev) => ({ ...prev, linkedIn: e.target.value }))}
                        placeholder="https://linkedin.com/in/username"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="github">GitHub</Label>
                      <Input
                        id="github"
                        value={settings.github}
                        onChange={(e) => setSettings((prev) => ({ ...prev, github: e.target.value }))}
                        placeholder="https://github.com/username"
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="portfolio">Portfolio Website</Label>
                      <Input
                        id="portfolio"
                        value={settings.portfolio}
                        onChange={(e) => setSettings((prev) => ({ ...prev, portfolio: e.target.value }))}
                        placeholder="https://yourwebsite.com"
                      />
                    </div>
                  </div>
                </div>

                {/* Change Password */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-6">Change Password</h3>
                  <div className="space-y-4 max-w-md">
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword">Current Password</Label>
                      <div className="relative">
                        <Input
                          id="currentPassword"
                          type={showCurrentPassword ? "text" : "password"}
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          placeholder="Enter current password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newPassword">New Password</Label>
                      <div className="relative">
                        <Input
                          id="newPassword"
                          type={showNewPassword ? "text" : "password"}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Enter new password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm New Password</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm new password"
                      />
                    </div>
                    <Button variant="outline" className="bg-transparent gap-2">
                      <Lock className="w-4 h-4" />
                      Update Password
                    </Button>
                  </div>
                </div>
              </TabsContent>

              {/* Notifications Tab */}
              <TabsContent value="notifications" className="space-y-6">
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-6">Email Notifications</h3>
                  <div className="space-y-6">
                    {[
                      { key: "email", label: "Email Notifications", description: "Receive notifications via email" },
                      {
                        key: "weeklyDigest",
                        label: "Weekly Digest",
                        description: "Get a summary of your progress every week",
                      },
                      {
                        key: "newCourses",
                        label: "New Courses",
                        description: "Be notified when new learning resources are added",
                      },
                      {
                        key: "certExpiry",
                        label: "Certificate Expiry",
                        description: "Get reminded before certificates expire",
                      },
                      {
                        key: "jobAlerts",
                        label: "Job Alerts",
                        description: "Receive job opportunities matching your skills",
                      },
                    ].map(({ key, label, description }) => (
                      <div key={key} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{label}</p>
                          <p className="text-sm text-muted-foreground">{description}</p>
                        </div>
                        <Switch
                          checked={settings.notifications[key as keyof typeof settings.notifications]}
                          onCheckedChange={(checked) =>
                            setSettings((prev) => ({
                              ...prev,
                              notifications: { ...prev.notifications, [key]: checked },
                            }))
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-6">Push Notifications</h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Browser Notifications</p>
                      <p className="text-sm text-muted-foreground">Receive push notifications in your browser</p>
                    </div>
                    <Switch
                      checked={settings.notifications.push}
                      onCheckedChange={(checked) =>
                        setSettings((prev) => ({
                          ...prev,
                          notifications: { ...prev.notifications, push: checked },
                        }))
                      }
                    />
                  </div>
                </div>
              </TabsContent>

              {/* Privacy Tab */}
              <TabsContent value="privacy" className="space-y-6">
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-6">Profile Visibility</h3>
                  <div className="space-y-6">
                    {[
                      {
                        key: "profilePublic",
                        label: "Public Profile",
                        description: "Allow others to view your profile",
                      },
                      {
                        key: "showSkills",
                        label: "Show Skills",
                        description: "Display your skills on your public profile",
                      },
                      {
                        key: "showCertificates",
                        label: "Show Certificates",
                        description: "Display your certificates on your public profile",
                      },
                      {
                        key: "allowRecruiterContact",
                        label: "Recruiter Contact",
                        description: "Allow recruiters to contact you about opportunities",
                      },
                    ].map(({ key, label, description }) => (
                      <div key={key} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{label}</p>
                          <p className="text-sm text-muted-foreground">{description}</p>
                        </div>
                        <Switch
                          checked={settings.privacy[key as keyof typeof settings.privacy]}
                          onCheckedChange={(checked) =>
                            setSettings((prev) => ({
                              ...prev,
                              privacy: { ...prev.privacy, [key]: checked },
                            }))
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-6">Data Management</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
                      <div>
                        <p className="font-medium text-foreground">Export Your Data</p>
                        <p className="text-sm text-muted-foreground">Download all your data in JSON format</p>
                      </div>
                      <Button variant="outline" className="bg-transparent gap-2" onClick={handleExportData}>
                        <Download className="w-4 h-4" />
                        Export
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                      <div>
                        <p className="font-medium text-foreground">Delete Account</p>
                        <p className="text-sm text-muted-foreground">Permanently delete your account and all data</p>
                      </div>
                      <Button
                        variant="outline"
                        className="bg-transparent text-destructive border-destructive hover:bg-destructive/10 gap-2"
                        onClick={handleDeleteAccount}
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Preferences Tab */}
              <TabsContent value="preferences" className="space-y-6">
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-6">Appearance</h3>
                  <div className="space-y-4">
                    <Label>Theme</Label>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { value: "light", label: "Light" },
                        { value: "dark", label: "Dark" },
                        { value: "system", label: "System" },
                      ].map(({ value, label }) => (
                        <button
                          key={value}
                          onClick={() =>
                            setSettings((prev) => ({
                              ...prev,
                              preferences: { ...prev.preferences, theme: value as "light" | "dark" | "system" },
                            }))
                          }
                          className={cn(
                            "p-4 rounded-lg border-2 transition-all text-center",
                            settings.preferences.theme === value
                              ? "border-primary bg-primary/10"
                              : "border-border hover:border-primary/50",
                          )}
                        >
                          <span className="font-medium text-foreground">{label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-6">Localization</h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="language">Language</Label>
                      <select
                        id="language"
                        value={settings.preferences.language}
                        onChange={(e) =>
                          setSettings((prev) => ({
                            ...prev,
                            preferences: { ...prev.preferences, language: e.target.value },
                          }))
                        }
                        className="w-full h-10 px-3 bg-background border border-input rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="en">English</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                        <option value="de">German</option>
                        <option value="zh">Chinese</option>
                        <option value="ja">Japanese</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="timezone">Timezone</Label>
                      <select
                        id="timezone"
                        value={settings.preferences.timezone}
                        onChange={(e) =>
                          setSettings((prev) => ({
                            ...prev,
                            preferences: { ...prev.preferences, timezone: e.target.value },
                          }))
                        }
                        className="w-full h-10 px-3 bg-background border border-input rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="UTC">UTC</option>
                        <option value="America/New_York">Eastern Time (US)</option>
                        <option value="America/Los_Angeles">Pacific Time (US)</option>
                        <option value="Europe/London">London</option>
                        <option value="Europe/Paris">Paris</option>
                        <option value="Asia/Tokyo">Tokyo</option>
                        <option value="Asia/Shanghai">Shanghai</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-6">Learning Preferences</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="hoursPerWeek">Hours Available Per Week</Label>
                      <p className="text-sm text-muted-foreground mb-2">
                        This helps us create a personalized learning roadmap
                      </p>
                      <div className="flex items-center gap-4">
                        <input
                          type="range"
                          id="hoursPerWeek"
                          min="5"
                          max="40"
                          value={settings.preferences.hoursPerWeek}
                          onChange={(e) =>
                            setSettings((prev) => ({
                              ...prev,
                              preferences: { ...prev.preferences, hoursPerWeek: Number.parseInt(e.target.value) },
                            }))
                          }
                          className="flex-1"
                        />
                        <span className="w-16 text-center font-medium text-foreground">
                          {settings.preferences.hoursPerWeek}h/week
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}

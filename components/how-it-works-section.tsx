import { Upload, Target, TrendingUp } from "lucide-react"

export function HowItWorksSection() {
  const steps = [
    {
      icon: Upload,
      step: "01",
      title: "Upload Your CV",
      description:
        "Simply drag and drop your resume in PDF, DOCX, or TXT format. Our AI instantly extracts your skills and experience.",
    },
    {
      icon: Target,
      step: "02",
      title: "Select Target Role",
      description:
        "Choose from hundreds of job roles or search for your dream position. We'll analyze the required skills for that role.",
    },
    {
      icon: TrendingUp,
      step: "03",
      title: "Get Recommendations",
      description: "Receive a personalized learning path, skill gap analysis, and timeline to reach your career goals.",
    },
  ]

  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border mb-4">
            <span className="text-sm text-muted-foreground">Simple Process</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            Get from where you are to where you want to be in three simple steps.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((item, index) => (
            <div key={index} className="relative group">
              <div className="bg-card border border-border rounded-2xl p-8 h-full transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <span className="text-5xl font-bold text-muted/20">{item.step}</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

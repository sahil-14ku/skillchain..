import { Brain, BarChart3, GraduationCap, Award, Map, MessageSquare, Shield, Users } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Brain,
      title: "AI Skill Extraction",
      description: "Advanced NLP analyzes your CV to identify and categorize all your skills with confidence scores.",
    },
    {
      icon: BarChart3,
      title: "Gap Analysis",
      description:
        "Visual comparison between your current skills and target role requirements with actionable insights.",
    },
    {
      icon: GraduationCap,
      title: "Learning Paths",
      description: "Curated video courses, articles, and resources personalized to fill your specific skill gaps.",
    },
    {
      icon: Award,
      title: "Blockchain Certificates",
      description: "Earn tamper-proof, verifiable certificates stored on blockchain that employers can trust.",
    },
    {
      icon: Map,
      title: "Skill Roadmap",
      description: "Interactive timeline showing your path to mastery with milestones and estimated completion dates.",
    },
    {
      icon: MessageSquare,
      title: "AI Mentor",
      description: "24/7 chatbot assistant to answer questions, provide guidance, and keep you motivated.",
    },
    {
      icon: Shield,
      title: "Skill Tests",
      description: "Comprehensive assessments across multiple domains to validate and certify your expertise.",
    },
    {
      icon: Users,
      title: "Community Insights",
      description: "See how you compare with others targeting similar roles and discover trending skills.",
    },
  ]

  return (
    <section id="features" className="py-24 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border mb-4">
            <span className="text-sm text-muted-foreground">Platform Features</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Everything You Need to
            <br />
            <span className="text-primary">Accelerate Your Career</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            A comprehensive suite of tools designed to help you identify, develop, and certify your skills.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-xl p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

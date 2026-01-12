export function StatsSection() {
  const stats = [
    { value: "50K+", label: "Skills Analyzed", company: "Enterprise Ready" },
    { value: "98%", label: "Accuracy Rate", company: "AI Powered" },
    { value: "10K+", label: "Certificates Issued", company: "Blockchain Verified" },
    { value: "500+", label: "Partner Companies", company: "Industry Trusted" },
  ]

  return (
    <section className="py-16 border-y border-border bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center md:text-left">
              <div className="text-3xl sm:text-4xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-muted-foreground mb-2">{stat.label}</div>
              <div className="text-xs text-primary font-medium uppercase tracking-wider">{stat.company}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

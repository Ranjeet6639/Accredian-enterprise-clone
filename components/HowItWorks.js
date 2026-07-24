const steps = [
  {
    step: '01',
    title: 'Discover',
    description: 'Our consultants map skill gaps, business goals, and organizational requirements.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Co-create a custom learning journey with our academic partners, tailored to your stack.',
  },
  {
    step: '03',
    title: 'Deploy',
    description: 'Onboard teams with platform access, orientation, and dedicated mentor assignment.',
  },
  {
    step: '04',
    title: 'Track',
    description: 'Real-time analytics and monthly business reviews keep ROI clear and measurable.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-white/10 bg-white/[0.02] py-24">
      <div className="container-px mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">How It Works</span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
            From onboarding to <span className="gradient-text">measurable ROI</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.step} className="relative">
              <div className="card h-full p-6">
                <span className="text-sm font-bold text-brand-400">{s.step}</span>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{s.description}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="absolute right-[-14px] top-1/2 hidden h-px w-6 -translate-y-1/2 bg-white/15 lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import {
  BarChart3,
  BookOpenCheck,
  Users2,
  Sparkles,
  ShieldCheck,
  Brain,
} from 'lucide-react'

const features = [
  {
    icon: BookOpenCheck,
    title: 'Curated Curriculum',
    description:
      'Programs co-designed with IITs, IIMs, and global universities. Every course is rigorously structured for real-world applicability.',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    description:
      'Track completion rates, engagement metrics, and ROI reporting — all in one live command center dashboard.',
  },
  {
    icon: Users2,
    title: 'Live Mentorship',
    description:
      '1:1 live sessions with industry practitioners across AI/ML, Data Science, Product, and Leadership.',
  },
  {
    icon: Sparkles,
    title: 'Cohort-Based Learning',
    description:
      'Structured cohorts foster collaboration, accountability, and peer learning — driving completion rates above 94%.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Credentials',
    description:
      'Globally recognized certifications from partner institutions — verifiable, shareable, and career-defining.',
  },
  {
    icon: Brain,
    title: 'Adaptive Learning Engine',
    description:
      'AI-driven paths surface the right content at the right time, maximizing engagement and long-term retention.',
  },
]

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="card group p-6">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300 transition-colors group-hover:bg-brand-500/25">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/55">{description}</p>
    </div>
  )
}

export default function Features() {
  return (
    <section id="why" className="py-24">
      <div className="container-px mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">Why Accredian Enterprise</span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
            The operating system for
            <span className="gradient-text"> enterprise learning</span>
          </h2>
          <p className="mt-4 text-base text-white/55">
            From curriculum design to analytics, everything your L&amp;D team needs to
            drive measurable skill transformation across your organization.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  )
}

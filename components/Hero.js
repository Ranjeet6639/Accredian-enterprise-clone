import { ArrowRight, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-20 sm:pt-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-grid-pattern bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_60%,transparent_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-10%] -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-brand-600/30 blur-[120px]"
      />

      <div className="container-px mx-auto max-w-5xl text-center">
        <div className="section-label mx-auto">
          <Sparkles className="h-3.5 w-3.5" />
          Trusted by 150+ enterprise learning teams
        </div>

        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Upskill Your Workforce
          <br />
          <span className="gradient-text">At Scale</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
          Partner with IITs, IIMs, and global universities to upskill your teams with
          curated programs, live mentorship, and real-time analytics — the operating
          system for ambitious learning organizations.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="#contact" className="btn-primary">
            Book a Demo
            <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#why" className="btn-secondary">
            Explore the Platform
          </a>
        </div>

        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
          {[
            ['500+', 'Expert Mentors'],
            ['94%', 'Completion Rate'],
            ['150+', 'Enterprise Partners'],
            ['40%', 'Avg. Velocity Gain'],
          ].map(([stat, label]) => (
            <div key={label} className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-5">
              <div className="text-2xl font-bold text-brand-300 sm:text-3xl">{stat}</div>
              <div className="mt-1 text-xs text-white/50">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

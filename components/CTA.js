import LeadForm from './LeadForm'

export default function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/20 blur-[120px]"
      />
      <div className="container-px mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="section-label">Get Started</span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to upskill your <span className="gradient-text">enterprise team?</span>
          </h2>
          <p className="mt-4 max-w-md text-base text-white/55">
            Tell us a bit about your organization and we&apos;ll put together a tailored
            learning roadmap — no commitment required.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-white/60">
            {['Free skill-gap consultation', 'Custom curriculum proposal', 'Pilot cohort within 2 weeks'].map(
              (item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        <LeadForm />
      </div>
    </section>
  )
}

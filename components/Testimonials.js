import { Quote } from 'lucide-react'

const testimonials = [
  {
    quote:
      'Within 6 months, our data engineering team\u2019s velocity improved by 40%. The ROI is undeniable.',
    name: 'Head of L&D',
    role: 'Fortune 500 Technology Company',
  },
  {
    quote:
      'The combination of IIT-quality curriculum and live mentorship is unlike anything else in the market.',
    name: 'CHRO',
    role: 'Leading BFSI Enterprise',
  },
  {
    quote:
      'We onboarded 300 managers across three geographies simultaneously. Completion rates hit 96%.',
    name: 'VP, People &amp; Culture',
    role: 'Global Consulting Firm',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24">
      <div className="container-px mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">Testimonials</span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted by <span className="gradient-text">L&amp;D leaders</span>
          </h2>
          <p className="mt-4 text-base text-white/55">
            Hear from the L&amp;D leaders and CHROs who transformed their organizations
            with Accredian Enterprise.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="card flex h-full flex-col justify-between p-6">
              <Quote className="h-6 w-6 text-brand-400/60" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-white/75">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-4">
                <div className="text-sm font-semibold text-white">{t.name}</div>
                <div className="text-xs text-white/45">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

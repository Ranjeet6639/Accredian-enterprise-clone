const partners = ['IIT Guwahati', 'IIM Ranchi', 'IIM Trichy', 'XLRI Jamshedpur', 'SP Jain', 'IIT Roorkee']

export default function LogoStrip() {
  return (
    <section id="platform" className="border-y border-white/10 bg-white/[0.02] py-10">
      <div className="container-px mx-auto max-w-6xl">
        <p className="text-center text-xs font-medium uppercase tracking-widest text-white/40">
          Co-designed with India&apos;s top academic institutions
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {partners.map((name) => (
            <span key={name} className="text-sm font-semibold tracking-tight text-white/40 transition-colors hover:text-white/70">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

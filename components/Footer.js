import { GraduationCap, Linkedin, Twitter, Instagram } from 'lucide-react'

const columns = [
  {
    title: 'Platform',
    links: ['Curriculum', 'Mentorship', 'Analytics Dashboard', 'Certifications'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Partners', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Case Studies', 'Blog', 'Help Center', 'Enterprise Guide'],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-white/[0.02] pt-16">
      <div className="container-px mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-10 pb-12 sm:grid-cols-4">
          <div className="col-span-2">
            <a href="#top" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500">
                <GraduationCap className="h-5 w-5 text-white" />
              </span>
              <span className="text-base font-bold tracking-tight">
                Accredian <span className="text-brand-300">Enterprise</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-white/45">
              The operating system for enterprise learning organizations — curriculum,
              mentorship, and analytics in one platform.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Linkedin, Twitter, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-colors hover:border-brand-400 hover:text-brand-300"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-white/45 transition-colors hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 sm:flex-row">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Accredian Enterprise. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Built as a partial clone for educational/assignment purposes.
          </p>
        </div>
      </div>
    </footer>
  )
}

import './globals.css'

export const metadata = {
  title: 'Accredian Enterprise | Upskill Your Workforce at Scale',
  description:
    'Partner with IITs, IIMs, and global universities to upskill your teams with curated programs, live mentorship, and real-time analytics.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ink-900 font-sans text-white antialiased">
        {children}
      </body>
    </html>
  )
}

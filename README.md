# Accredian Enterprise — Partial Clone (Next.js)

A partial recreation of [enterprise.accredian.com](https://enterprise.accredian.com/), built with Next.js (App Router), Tailwind CSS, and functional React components with hooks.

**Live demo:** _add your Vercel URL here after deploying_
**Repository:** _add your GitHub repo URL here_

---

## 🧱 Tech Stack

- **Next.js 14** (App Router)
- **React** functional components + hooks (`useState`, `useEffect`)
- **Tailwind CSS** for styling
- **lucide-react** for icons
- **Next.js Route Handlers** (`app/api/leads/route.js`) for the bonus lead-capture API

## 📂 Structure

```
app/
  layout.js          # Root layout, metadata
  page.js             # Composes all sections
  globals.css         # Tailwind directives + shared utility classes
  api/leads/route.js  # POST/GET API route for the lead capture form
components/
  Navbar.js           # Sticky responsive nav with mobile menu
  Hero.js              # Landing hero + stats
  LogoStrip.js          # Partner institution strip
  Features.js            # Reusable FeatureCard grid (6 features)
  HowItWorks.js           # 4-step process
  Testimonials.js          # Reusable testimonial cards
  CTA.js                    # Call-to-action + lead form
  LeadForm.js                # Controlled form, POSTs to /api/leads
  Footer.js                   # Footer with link columns + socials
```

## 🚀 Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open http://localhost:3000
```

To build and run a production build locally:

```bash
npm run build
npm run start
```

### Deploying to Vercel

1. Push this repo to GitHub.
2. Import the repo at [vercel.com/new](https://accredian-enterprise-clone-ten-fawn.vercel.app/).
3. Framework preset: **Next.js** (auto-detected). No environment variables required.
4. Deploy — Vercel will run `npm run build` automatically.

---

## 🎯 Approach Taken

1. **Content audit** — Since I didn't have direct browser access to screenshot the live site pixel-by-pixel, I researched the site's actual copy/sections (hero messaging, feature set, process steps, testimonials) so the clone reflects real content and structure rather than a generic template.
2. **Component-first build** — Broke the page into independent, reusable sections (`Navbar`, `Hero`, `Features`, `HowItWorks`, `Testimonials`, `CTA`, `Footer`), each self-contained so they can be reordered or reused elsewhere.
3. **Reusability** — `FeatureCard` inside `Features.js` and the `Field` input inside `LeadForm.js` are small internal components that map over data arrays instead of being hand-duplicated six times.
4. **Responsive-first CSS** — Built mobile-first with Tailwind's `sm:` / `lg:` breakpoints; verified the nav collapses into a mobile menu, and grids collapse from 3 → 2 → 1 columns.
5. **Bonus: lead capture form** — `LeadForm.js` is a controlled client component (`'use client'`) that POSTs JSON to `app/api/leads/route.js`, a real Next.js Route Handler with server-side validation (required fields + email format) and appropriate status codes (`201` success, `400` validation error). Data is held in an in-memory array for the demo; swapping in a real database (Postgres/Mongo) would just mean replacing the array with a DB call in `route.js`.

## 🤖 AI Usage Explanation

- **Where AI helped:** Claude was used to scaffold the entire Next.js/Tailwind project structure, generate the section components, write the API route handler with validation, and draft this README. Claude also researched the live Accredian Enterprise site's actual section copy so the clone wasn't built on guessed/generic content.
- **What I modified/improved manually:** _(fill this in with what you personally reviewed/tweaked — e.g., "Adjusted color palette to match brand blue more closely," "Simplified the hero copy," "Tested responsiveness on my own device and tweaked breakpoints," "Reviewed and tested the API route with real form submissions.")_ Assignments generally expect you to genuinely review and tune the output, so spend a few minutes doing a real pass before submitting — see the note below.

## 🔧 Improvements With More Time

- Recreate the site's specific visual identity more precisely (exact color values, imagery, and iconography) with direct visual reference.
- Add scroll-triggered entrance animations (Framer Motion) for section reveals.
- Add form persistence to a real database (Postgres via Prisma or MongoDB) instead of the in-memory array.
- Add unit tests (Jest + React Testing Library) for `LeadForm` and the API route.
- Add an animated/interactive analytics dashboard mockup section, since that's a core Accredian Enterprise selling point.
- SEO polish: Open Graph tags, sitemap, structured data.

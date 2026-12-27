# Gopi Tammana — Engineering portfolio

A React-first personal portfolio for recruiters and engineers. The homepage makes career context, impact, skills, awards and credentials easy to scan. Four individual case studies describe actual public repositories, including their limitations. No confidential employer data, phone number or recipient email is included.

## Build your own portfolio with the Portfolio Builder skill

This repository includes a reusable, agent-friendly workflow based on the process used to create this site. It asks about your career, goals, design preferences, technology, privacy, contact form, and hosting before implementing a personalized portfolio.

- [Portfolio Builder skill](.agents/skills/portfolio-builder/SKILL.md)
- [Discovery questions](.agents/skills/portfolio-builder/references/discovery.md)
- [Design, engineering, and deployment guidance](.agents/skills/portfolio-builder/references/implementation.md)

Copy the entire `.agents/skills/portfolio-builder/` directory into your own agent's supported skills location, or provide the skill and its two reference files directly to an AI coding assistant. Start with: **Use the portfolio-builder skill to plan and build my portfolio using my resume, goals, technology stack, and preferred design. Ask me about any major missing details before coding.**

The workflow is adaptable; do not reuse this site's personal information, profile images, resume, or contact endpoint. Optional companion skill links are included in the implementation guide. No companion installation is required.

## Stack

- React + TypeScript, Vite and React Router
- Tailwind CSS v4, CSS custom properties and local variable fonts
- Lucide icons
- Vitest and React Testing Library
- Formspree for contact delivery, no custom backend

## Run locally

Requires Node.js 22.12+ (or a supported LTS release satisfying Vite's engine requirements) and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To test or preview a production build:

```sh
npm test
npm run typecheck
npm run build
npm run preview
```

## Features

- Responsive light-first UI, selectable dark theme, local theme preference.
- Experience timeline, React-focused skills, measurable career outcomes.
- Four standalone project routes with source links and clearly labelled illustrative previews.
- Public-safe downloadable resume, generated from verified profile details. Review all copy and resume before publishing.
- Accessible labeled form, native validation, submission feedback and request lock. Successful responses clear the form; failed responses preserve it.
- No backend/database or runtime credentials. Formspree receives visitor-submitted contact information only when configured; LinkedIn is the fallback.

## Contact form integration

The supplied Formspree endpoint is configured by default in the React contact component. The existing AJAX POST implementation sends FormData and handles failures, pending requests and successful resets without adding another SDK. The public form ID is not a secret.

1. Confirm the recipient email is verified in the Formspree dashboard.
2. To use a different form, copy `.env.example` to `.env.local` and set `VITE_FORMSPREE_ID`. Restart Vite or rebuild.
3. Test a real submission and confirm the email arrives in your inbox. Check spam settings and the current plan quota. Never commit personal credentials or a raw recipient email.

The development tests use mocked HTTP responses; they do not send mail or prove actual inbox delivery.

## Deploy free with Cloudflare Pages (after approval)

1. Connect this GitHub repository to a new Pages project.
2. Choose Vite/React; build command `npm run build`, output directory `dist`.
3. The supplied Formspree ID is already set; optionally override it with the build variable `VITE_FORMSPREE_ID`.
4. Deploy and test each direct case-study URL, contact form and resume. The included `public/_redirects` supplies SPA routing fallback. Update domain-dependent metadata and sitemap when the final URL is known.

## Update content

- `src/content.ts` — biography, verified experience, skills, awards and project case-study data.
- `src/App.tsx` — shared layout, sections and route views.
- `src/ContactForm.tsx` — contact behavior.
- `src/styles.css` — visual tokens, responsive styles and project illustrations.
- `public/portrait-casual.webp` — the approved, optimized smart-casual portrait.
- `public/gopi-tammana-resume.pdf` — public resume. Update editable content in `scripts/create_resume.py`, optionally install Python ReportLab, then run `python3 scripts/create_resume.py`.

Project case-study illustrations are conceptual, not screenshots of deployed applications. Practice repositories are identified as such.

## Privacy

The site uses localStorage only for theme choice. A configured form sends name, reply email, reason and message to Formspree so the owner can reply. External professional profiles are linked, not embedded. No tracking or analytics scripts are present.

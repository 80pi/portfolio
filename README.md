# Gopi Tammana — Engineering portfolio

A React-first personal portfolio for recruiters and engineers. The homepage makes career context, impact, skills, awards and credentials easy to scan. Four individual case studies describe actual public repositories, including their limitations. No confidential employer data, phone number or recipient email is included.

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
- Public-safe downloadable résumé, generated from verified profile details. Review all copy and résumé before publishing.
- Accessible labeled form, native validation, submission feedback and request lock. Successful responses clear the form; failed responses preserve it.
- No backend/database or runtime credentials. Formspree receives visitor-submitted contact information only when configured; LinkedIn is the fallback.

## Configure your contact form before publishing

1. Create a free Formspree account at [formspree.io](https://formspree.io/) and verify your recipient email.
2. Create a form and copy its public form ID (the portion after `/f/`).
3. Copy `.env.example` to `.env.local` and fill in `VITE_FORMSPREE_ID`. Restart Vite or rebuild. The form ID is public, not a secret.
4. Test a real submission and confirm the email arrives in your inbox. Check spam settings and quota; the free plan currently permits 50 submissions/month (see Formspree's current pricing).
5. Never commit personal credentials or a raw recipient email. Until configured, the form explicitly reports that it is unavailable; it never pretends to send a message.

The development tests use mocked HTTP responses; they do not send mail or prove actual inbox delivery.

## Deploy free with Cloudflare Pages (after approval)

1. Connect this GitHub repository to a new Pages project.
2. Choose Vite/React; build command `npm run build`, output directory `dist`.
3. Configure the build variable `VITE_FORMSPREE_ID` once the form is verified.
4. Deploy and test each direct case-study URL, contact form and résumé. The included `public/_redirects` supplies SPA routing fallback. Update domain-dependent metadata and sitemap when the final URL is known.

## Update content

- `src/content.ts` — biography, verified experience, skills, awards and project case-study data.
- `src/App.tsx` — shared layout, sections and route views.
- `src/ContactForm.tsx` — contact behavior.
- `src/styles.css` — visual tokens, responsive styles and project illustrations.
- `public/portrait.webp` — the approved, optimized smart-casual portrait.
- `public/gopi-tammana-resume.pdf` — public résumé. Update editable content in `scripts/create_resume.py`, optionally install Python ReportLab, then run `python3 scripts/create_resume.py`.

Project case-study illustrations are conceptual, not screenshots of deployed applications. Practice repositories are identified as such.

## Privacy

The site uses localStorage only for theme choice. A configured form sends name, reply email, reason and message to Formspree so the owner can reply. External professional profiles are linked, not embedded. No tracking or analytics scripts are present.

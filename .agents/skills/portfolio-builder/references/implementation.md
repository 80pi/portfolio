# Design, implementation and release reference

## Optional skill links

These are recommended companion tools, not bundled dependencies. Use available equivalents or follow the principles independently. Review the upstream instructions and permissions before installation; do not silently install tools or fetch/run untrusted scripts.

| Skill / project | Use for |
| --- | --- |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Design direction, palettes, typography, responsive patterns, accessibility and UI quality checks. Adapt the recommendations to the owner. |
| [Ponytail](https://github.com/DietrichGebert/ponytail) | Avoid unnecessary dependencies, abstractions and unnecessary code; reuse practical components and audit complexity. |
| [Matt Pocock's engineering skills](https://github.com/mattpocock/skills) | Targeted requirements interviews, specification, test-driven feature work and code review. |
| [Superpowers](https://github.com/obra/superpowers) | Brainstorming, planning, incremental implementation, debugging and verification before completion. |

Use the user's installed versions when available. Link to upstream projects for reference rather than copying their skill text into this skill.

## Visual system and information architecture

Choose a direction based on the audience and personal preference, not a fixed template. Establish spacing, type scale, semantic color tokens, readable contrast, consistent borders/radii and a responsive grid. Offer visual mockups or a preview for material design choices. Prefer readable text and sufficient whitespace; use restrained motion and meaningful imagery. Do not clutter a portfolio with decorative labels, fake dashboards, unverifiable testimonials, or skill percentages.

Potential structures:

- Professional editorial: clear hero, featured impact, experience timeline, selected projects, skills, credentials, contact.
- Minimal developer: compact introduction, accessible work samples, stack, project writeups, concise career history, contact.
- Creative: distinctive typography and visuals, project-first narrative with a consistent readable navigation.
- Career transition or early career: emphasize transferable achievements, skills, learning projects and education; never invent professional experience.

Themes may be light, dark, system-aware, or single-mode based on preference. Keep text legible and honor reduced-motion settings. Choose meaningful link labels and keyboard-operable controls. Provide adequate focus styling and accessible form status.

## Technology choices

Use the simplest stack that meets requirements: static HTML/CSS/JS for a basic personal page, React/Vite for component-focused work, or frameworks appropriate to the owner's expertise and hosting needs. Avoid adding a backend, database, SSR or paid service just for a simple portfolio. Preserve an existing stack unless a migration is requested.

For a React example, organize content separately from shared layouts, data-driven project cards/case studies, reusable form controls, tokens and responsive CSS. Use router support only for meaningful routes. Choose stable supported framework versions compatible with the host; check official docs when configuring. Avoid cloning the reference site's personal data, configured form, imagery or resume.

## Contact, resume and privacy

See [Formspree React](https://help.formspree.io/hc/en-us/articles/360055613373-Formspree-React) and [AJAX](https://help.formspree.io/hc/en-us/articles/360013470814-Submit-forms-with-JavaScript-AJAX) documentation (check current docs and limits). A small frontend can use native fetch or an official integration; do not introduce extra packages when existing code works. Configure a distinct form endpoint owned by the portfolio owner. Validate required fields and reply email, prevent duplicate requests, show accessible success/failure states, reset only on success, and confirm actual delivery after owner authorization. A frontend form service sees the submitted data; explain or disclose handling as appropriate and collect only needed information. Provide an alternate contact path if configured.

If a resume is requested, create a public-safe version with relevant accomplishments, readable content and hyperlinks; optionally prepare an independent ATS-friendly editable document. Use conventional headings, action verbs and substantiated metrics, straightforward structure and searchable text. Confirm what to omit publicly (phone, private address, sensitive employer details). Do not claim an ATS score or guarantee recruiter responses.

## Deployment and maintenance

Compare current [Vercel](https://vercel.com/docs), [GitHub Pages](https://docs.github.com/en/pages) and [Cloudflare Pages](https://developers.cloudflare.com/pages/) hosting eligibility, free limits, routing behavior and Git integration before recommending. Stable platforms may change their terms. For a Vite SPA using typical npm scripts, install with npm ci, build with npm run build, and publish dist; configure host-specific deep-link rewrites when needed (GitHub Pages does not provide arbitrary SPA rewrite rules; use hash routing or another supported strategy if needed). Confirm any repository base path and asset URL configuration.

Review public assets and history for credentials, private resumes/photos, personal/employer identifiers and sensitive content. Keep local env files ignored; an example file may document placeholders. In Vite, VITE_ values are shipped to the client. Rotate exposed secrets rather than merely deleting them. Do not imply a client-side mechanism can hide a public site's distributed source.

Validate build and deployment, direct project links, contact, resume and mobile/desktop layout. If deployment verification isn't possible, report the limit. Use an owner-approved stable production URL; update canonical metadata and links after deployment. Add a short README with how to edit content, run, test, build, configure the contact provider, and deploy. Keep changes incremental; avoid unnecessary redesign for simple content updates.

# My Portfolio 2026

Personal portfolio built with React, Tailwind CSS, and Framer Motion.

The site is automatically built and deployed to Cloudflare Pages.

## Local development

```bash
npm ci
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Cloudflare Pages uses the build command `npm run build` and output directory `dist`.

Profile, experience, projects, skills, and education are defined in `src/App.jsx`.
The downloadable résumé is hosted externally in Cloudflare R2. Replace the existing object in R2 to keep the same link, or update `PROFILE.resumeUrl` in `src/App.jsx` if the object URL changes. Do not commit the résumé PDF to this repository.

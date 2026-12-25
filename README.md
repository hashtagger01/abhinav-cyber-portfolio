# Abhinav Kumar — Cybersecurity Portfolio

Personal cybersecurity and systems engineering portfolio built with Next.js, TypeScript, Tailwind CSS, and Motion.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification & Production Build

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Structure

- `src/lib/content.ts` — Social links, project showcase entries, case studies, skills, and timeline items
- `src/lib/security.ts` — URL protocol validation and filename sanitization
- `next.config.ts` — Strict Content Security Policy, HSTS, `X-Frame-Options`, and `Permissions-Policy` headers
- `public/resume/` — ATS-safe single-page PDF resume and preview render

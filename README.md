# Abhinav — Cybersecurity Portfolio

Futuristic personal portfolio built with Next.js, TypeScript, Motion, GSAP, and canvas animations.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Customize

### Social links & content

Edit `src/lib/content.ts`:

- `SOCIAL_LINKS` — GitHub, LinkedIn, Instagram, WhatsApp, email
- `PROJECT_SLOTS` — 10 project slots (enable, title, description, link, PDF path)
- `RESUME_CONFIG` — resume PDF + preview image paths

### Assets

- Profile photo: `public/profile.jpg`
- Resume PDF: `public/resume/abhinav-resume.pdf`
- Resume preview JPG: `public/resume/abhinav-resume-preview.jpg`
- Project PDFs: `public/projects/project-01.pdf` … `project-10.pdf`

### WhatsApp

Update `SOCIAL_LINKS.whatsapp` with your phone-based link, e.g. `https://wa.me/91XXXXXXXXXX`.

## Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- Motion
- GSAP

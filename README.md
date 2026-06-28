# My Portfolio

A personal developer portfolio built with Next.js, TypeScript, and Tailwind CSS — inspired by the layout of [soumyajit.vercel.app](https://soumyajit.vercel.app/), rebuilt from scratch with a dark violet/indigo theme, a canvas particle background, and a terminal-style typing intro.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 to view it.

## Add your own details

Everything you need to personalize is in **one file**:

```
src/data/profile.ts
```

Edit:
- `profile.name`, `profile.initials`, `profile.roles` — name, initials shown in the hero badge, and the rotating role titles in the typing animation
- `profile.location`, `profile.email`, `profile.resumeUrl`, `profile.socials` — contact info and links
- `profile.about` — your bio paragraphs and the three highlight stats
- `skills` — your skill categories and items
- `projects` — your project cards (title, description, tags, image, GitHub/demo links)

## Add your own assets

- **Resume**: replace `public/resume.pdf` with your actual resume (keep the same filename, or update `resumeUrl` in `profile.ts`)
- **Project images**: replace the placeholder SVGs in `public/projects/` with real screenshots (`.png`/`.jpg` work fine — just update the `image` path for each project in `profile.ts`)

## Project structure

```
src/
  app/
    layout.tsx        # fonts, metadata, global wrapper
    page.tsx           # assembles all sections
    globals.css        # design tokens (colors, fonts) — edit here to retheme
  components/
    Navbar.tsx
    Footer.tsx
    ParticleField.tsx  # animated canvas background used in the hero
    sections/
      Hero.tsx
      About.tsx
      Skills.tsx
      Projects.tsx
      Contact.tsx
  data/
    profile.ts          # <-- all your content lives here
```

## Build for production

```bash
npm run build
npm start
```

## Deploy

This is a standard Next.js app — the easiest path is Vercel (https://vercel.com/new): push this to a GitHub repo and import it, or run `npx vercel` from this folder.

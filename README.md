# Radha Komalidevi · Portfolio

Personal site for Radha Komalidevi, AI Engineer (RAG, multi-agent systems, LLM evaluation).

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4 and Motion.
Every word on the site lives in one file, [`src/content/site.ts`](src/content/site.ts).

| 375 px | 768 px | 1440 px |
| --- | --- | --- |
| ![375 light](docs/screenshots/375-light.png) | ![768 light](docs/screenshots/768-light.png) | ![1440 light](docs/screenshots/1440-light.png) |
| ![375 dark](docs/screenshots/375-dark.png) | ![768 dark](docs/screenshots/768-dark.png) | ![1440 dark](docs/screenshots/1440-dark.png) |

A full-page capture is in [`docs/screenshots/1440-light-full-page.png`](docs/screenshots/1440-light-full-page.png).

---

## Design notes

### Direction: Helper Signal

A friendly helper that quietly coordinates a team of specialists, which is also what Radha's best work does.
The hero is a live map of KLAV, her hackathon system: a supervisor agent routing cases to five specialist agents.
Visitors can hover or tap each agent to read what it does.
Pip, an original orange lantern-shaped helper drone with a visor and a beacon, watches over the map and reappears in the contact panel.
Pip, the logo and all artwork were drawn for this site; no existing character or artwork is used.

The playful part stays in one character and one diagram.
Everything else is a calm, editorial layout, so the page still reads as an engineer's portfolio in the first ten seconds:
name, what she builds, four proof numbers, then the work.

### Palette

Colours are CSS custom properties in [`src/app/globals.css`](src/app/globals.css), mapped to Tailwind with `@theme inline`.
Both themes meet WCAG AA, and the contrast ratios are noted beside each token.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `bg` | `#f7faff` cloud white | `#0a1220` | Page |
| `surface` | `#ffffff` | `#0f1a2d` | Cards |
| `ink` | `#0e1a2b` | `#eaf1fb` | Headings, body |
| `ink-2` / `ink-3` | `#42526b` / `#5b6b84` | `#a9b8cd` / `#8d9cb3` | Secondary and meta text |
| `cobalt` | `#1e4fd8` | `#86aaff` | Links, focus, metrics |
| `orange` / `orange-ink` | `#f2611d` / `#b23f0a` | `#ff8a4c` / `#ff9a63` | Pip, accents, small labels |
| `mint` | `#0f9d74` | `#3ddba8` | Live signal dots |

The theme follows the visitor's system setting, and the toggle in the header remembers their choice.
A small script in `<head>` sets the theme before the first paint, so there is no flash.

### Typography

- **Bricolage Grotesque** for headings and body: warm and a little characterful, still very legible.
- **IBM Plex Mono** for data: metrics, dates, agent labels and small captions, so the numbers read as engineering output.
- Both are self-hosted through `next/font`, so there is no layout shift and no request to Google at runtime.
- Display size is fluid: `clamp(2.375rem, 1.7rem + 3vw, 4.375rem)`, with tracking no tighter than -0.04em.

### Motion

- **Hero entrance:** the greeting, headline, intro, buttons and proof numbers rise in with a short stagger; the agent map nodes pop in after them.
- **Signal pulses:** light travels along the lines from KLAV to each agent, and Pip floats and blinks.
- **Scroll reveals:** sections fade up 20px once, as they enter the screen. Content is visible without JavaScript.
- **Micro-interactions:** buttons lift on hover and press down to 97%; cards lift slightly; the nav underline slides in for the current section.
- **Rules:** only `transform` and `opacity` are animated, UI transitions stay under 300 ms, and easing is a custom ease-out `cubic-bezier(0.23, 1, 0.32, 1)`.
  Hover effects only apply on devices with a real pointer.
- **Reduced motion:** when the system asks for it, pulses, floating and movement stop, and reveals become simple fades.

### Quality

Tested with Playwright in Chromium at 375, 768 and 1440 px, in light and dark:
no console errors, no horizontal scrolling, no axe accessibility violations, and about 60 fps while scrolling.
Lighthouse scores 100 for performance, accessibility, best practices and SEO, on both mobile and desktop.

---

## Run it locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To check a production build:

```bash
npm run build
npm start
```

---

## Deploy on Vercel

1. Sign in at vercel.com with your GitHub account.
2. Choose **Add New → Project**, and import the `radha_portfolio` repository.
3. Keep the detected settings (framework Next.js, build command `next build`) and choose **Deploy**.
4. When it's live, open `src/content/site.ts` and set `site.url` to your real address, for example `https://radha-portfolio.vercel.app`.
   This is used for the sitemap, canonical link and social preview image. Commit and push, and Vercel redeploys on its own.
5. Optional: add a custom domain under **Project → Settings → Domains**, then update `site.url` again.

Every push to the `main` branch deploys automatically after that.

---

## Update the content

Everything you'd want to change is in **`src/content/site.ts`**. Edit it, commit, and push.

| To change | Edit |
| --- | --- |
| Name, role, email, links, open-to-work line | `site` |
| Headline, intro and the four proof numbers | `hero` |
| The agent map in the hero | `agentMap` |
| About text, education, recognition | `about` |
| Jobs and their workstreams | `experience` (newest first) |
| Case studies (problem, approach, impact) | `caseStudies` |
| GitHub project cards | `sideProjects` |
| Skill groups and certifications | `skills`, `certifications` |
| Page title and search description | `site.seo` |

To replace the downloadable resume, put the new PDF at `public/Radha_Komalidevi_Resume.pdf` with the same name.
Keep your phone number out of it, because the file is public.

The social preview image is generated from the same data in `src/app/opengraph-image.tsx`, so it updates by itself.

---

## Project structure

```
src/
  app/
    layout.tsx            fonts, metadata, theme script
    page.tsx              section order, structured data
    globals.css           design tokens, components, keyframes
    opengraph-image.tsx   1200×630 social preview
    icon.svg              favicon (Pip)
    robots.ts, sitemap.ts
  components/             Header, Hero, AgentMap, Pip, About, Work,
                          Experience, Skills, Contact, Footer, Reveal
  content/
    site.ts               all text and data
public/
  Radha_Komalidevi_Resume.pdf   resume without phone number
docs/screenshots/         screenshots at each breakpoint
```

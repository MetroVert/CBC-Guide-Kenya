# CBC Guide Kenya

Developed by MetroVert

A study guide for Kenya's Competency Based Curriculum (CBC), organised by grade, subject and topic.

**Live site:** https://cbc-guide-kenya.vercel.app

## What it is

CBC Guide Kenya gives learners, parents and teachers organised notes, practice questions and quizzes for the CBC. The first focus is **Grade 8 (Junior Secondary)**, starting with Mathematics.

Each finished topic is a small course on its own page:

- a lesson with worked examples and common mistakes
- a worksheet with an answer key
- a quiz with feedback on every question

## Status

Content is added one topic at a time, in the same order as the official curriculum design.

| Area | Status |
| --- | --- |
| Grade 8 Mathematics | 16 topics listed in KICD order. 4 are finished: Integers, Fractions, Decimals, Squares and Square Roots |
| Other Grade 8 subjects (12) | Overview pages only (description, learning outcomes, topic list, FAQs) |
| Other grades | Not started |

Update this table as topics are added.

## Tech stack

- React and TypeScript
- Vite
- Tailwind CSS
- wouter for routing
- pnpm workspace (monorepo)
- Deployed on Vercel

The website is the app in `artifacts/cbc-guide`. The other workspace packages (`artifacts/api-server`, `artifacts/mockup-sandbox` and `lib/*`) came with the original workspace and are not part of the deployed site.

## Run it locally

You need Node.js (the Vercel project uses Node 24) and pnpm. npm and yarn are blocked by a check in the root `package.json`.

```bash
# from the repository root
pnpm install

# then, from the app folder
cd artifacts/cbc-guide
pnpm run dev         # dev server, http://localhost:5173
pnpm run typecheck   # TypeScript check, no output files
pnpm run build       # production build into dist/public
```

Run `pnpm run typecheck` and `pnpm run build` before every push. They are the same checks Vercel runs.

## Project layout

Everything below is inside `artifacts/cbc-guide`.

```text
public/                       sitemap.xml, robots.txt, favicon
src/
  App.tsx                     routes, page titles, canonical tags
  pages/                      Grade8Page, SubjectDetailPage, TopicPage, not-found
  components/subject/         subject hub layout, lesson/worksheet/quiz component
  data/subjects/
    registry.ts               maps each subject slug to its content
    mathematicsKicd.tsx       Mathematics hub: the 16 KICD sub-strands
    topicPages.ts             list of finished topic pages (order = Previous/Next)
    mathTopic<Name>.ts        one file per finished topic
    mathematics.tsx           outline data for the other Grade 8 subjects
  types/subject.ts            shared TypeScript types
vercel.json                   rewrites every route to index.html
```

## Pages and routes

| Address | Page |
| --- | --- |
| `/` | Home |
| `/grades/grade-8` | Grade 8 subjects |
| `/grades/grade-8/<subject>` | Subject hub, for example `mathematics` |
| `/grades/grade-8/<subject>/<topic>` | Topic mini course, for example `mathematics/integers` |

Any other address shows the not-found page and is marked `noindex`.

## Add a new topic

1. Copy an existing file such as `src/data/subjects/mathTopicFractions.ts`, rename it, and replace the lesson, worksheet and quiz. Check every answer before committing.
2. Register it in `src/data/subjects/topicPages.ts`. The `topicTitle` must match the topic card title in `mathematicsKicd.tsx` exactly, and the order in the list sets the Previous/Next buttons.
3. Add the new address to `public/sitemap.xml`.
4. From `artifacts/cbc-guide`, run `pnpm run typecheck` and `pnpm run build`, then check the page with `pnpm run dev`.
5. Push a branch, open a pull request, and check the Vercel Preview before merging.

## Deployment

The site is deployed on Vercel from GitHub.

- Pushing a branch creates a Preview deployment.
- Merging into `main` creates a Production deployment.

Project settings that matter:

- Root Directory: `artifacts/cbc-guide`, with "Include files outside the root directory" enabled
- Framework preset: Vite
- Build command: `vite build`
- Output directory: `dist/public`
- Node.js version: 24.x

`vercel.json` rewrites every route to `index.html`, so direct links to topic pages work.

## Content and curriculum

Lessons are written for this site against the learning outcomes of the Kenya Institute of Curriculum Development (KICD) design:

[Mathematics Grade 8 Curriculum Design (revised April 2024)](https://kicd.ac.ke/wp-content/uploads/2024/06/Mathematics-Grade-8-Design-Formatted-April-2024.pdf)

The explanations, examples and questions are original and are not official KICD publications. Each topic page credits its source sub-strand.

## Notes

Some Replit-era files (`.replit`, `.replitignore`, `replit.md` and `.replit-artifact`) remain from the project's origin. They are not needed for local development or deployment.
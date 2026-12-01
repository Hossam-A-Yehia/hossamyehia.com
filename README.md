# Hossam Yehia — Portfolio

Personal portfolio of Hossam Yehia, frontend developer (React · Next.js).
Bilingual (English / Arabic with full RTL), statically generated.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS v4
- [next-intl](https://next-intl.dev) for `/en` and `/ar` routing
- [Motion](https://motion.dev) for scroll reveals
- Fonts: Geist (Latin), Cairo (Arabic)

## Run locally

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Project layout

```
messages/          en.json, ar.json — all page copy
src/app/[locale]/  layout and page
src/components/    one file per section (Hero, WorkShowcase, Experience, …)
src/data/site.ts   links, projects, apps, skills
public/            photo, CV PDF, project and app screenshots
```

To edit text, change `messages/en.json` and `messages/ar.json`.
To add a project or app, add it to `src/data/site.ts` and its copy to both message files.

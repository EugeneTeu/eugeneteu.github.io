# eugeneteu.github.io

Eugene's personal website and blog. Deployed to Vercel.

## Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19 + Tailwind CSS v4
- **Animations:** Framer Motion
- **Blog:** Markdown rendered via `next-mdx-remote`
- **Icons:** Lucide React
- **Theming:** `next-themes`
- **Package manager:** Bun

## Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   ├── writings/        # Blog listing + [slug] dynamic route
│   └── fitness/         # Strava/fitness page
├── components/          # Shared UI components
├── content/
│   ├── blog/            # Markdown blog posts
│   └── strava/          # Strava-related content
└── lib/                 # Utilities (MDX parsing, etc.)
```

## Blog posts

Markdown files in `src/content/blog/`, named `YYYY-MM-DD-slug.md`, starting with a `# Title` line. An optional `> ...` line right under the title is the description shown in the list. No frontmatter. The URL is `/writings/slug`. The build fails if a name or title is missing.

## How to work here

- Work on `master`. No branches or PRs.
- Pushing `master` deploys the live site. Run `bun run check` and `bun run shots`, look at the screenshots, then get Eugene's yes before pushing.
- Never publish or edit Eugene's writing unless asked. Unfinished posts live in `src/content/blog/drafts/` (git-ignored, visible in `bun run dev`).
- Home page text is in `src/content/home.ts`.

## Dev

```bash
bun run dev    # http://localhost:3000
bun run build
bun run lint
bun run check  # lint + build (includes type check)
bun run shots  # screenshots into .screenshots/ (after a build)
```

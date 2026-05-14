# AGENTS.md

Notes for coding agents (Claude Code, Cursor, etc.) working in this repo. Keep responses tight; prefer editing existing files over creating new ones.

## What this is

A small Next.js App Router + TypeScript app for capturing interviews (name → answers + notes → segments → detail view). Currently runs against an in-memory **mock store**, not Supabase.

## Stack

- Next.js 15, React 19, TypeScript 5
- Tailwind CSS v4 (no `tailwind.config.ts` — theme lives in `app/globals.css` under `@theme`)
- Bun for installs and dev (`bun install`, `bun run dev`, `bun add …`). Do **not** use npm / yarn / pnpm.
- `@supabase/ssr` + `@supabase/supabase-js` are installed but currently unused (mock mode). Keep them; the schema is in `supabase/migrations/0001_init.sql`.

## Commands

```bash
bun install
bun run dev         # http://localhost:3000 (no env needed in mock mode)
bun run typecheck   # tsc --noEmit
bun run build       # production build — run this before declaring work done
bun run lint        # next lint
```

## Where things live

```
app/
  layout.tsx                          # loads fonts, sets page container
  page.tsx                            # interviews list (force-dynamic)
  actions.ts                          # "use server" — submitInterview, submitSegments
  interviews/
    new/                              # server page + client form (tabs, cards)
    [id]/                             # detail page
    [id]/segments/                    # server page + client checkbox form
components/                           # tabs, question-card, segment-row, spinner
lib/
  accents.ts                          # per-item color palette + accentFor(index)
  mock/store.ts                       # in-memory data store (the active data layer)
  supabase/                           # types + clients (unused while in mock mode)
supabase/migrations/0001_init.sql     # schema for when Supabase is swapped back in
supabase/seed.sql                     # seed questions + segments
```

## Conventions

- **Data layer.** All reads go through helpers in `lib/mock/store.ts`. All client-side writes go through server actions in `app/actions.ts`. Don't touch the store directly from a client component.
- **Types.** `lib/supabase/types.ts` is the source of truth for row shapes — even though we're in mock mode, the mock store and actions use these types so the swap back to Supabase is a one-line change per file.
- **Server vs client components.** Pages that just read data are server components. Forms with state (`new-interview-form.tsx`, `segments-form.tsx`) are `"use client"` and call server actions.
- **Routes / behavior are frozen** unless explicitly asked to change them. Don't refactor logic during styling work and vice versa.
- **Light mode only.** No `dark:` classes. The single palette lives in `@theme` in `globals.css`.
- **Per-item accents.** Cards and rows rotate through `lib/accents.ts` via `accentFor(i)`. Use `solid` for dots/left-borders, `tint` for backgrounds, `border` for outlined states.
- **Theme tokens.** Reference colors via `bg-(--color-primary)`, `text-(--color-ink)`, etc. — these come from `@theme` in `globals.css`. Don't hardcode hexes in components except via the accent helper.
- **Comments.** Default to none. Only add a comment when the *why* is non-obvious.

## Gotchas

- **Mock data resets on full dev-server restart.** HMR is fine; `Ctrl+C` and back loses everything.
- **`/` is `force-dynamic`.** If you add a new screen that reads from the mock store, mark it dynamic too or it'll be prerendered with empty data in `bun run build`.
- **Tailwind v4 quirks.** No JS config file. Theme tokens go in `@theme` in `app/globals.css`. To reference a CSS variable in a utility, use parentheses: `bg-(--color-primary)`, not `bg-[--color-primary]`.
- **`@supabase/ssr` and `supabase-js` versions must stay in lockstep.** `ssr@0.5.x` is incompatible with `supabase-js@2.105.x` because of an internal import path — keep `ssr@^0.10.x`.
- **Server-action errors** thrown from `app/actions.ts` surface to the calling client as plain `Error` — catch them and render the message into the form's inline banner.
- **Lockfile is `bun.lock`** (text), not `bun.lockb` (binary). Bun 1.2+ default. Commit it.

## When the user asks to switch back to Supabase

The Supabase clients (`lib/supabase/client.ts`, `lib/supabase/server.ts`), schema, and seed are still in the repo. The README's "Switching to Supabase" section has the steps. Don't remove the mock store until the swap is done and verified — it's cheap to keep as a fallback.

## When making visual changes

- Read the "Design" section of `README.md` first for palette + typography rules.
- Don't reach for icon libraries unless something is genuinely missing — if so, use `lucide-react`.
- Keep transitions 150–250ms ease-out. No spring animations. Respect `prefers-reduced-motion`.

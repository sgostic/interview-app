# Interview App

A small Next.js (App Router) app for capturing interviews:

1. Create an interview with a name, per-question answers, and free-form "Other" notes.
2. Pick segments that apply to the interview.
3. Browse interviews and view the full record on a detail page.

This is the first iteration. It is intentionally minimal — no auth, no editing/deleting.

> **Mock mode (current).** The app currently uses an in-memory mock store in `lib/mock/store.ts`. **No Supabase is required to run it.** Data resets when the dev server restarts. The Supabase schema, seed SQL, and client files are kept in the repo so the data layer can be swapped back when you're ready — see [Switching to Supabase](#switching-to-supabase) below.

## Tech stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- Bun for installs and dev (`bun install`, `bun run dev`)
- Supabase clients & schema (currently unused — see Mock mode above)

## Setup

```bash
bun install
bun run dev
```

Open <http://localhost:3000>. No `.env.local` or database setup needed in mock mode.

## Usage

- **/** — list of interviews; `New Interview` button at the top right.
- **/interviews/new** — name field + two tabs ("Questions" and "Other"). Submit creates the interview and stores any non-empty answers, then redirects to the segments screen.
- **/interviews/[id]/segments** — checkboxes for each segment; submitting links them and redirects to the detail page.
- **/interviews/[id]** — read-only view of the interview, its answers, other notes, and selected segments.

## Project layout

```
app/
  layout.tsx
  page.tsx                                # interviews list (server component)
  actions.ts                              # server actions: submitInterview, submitSegments
  interviews/
    new/
      page.tsx                            # server: loads questions from mock store
      new-interview-form.tsx              # client: tabs, expandable cards, submit
    [id]/
      page.tsx                            # interview detail
      segments/
        page.tsx                          # server: loads interview + segments
        segments-form.tsx                 # client: checkboxes, submit
components/
  question-card.tsx                       # expandable card with a textarea
  segment-row.tsx                         # checkbox row
  tabs.tsx                                # generic tab strip
lib/
  mock/
    store.ts                              # in-memory data store (active data layer)
  supabase/
    client.ts                             # browser client (unused in mock mode)
    server.ts                             # server client (unused in mock mode)
    types.ts                              # row types — still used by the mock store
supabase/
  migrations/
    0001_init.sql                         # schema (for when Supabase is wired back in)
  seed.sql                                # questions + segments
```

## How the mock store works

`lib/mock/store.ts` keeps everything in a single object cached on `globalThis` (so it survives Next.js hot reloads but not a full server restart). It's seeded with 6 lorem-ipsum questions and 7 segments. All reads and writes go through small typed helpers (`listInterviews`, `getInterview`, `createInterview`, etc.).

Client-side forms don't touch the store directly — they call **server actions** in `app/actions.ts` (`submitInterview`, `submitSegments`), which mutate the store on the server. The home page is marked `dynamic = "force-dynamic"` so it always reflects the latest state instead of being prerendered.

Caveats:

- **Data resets on server restart.** If you kill `bun run dev`, you lose your interviews.
- **Single-process only.** Not safe for multi-instance deploys — but mock mode isn't meant for that.
- **No concurrency control.** Fine for a single dev poking around; not for shared use.

## Switching to Supabase

The Supabase schema, seed, and clients are still in the repo. To switch back:

1. Create a Supabase project; copy URL + anon key.
2. `cp .env.local.example .env.local` and fill in the two values.
3. Run `supabase/migrations/0001_init.sql` and `supabase/seed.sql` in the Supabase SQL editor.
4. Replace imports of `@/lib/mock/store` with the equivalent Supabase queries (the table/column names already match the migration).
5. Remove `app/actions.ts` (or rewrite the actions to call Supabase) and have the client forms talk to Supabase directly via `createClient()` from `@/lib/supabase/client`.

The previous Git history has a version of the app that wires up Supabase directly if you want a reference.

## Design

The visual layer is light, warm, and intentionally colorful. Keep these choices consistent when adding new screens.

**Palette** — defined as theme tokens in `app/globals.css` under `@theme`:

| Token | Value | Used for |
| --- | --- | --- |
| `--color-bg` | `#FBF8F3` | Page background (soft cream) |
| `--color-surface` | `#FFFFFF` | Cards, inputs |
| `--color-primary` | `#FF5C8A` | Primary buttons, active tab, focal accents |
| `--color-primary-hover` | `#FF4078` | Hover state for primary |
| `--color-secondary` | `#FFD56B` | Sunny yellow accent (per-card / per-chip) |
| `--color-success` | `#7BE0AD` | "Answered" indicator, checkbox fill |
| `--color-info` | `#6EC1FF` | Per-card / per-chip accent |
| `--color-ink` | `#1F2340` | Primary text |
| `--color-muted` | `#6B7088` | Secondary text |
| `--color-border-soft` | `#ECE7DD` | Subtle borders / dividers |
| `--color-tint-cream` | `#FFF8EC` | Soft fill behind answer text on the detail page |

**Per-item accents** — interview cards, question cards, segment rows, and segment chips rotate through the palette via `lib/accents.ts` (`accentFor(index)`). Each accent has a `solid`, `tint`, and `border` variant. Use `solid` for dots/left-borders, `tint` for backgrounds, `border` for outlined states.

**Typography**

- Headings: **Plus Jakarta Sans** (weights 500/600/700), loaded via `next/font/google` as `--font-jakarta` → exposed to Tailwind as `--font-display`.
- Body: **Inter** (400/500/600), `--font-inter` → `--font-sans`.
- Tabular numerals are on by default for tidy dates/counts.
- Tight tracking (`-0.02em`) on `h1`/`h2`/`h3` from the base layer.

**Component conventions**

- Cards: `rounded-2xl`, `border-border-soft`, `bg-surface`, `shadow-[var(--shadow-card)]`, hover → `shadow-[var(--shadow-card-hover)]` and `-translate-y-px`.
- Inputs/textareas: `rounded-xl`, soft border, focus brings the border to primary at 40% opacity.
- Tabs: pill group, active pill is `bg-primary` with white text.
- Primary buttons: `bg-primary`, white text, `rounded-xl`, `active:scale-[0.98]`, spinner replaces the label while submitting.
- Segment rows: white card; checked state tints the background to the row's accent, sets the border to the same accent, and the checkbox fills with mint.

**Motion** — keep transitions 150–250ms, ease-out, only for hover/expand/check states. The `prefers-reduced-motion` media query in `globals.css` neutralizes non-essential animation globally.

**Light only** — no dark-mode classes anywhere; the `@theme` block defines a single palette and the body sets the base background and text colors.

**Tailwind config note** — this project is on Tailwind v4, which does not use a `tailwind.config.ts`. All theme customization lives in `app/globals.css` under `@theme`. If you ever migrate to v3, port those tokens into `theme.extend.colors` and `theme.extend.fontFamily` in a new `tailwind.config.ts`.

## Decisions / notes

- **Plain Tailwind, no shadcn/ui.** The handful of primitives needed (button, tab strip, checkbox row, expandable card) were small enough to write directly.
- **Expand/collapse animation.** Uses a CSS-grid `grid-rows` trick (`0fr` ↔ `1fr`) so the textarea expands smoothly without measuring height in JS. Multiple cards can be open at once.
- **Empty answers are dropped.** Only non-empty (after trim) answers are stored — empty cards don't create rows.
- **Detail page shows all questions.** Questions with no answer are rendered greyed out and dashed rather than omitted.
- **Lockfile.** Bun 1.2+ writes a text-format `bun.lock` rather than the legacy binary `bun.lockb`.

## TODOs (next iterations)

- **Wire Supabase back in** (see above) and harden RLS once auth lands.
- **Auth.** Email magic-link via Supabase auth.
- **Edit & delete interviews.** Especially: edit answers and re-select segments.
- **Reorder questions / segments.** Currently fixed by the seed.
- **Persistence in mock mode.** Could write the store to a JSON file under `.next/cache` to survive restarts if useful.
- **Toasts.** Errors currently render as an inline banner.
- **Generated DB types.** Replace the hand-written `lib/supabase/types.ts` with `supabase gen types typescript` once back on Supabase.

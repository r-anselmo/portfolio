# Case Template Redesign — Design & Foundation (Sub-project 1 of 2)

## Context

The portfolio is undergoing a total UI refactor to match a design system exported from
Claude Design ("Rodrigo Anselmo — Design System", palette "Marinho & Sangue" / Navy & Blood).
The handoff bundle lives at `Claude Design/rodrigo-growth-designer/` in the repo root and
contains, among other files, `Case Template.dc.html` — an HTML/CSS/JS prototype of the
case-study detail page — plus the design system's tokens, component specs, and a filled
reference example (`Case Licitacoes.dc.html`).

The goal, stated by the user, is to apply the new layout **exactly** as designed. This is
not a light reskin: colors, type, spacing, motion, and page structure all change.

Because the home page (`Rodrigo Anselmo v2.dc.html` in the same bundle) is an equally large,
independent rewrite of an already-elaborate page, this work is split into two sub-projects:

1. **This spec** — design foundation (tokens, primitives, motion behaviors) + the case-study
   detail page (`src/routes/$lang/cases/$slug.tsx`), which is a single shared route serving
   all 5 existing cases.
2. **Follow-up spec** — Home v2, built on top of the foundation this spec produces.

## Non-goals for this round

- The home page (`/$lang/`) is untouched.
- No content is invented: the two template blocks that don't yet have data
  (`O Processo` phases, `O Resultado` metrics) are added to the type as optional and left
  empty for all 5 existing cases. They simply don't render until real data is authored.
- The `platform` meta-bar field is treated the same way (optional, omitted if absent) rather
  than backfilled with a guess.
- No retirement of the legacy `--navy`/`--bronze`/`--ivory` tokens or the components that use
  them (`MonolithNav`, `LivingBackground`, `Monolith`) — they still serve the live home page
  until sub-project 2 replaces it.

## Architecture

### 1. Design tokens — namespaced, additive

Add a new token block to `src/styles.css`, registered in `@theme inline` so Tailwind
generates real utility classes, under an `rga-` prefix (Rodrigo Growth Anselmo) so it cannot
collide with the existing `navy`/`bronze`/`ivory` tokens:

```
--color-rga-navy: #0F1A2E;
--color-rga-navy-mid: #1E3050;
--color-rga-blood: #B8220E;
--color-rga-blood-hover: #9A1B0B;
--color-rga-cream: #EDE8DC;
--color-rga-cream-light: #F8F5EF;
--color-rga-border: #D4CFC6;
--color-rga-text-muted: #6B7A8D;
--font-rga-display: 'Cormorant Garamond', Georgia, serif;   /* same family already loaded */
--font-rga-body: 'DM Sans', system-ui, sans-serif;          /* new — needs Google Fonts link */
```

This yields Tailwind classes like `bg-rga-navy`, `text-rga-cream`, `border-rga-border`,
`font-rga-display`. Spacing/motion tokens from the design system are used as literal Tailwind
values (`clamp(...)` sizes, 8px-multiple spacing) rather than new custom properties — the
existing Tailwind scale already covers them well enough via arbitrary values, and adding a
second parallel spacing scale isn't worth the indirection for one page.

`DM Sans` is added to the existing Google Fonts `<link>` in `index.html` alongside Cormorant
Garamond (which is already loaded).

### 2. Shared primitives — `src/components/rga/`

Presentational components matching the design system's `core/` set, built as plain
Tailwind-styled React (no Radix — these are visual, not interactive-primitive):

- `Button` — `primary` (solid blood, hover `#9A1B0B`) / `secondary` (outline) / `ghost`
  (underline) variants.
- `Tag`, `Card` (`default` / `dark` / `featured`), `AccentLine`, `Eyebrow` — used by the case
  page now; all reusable by Home v2.

### 3. Motion behaviors — `RgaChrome`

A component encapsulating the approved set of interactive/motion behaviors, each as its own
hook so they stay independently testable:

- `useScrollReveal` — IntersectionObserver-driven translateY reveal for text blocks (mirrors
  `data-reveal` in the prototype).
- `useImageReveal` — clip-path reveal for images (mirrors `data-img`).
- `useScrollProgress` — the fixed bottom-left scroll-percentage readout.
- `usePageWipe` — full-navy wipe on mount (intro) and intercepted internal link clicks
  (exit), replaying the prototype's `initWipe`/`initNav`.
- `useCustomCursor` — the red dot cursor that grows over links, active only on
  hover-capable pointers.

All five hard-disable under `prefers-reduced-motion: reduce`, matching the prototype's own
`this.reduce` guards (the wheel-lerp smooth scroll is **not** included — dropped per earlier
discussion as an accessibility anti-pattern; native `scroll-behavior: smooth`, already global,
covers the rest).

`RgaChrome` is mounted **inside** the case page component, not at the app root — so it has no
effect on any not-yet-converted route. Home v2 will mount it the same way; root-level
promotion is a decision for whenever the last legacy page is retired.

### 4. Data model

`src/data/cases/types.ts` gains, all optional:

```ts
platform?: string;                         // meta-bar 4th column; column omitted if absent
process?: {
  phase: LocalizedText;
  body: LocalizedText;
}[];                                        // "O Processo" numbered rows; section omitted if absent/empty
resultMetrics?: {
  value: string;                            // e.g. "40%", "12k", "4.8" — literal display string
  color?: "blood" | "navy";                 // first metric defaults to blood per the prototype
  label: LocalizedText;
}[];                                        // "O Resultado" big-number grid; grid omitted if absent/empty
```

`LocalizedCaseData` mirrors the same three fields. `localizeCase()` passes them through
unchanged (already generic over sections).

### 5. Page rewrite — `$slug.tsx`

Section-for-section port of `Case Template.dc.html`, mapped onto existing data:

| Template section | Data source |
|---|---|
| Top bar (back link, "Caso NN", lang control) | `c.n`, existing `LanguageSwitcher` (restyled — see below) |
| Cover (eyebrow + title + one-liner) | `c.n` + roles/type, `c.title`, `c.summary` |
| Cover image | `c.cover` |
| Meta bar (Client / Role / Year / Platform) | `c.client`, `c.roles`, `c.year`, `c.platform` (column omitted if absent) |
| Narrative sections | `c.sections[]` — **rendered generically**, see below |
| O Processo | `c.process` (omitted if absent) |
| Result numbers | `c.resultMetrics` (omitted if absent) |
| CTA "Falar com Rodrigo" | static copy, new i18n keys |
| Next case strip | existing prev/next logic from current `CaseFooter` |
| Footer | static, new i18n keys |

**Important correction from the initial pass**: only the Licitacoes case data actually uses the
template's Missão/Insight/Desafios/Solução/Resultado beat names. GeorgiaPro, EaD Tech, and Aion
Solution each use a different, free-form set of section titles and counts (e.g. "O Desafio" →
3 custom-named sections → "O Resultado"/"O Impacto"), and none of the 5 cases currently
populate `section.image`. A fixed 5-slot positional mapping would only work for Licitacoes and
silently mis-render the other four.

So narrative sections are rendered **generically**: loop over `c.sections` (whatever its
length/titles are) and apply the one repeating micro-pattern the template actually reuses for
every named beat — 2px blood left border, Cormorant Garamond H2 title, optional uppercase
caps subtitle line, DM Sans body paragraph, optional full-bleed image below if
`section.image` is set. This reproduces the template's visual treatment exactly for however
many sections a given case has, without requiring the other four cases' content to be
rewritten to fit Licitacoes's specific 5-beat structure. The "image duo" (two side-by-side images)
and multi-image choreography in the raw prototype's Licitacoes-shaped content is a one-off flourish
this generic loop doesn't attempt to reproduce (no case currently has more than zero images
per section) — a `section.images?: string[]` extension is easy to add later if/when real
imagery is authored per case.

The route's `loader`/`head` (SEO meta, hreflang alternates, canonical URLs) are untouched —
only the rendered component changes.

**Language control**: the prototype's own EN/PT text-toggle button is dropped. The existing
3-locale (`pt`/`en`/`es`) `LanguageSwitcher` is reused, extended with optional
`activeClassName` / `inactiveClassName` / `separatorClassName` props (defaulting to today's
`bronze`/`ivory` classes, so the home page's usage is unaffected) so the case page can pass
`rga-blood` / `rga-cream` variants to match the mix-blend-mode top bar.

New static strings go into `case.*` in all three dictionaries (`pt.ts`, `en.ts`, `es.ts`):
CTA eyebrow/headline/lead/button labels, "Next case" label, "O Processo" fallback section
label if needed, footer line. Existing `case.*` keys (client/role/year/etc.) are reused as-is.

## Testing

No test suite currently covers routes/components in this repo (no `*.test.*` files found).
Verification is manual: run the dev server, visit each of the 5 case pages in all 3 locales,
confirm layout/motion match the prototype, confirm `prefers-reduced-motion` disables the
wipe/cursor/reveals, confirm keyboard/screen-reader navigation still reaches all content
(no wheel-hijacking to fight), and confirm the site still builds (`npm run build`) and
lints clean.

## Follow-up (not this spec)

Sub-project 2 — Home v2 (`Rodrigo Anselmo v2.dc.html`) — reuses `rga/` primitives and
`RgaChrome`, replaces `Hero`/`Story`/`Method`/`Projects`/`Manifesto`/`Final`/`Footer` in
`src/routes/$lang/index.tsx`, and is the point at which the legacy `navy`/`bronze`/`ivory`
tokens and `Monolith`/`MonolithNav`/`LivingBackground` components get retired.

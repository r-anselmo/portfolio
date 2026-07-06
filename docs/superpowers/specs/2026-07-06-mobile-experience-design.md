# Mobile experience improvements — design

## Context

Following the "Marinho & Sangue" home/case redesign, the site still renders a
leftover floating bottom-center mobile nav (`MobileNav.tsx`) that targets
section IDs (`vision`, `projects`, `contact`) which no longer exist on the
redesigned home page (`process`, `cases`, `servicos`, `sobre`, `contato`).
This spec removes that dead component and fixes a set of concrete mobile
(≤640px) UX issues found while auditing the home sections and the case detail
page, plus adds a "previous case" link to the case detail page footer nav.

## 1. Remove the floating mobile nav

- Remove the `<MobileNav />` render and its import from
  `src/routes/$lang/route.tsx`.
- Delete `src/components/MobileNav.tsx` entirely — nothing else imports it.
- After this change, mobile language switching exists only via the
  top-right corner menu: the hamburger → full-screen overlay
  (`HomeNav.tsx` / `MobileMenu.tsx`) on the home page, and the
  always-visible header `LanguageSwitcher` on the case detail page
  (`TopBar` in `cases/$slug.tsx`).
- `MonolithNav.tsx` / `Monolith.tsx` / `LivingBackground.tsx` are separate,
  already-orphaned pre-redesign components not referenced anywhere; out of
  scope for this change (not touched).

## 2. Case detail `TopBar` overflow on mobile

`TopBar` (`cases/$slug.tsx` `TopBar` function) currently shows the back
link, a "Case 01/06" counter, and the full `LanguageSwitcher` all at once,
with no responsive hiding. At a 375px viewport the combined content needs
~460px+, so it wraps — and since the header is `fixed`, wrapped/taller
content can overlap the `Cover` title below it.

Fix: hide the case counter (`Caso {n}/{total}`) below the `sm:` breakpoint
(`hidden sm:inline`), matching the pattern `HomeNav` already uses for its
nav links. Mobile keeps: back arrow + `LanguageSwitcher` only.

## 3. `Diferencial` forced min-width on narrow phones

`Diferencial.tsx` sets `style={{ minWidth: 320 }}` on the text column,
inside a section with `overflow-hidden` and 16px side padding. On a 320px-
wide viewport (e.g. iPhone SE 1st gen), available width is 320−32=288px,
so the forced 320px min-width overflows and gets clipped.

Fix: change to a Tailwind responsive class (`sm:min-w-[320px]`) so the
min-width only applies at ≥640px, where there's room; mobile falls back to
`max-w-full` (already present).

## 4. Tap targets

- `LanguageSwitcher` (`src/components/LanguageSwitcher.tsx`): each locale
  link is ~14×12px effective hit area (9px font, `gap-2`). Add invisible
  padding to each `Link` (e.g. `p-1 -m-1`) to enlarge the tap target
  without changing the visual size/spacing. This is the only mobile
  language control post-removal (§1), so it should be comfortably tappable.
- `HomeNav` hamburger toggle (`HomeNav.tsx`, the `menuOpen`/`menuClose`
  button): currently bare text with no padding. Add invisible padding
  (e.g. `py-3 -my-3 px-2 -mx-2`) to grow the hit area toward ~40×40px
  without shifting visible layout.

## 5. `Cases.tsx` list rows — no tap affordance on touch

The trailing "→" affordance and row-dimming only react to
`onMouseEnter`/`onMouseLeave`, which never fire on touch — mobile users get
no visual cue that a row is a link. Fix: make the arrow permanently visible
on devices that don't support hover, using an arbitrary Tailwind variant:
`opacity-0 [@media(hover:none)]:opacity-100` (falls back to the existing
hover-driven opacity when `hover` is supported). No JS/state changes
needed; the existing hover-driven color/opacity behavior for
mouse/trackpad users is unchanged.

## 6. `Servicos.tsx` accordion indentation on mobile

`AccordionContent` uses `paddingLeft: clamp(80px, ..., 112px)` unconditionally,
eating ~25% of a 375px-wide screen. Fix: lower the clamp floor so mobile
gets a smaller left indent, e.g. `clamp(24px,8vw,112px)`.

## 7. Previous-case link on the case detail page

Today `CasePage` renders a single `NextCaseStrip` (cyclic — wraps from the
last case back to the first). Add a "previous case" link, shown only when
one exists in sequence (i.e. not on the first case in the list — no
backward wraparound), applied at all viewport widths.

**Behavior:**
- `idx === 0` (first case): render exactly as today — a single full-width
  "Next case" strip. No visual change for this case.
- `idx > 0`: the strip becomes a single navy block split into two columns
  via CSS grid (`grid-cols-1 sm:grid-cols-2`), divided by
  `divide-y sm:divide-y-0 sm:divide-x divide-rga-cream/[14%]`:
  - Left column: "Case anterior" / "Previous case" / "Caso anterior" label,
    `←` arrow before the title, arrow animates further left on hover
    (mirrors the existing `group-hover:translate-x-3`, mirrored to
    `group-hover:-translate-x-3`).
  - Right column: existing "Next case" content/behavior unchanged (label,
    title, role, `→` arrow after the title).
  - On mobile, columns stack: previous on top, next below, with a
    horizontal divider between them (from `divide-y`).
- `prev = localizedCases[idx - 1]` (no modulo — first case never has a
  `prev`).

**i18n:** add `case.prevCaseLabel` to `src/i18n/types.ts` and all three
dictionaries:
- `pt.ts`: `"Case anterior"`
- `en.ts`: `"Previous case"`
- `es.ts`: `"Caso anterior"`

**Implementation note:** rework `NextCaseStrip` into a component that
accepts an optional `prev` prop (undefined for the first case) and renders
either the original single-link markup (no `prev`) or the two-column grid
(`prev` present). Navigation logic (wipe transition, `router.navigate`)
for the previous link mirrors the existing next-link handler, just
targeting `prev.slug`.

## Out of scope

- No changes to `Process.tsx` / `useHorizontalScroll.ts` (already correctly
  disables the horizontal-scroll gimmick on coarse-pointer/narrow
  viewports).
- No changes to `HomeNav.tsx`'s existing `hidden sm:flex` handling of its
  own `LanguageSwitcher` (already correct — no duplication with
  `MobileMenu`).
- No deletion of already-orphaned `MonolithNav.tsx` / `Monolith.tsx` /
  `LivingBackground.tsx` (unrelated dead code, not touched here).
- No animation/performance audit of parallax/cursor effects (not selected
  as in-scope for this round).

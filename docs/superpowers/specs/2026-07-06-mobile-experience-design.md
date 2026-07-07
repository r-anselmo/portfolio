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

## 8. Back-to-top button (added after initial approval)

All pages under `/$lang` (home and case detail) are long single-scroll
pages with no way to jump back to the top other than manual scrolling.
Add a floating "back to top" button, visible at all viewport widths
(mobile and desktop), not just mobile.

**Behavior:**
- Hidden by default (page at/near the top).
- Appears once the user has scrolled down roughly 1.5–2 viewport heights
  (`window.scrollY > window.innerHeight * 1.5`), so it shows up after
  genuinely leaving the hero/cover area rather than reacting to a single
  small scroll — this is more reliable across devices than counting
  discrete scroll/wheel events, since one "scroll" can be 20px or 2000px
  depending on input device.
- Clicking it smooth-scrolls to the top of the page
  (`window.scrollTo({ top: 0, behavior: "smooth" })`).
- Fades/slides in and out (matching the site's existing transition
  conventions — opacity + small translate, ~300-400ms ease) rather than
  popping in abruptly.

**Placement:** fixed, bottom-right corner, small circular button, offset
from the edge and respecting `env(safe-area-inset-bottom)` /
`env(safe-area-inset-right)` for notched phones. Styled with the site's
navy/blood tokens (`bg-rga-navy` circle, `text-rga-cream` arrow, hover/
active state toward `text-rga-blood`), consistent with the rest of the
redesign — not the old bronze/ivory palette used by the now-removed
`MobileNav`.

**Scope:** rendered globally for every page under `/$lang` (home +
case detail), the same place `MobileNav` used to be rendered
(`src/routes/$lang/route.tsx`), as a new standalone component
`src/components/BackToTop.tsx`. Not mobile-only — visible and functional
at both mobile and desktop widths.

## 9. Fixes found during live testing (added after implementation)

### 9.1 Case nav strip: always side-by-side, not stacked on mobile

Section 7's approved design stacked "previous"/"next" vertically below the
`sm:` breakpoint (640px). After seeing it live on a phone, the user wants
them on the same line at all widths, including narrow phones (~375px).
`CaseNavStrip`'s grid becomes unconditionally 2-column
(`grid-cols-2 divide-x`, no `sm:` prefix), and `CaseNavLink`'s padding/
arrow sizing shrink their mobile floors so both columns' title + arrow fit
side-by-side at typical phone widths. Titles may wrap to 2 lines within
their own column if long — no truncation/ellipsis added, out of scope.

### 9.2 Header legibility over light sections

`HomeNav` and the case detail page's `TopBar` both use
`style={{ mixBlendMode: "difference" }}` on the fixed header so the same
`text-rga-cream` text stays visible over both dark and light section
backgrounds without JS scroll-tracking. In practice, over the light
`bg-rga-cream-light` sections directly under both headers (`Hero` on home,
`Cover` on case pages), the difference blend of two similar light colors
produces low-contrast, hard-to-read text — confirmed via screenshot on the
case detail page; the same underlying code/background combination exists
on the home page too.

Fix: drop the blend-mode trick (unpredictable, was the source of the bug)
in favor of a static scrim: a `pointer-events-none`, `aria-hidden` div
placed behind the header's content within the same fixed header element,
`text-rga-cream` kept as a plain (non-blended) color.

**Revised after verification:** an initial version used a ~160px
fade-gradient (`bg-gradient-to-b from-black/55 via-black/20 to-transparent`).
A real headless-browser screenshot (via `playwright-core` against the
locally cached Chromium binary) showed this wasn't enough — scrolled past
the very top of the page, header text became nearly illegible over
ordinary light body-text sections, since the fade only darkened the top
~160px meaningfully and did nothing for content further down. Replaced
with a solid `bg-rga-navy/80 backdrop-blur-md` bar sized to the header's
own rendered height (`inset-0` instead of a fixed `h-[160px]`), which
blurs and darkens whatever is scrolled behind it consistently at any
scroll position. Re-verified via screenshot at scroll positions 0 and
1400 on both `HomeNav` and the case detail `TopBar` — legible in both
cases, including over the dark `Manifesto` section.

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

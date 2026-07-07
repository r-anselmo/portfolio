# Mobile Experience Improvements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove the orphaned floating mobile nav, fix a set of concrete mobile
(≤640px) layout/tap-target bugs on the home and case detail pages, add a
"previous case" link to the case detail footer navigation, and add a
back-to-top button visible on all pages at all viewport widths.

**Architecture:** This is a Vite + React 19 + TanStack Router site styled with
Tailwind v4 (utility classes + inline `clamp()`/`style` for fluid sizing), no
component test framework. Every task is a small, self-contained edit to an
existing `.tsx`/`.ts` file. There is no unit test suite — verification is
`npx tsc --noEmit` (type safety), `npm run lint` (ESLint/Prettier), and manual
checks in a running `npm run dev` browser session at mobile viewport widths
(320px and 375px, using the browser's device toolbar / responsive mode).

**Tech Stack:** React 19, TanStack Router, Tailwind CSS v4, TypeScript
(strict), Vite, ESLint.

**Spec:** `docs/superpowers/specs/2026-07-06-mobile-experience-design.md`

---

## Before you start

Run these two commands once to get a clean baseline — every task below re-runs
them, so confirm they're clean now:

```bash
cd /Users/rodrigoanselmodasilva/Documents/portfolio
npx tsc --noEmit
npm run lint
```

Both should exit with no errors. Start the dev server in a background
terminal and leave it running for the manual-check steps in each task:

```bash
npm run dev
```

It will print a local URL (typically `http://localhost:5173/portfolio/`).
Open it in a browser and use the device toolbar (Chrome DevTools:
Cmd+Shift+M) set to a 375px-wide viewport (e.g. "iPhone SE" or a custom
375×667 size) unless a step says otherwise.

---

### Task 1: Remove the orphaned floating mobile nav

**Files:**
- Modify: `src/routes/$lang/route.tsx`
- Delete: `src/components/MobileNav.tsx`

- [ ] **Step 1: Remove the import and usage in `route.tsx`**

In `src/routes/$lang/route.tsx`, delete the import line:

```tsx
import { MobileNav } from "@/components/MobileNav";
```

And delete the `<MobileNav />` render inside `LangLayout`. The function
should end up as:

```tsx
function LangLayout() {
  const { locale } = Route.useRouteContext();
  const dictionary = dictionaries[locale as Locale];

  useEffect(() => {
    const langAttr =
      locale === "pt" ? "pt-BR" : locale === "es" ? "es" : "en";
    document.documentElement.lang = langAttr;
  }, [locale]);

  return (
    <I18nProvider locale={locale as Locale} dictionary={dictionary}>
      <Outlet />
    </I18nProvider>
  );
}
```

- [ ] **Step 2: Delete the dead component file**

```bash
rm /Users/rodrigoanselmodasilva/Documents/portfolio/src/components/MobileNav.tsx
```

- [ ] **Step 3: Verify nothing else references it**

```bash
grep -rn "MobileNav" /Users/rodrigoanselmodasilva/Documents/portfolio/src
```

Expected: no output (no matches).

- [ ] **Step 4: Type-check and lint**

```bash
npx tsc --noEmit && npm run lint
```

Expected: both exit cleanly with no errors.

- [ ] **Step 5: Manual check in browser**

At a 375px mobile viewport, open the home page and a case detail page.
Confirm the floating pill nav (bottom-center, 3 icons) is gone from both,
and there is no console error about a missing `MobileNav` import.

- [ ] **Step 6: Commit**

```bash
git add src/routes/\$lang/route.tsx
git rm src/components/MobileNav.tsx
git commit -m "fix: remove orphaned floating mobile nav

Its target section IDs (vision/projects/contact) no longer exist on the
redesigned home page. Mobile language switching now lives only in the
top-right corner menu."
```

---

### Task 2: Hide the case counter in the case detail `TopBar` on mobile

**Files:**
- Modify: `src/routes/$lang/cases/$slug.tsx` (the `TopBar` function, currently
  around lines 123-180)

- [ ] **Step 1: Add `hidden sm:inline` to the case counter span**

Find this block inside the `TopBar` function:

```tsx
        <div className="flex items-center gap-6">
          <span className="tabular-nums text-[11px] uppercase tracking-[0.16em] text-rga-cream opacity-60">
            {t.case.caseLabel} {String(index + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
          <LanguageSwitcher
```

Change the span's `className` to add `hidden sm:inline`:

```tsx
        <div className="flex items-center gap-6">
          <span className="hidden tabular-nums text-[11px] uppercase tracking-[0.16em] text-rga-cream opacity-60 sm:inline">
            {t.case.caseLabel} {String(index + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
          <LanguageSwitcher
```

- [ ] **Step 2: Type-check and lint**

```bash
npx tsc --noEmit && npm run lint
```

Expected: no errors.

- [ ] **Step 3: Manual check in browser**

At 375px width, open any case detail page (e.g. navigate to a case from the
home page). Confirm the header shows only "← Voltar ao portfólio" and the
language switcher (PT · EN · ES) on one line, with the "Caso 0X/0Y" counter
not visible. Resize the viewport above 640px and confirm the counter
reappears between the back link and the language switcher.

- [ ] **Step 4: Commit**

```bash
git add src/routes/\$lang/cases/\$slug.tsx
git commit -m "fix: hide case counter in mobile TopBar to prevent overflow

The back link + counter + language switcher together needed ~460px but
only ~343px was available at 375px viewport widths, wrapping and
overlapping the fixed header into the title below it."
```

---

### Task 3: Fix `Diferencial` forced min-width clipping on narrow phones

**Files:**
- Modify: `src/routes/$lang/-components/Diferencial.tsx:44`

- [ ] **Step 1: Move the min-width to a `sm:` Tailwind class**

Find:

```tsx
        <div className="max-w-full md:max-w-[52%]" style={{ minWidth: 320 }}>
```

Replace with:

```tsx
        <div className="max-w-full sm:min-w-[320px] md:max-w-[52%]">
```

- [ ] **Step 2: Type-check and lint**

```bash
npx tsc --noEmit && npm run lint
```

Expected: no errors.

- [ ] **Step 3: Manual check in browser**

Set the viewport to 320px wide (Chrome DevTools device toolbar, custom
dimensions). Scroll to the "Diferencial" section on the home page. Confirm
the heading/body text is not clipped on the right edge and there's no
horizontal scrollbar on the page.

- [ ] **Step 4: Commit**

```bash
git add src/routes/\$lang/-components/Diferencial.tsx
git commit -m "fix: stop Diferencial min-width from clipping on 320px screens

minWidth:320 forced more width than was available (320 - 32px padding =
288px) inside an overflow-hidden section, clipping content on the
narrowest phones. Now only applies at sm: (>=640px) where there's room."
```

---

### Task 4: Enlarge `LanguageSwitcher` tap targets

**Files:**
- Modify: `src/components/LanguageSwitcher.tsx`

- [ ] **Step 1: Add invisible padding to each locale link**

Find:

```tsx
          <Link
            to="."
            params={(p) => ({ ...p, lang })}
            className={lang === locale ? activeClassName : inactiveClassName}
            aria-current={lang === locale ? "true" : undefined}
          >
```

Replace the `className` line with:

```tsx
          <Link
            to="."
            params={(p) => ({ ...p, lang })}
            className={`p-1 -m-1 ${lang === locale ? activeClassName : inactiveClassName}`}
            aria-current={lang === locale ? "true" : undefined}
          >
```

- [ ] **Step 2: Type-check and lint**

```bash
npx tsc --noEmit && npm run lint
```

Expected: no errors.

- [ ] **Step 3: Manual check in browser**

At 375px width, open the home page, tap the hamburger menu (top right) to
open the full-screen overlay, and confirm the PT/EN/ES links at the bottom
are comfortably tappable and visually unchanged (same size/spacing as
before — the padding is offset by a matching negative margin). Repeat on a
case detail page header.

- [ ] **Step 4: Commit**

```bash
git add src/components/LanguageSwitcher.tsx
git commit -m "fix: enlarge LanguageSwitcher tap targets on mobile

Locale links were ~14x12px effective hit area (9px font, gap-2). This is
now the only mobile language control after removing the floating nav, so
it needs a comfortable tap target. Padding is offset by a negative margin
so the visible size/spacing is unchanged."
```

---

### Task 5: Enlarge the `HomeNav` hamburger button tap target

**Files:**
- Modify: `src/routes/$lang/-components/HomeNav.tsx`

- [ ] **Step 1: Add invisible padding to the toggle button**

Find:

```tsx
          <button
            type="button"
            data-cursor-link="1"
            onClick={onMenuToggle}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="text-[12px] uppercase tracking-[0.18em] text-rga-cream sm:hidden"
          >
```

Replace the `className` with:

```tsx
          <button
            type="button"
            data-cursor-link="1"
            onClick={onMenuToggle}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="-mx-2 -my-3 px-2 py-3 text-[12px] uppercase tracking-[0.18em] text-rga-cream sm:hidden"
          >
```

- [ ] **Step 2: Type-check and lint**

```bash
npx tsc --noEmit && npm run lint
```

Expected: no errors.

- [ ] **Step 3: Manual check in browser**

At 375px width, confirm the "Menu" button in the top-right is easier to tap
(larger invisible hit area) and its visible position/size in the header
looks unchanged.

- [ ] **Step 4: Commit**

```bash
git add src/routes/\$lang/-components/HomeNav.tsx
git commit -m "fix: enlarge HomeNav hamburger button tap target

Bare text button with no padding had a hit area well under 40x40px despite
being the sole entry point to mobile navigation and language switching."
```

---

### Task 6: Make the `Cases.tsx` row arrow visible on touch devices

**Files:**
- Modify: `src/routes/$lang/-components/Cases.tsx` (around lines 121-131)

- [ ] **Step 1: Replace inline opacity/transform with a CSS-driven default**

Find:

```tsx
              <span
                className="justify-self-end text-[20px] text-rga-blood"
                style={{
                  opacity: hoveredIndex === i ? 1 : 0,
                  transform:
                    hoveredIndex === i ? "translateX(0)" : "translateX(-8px)",
                  transition: "all 400ms cubic-bezier(0.16,1,0.3,1)",
                }}
              >
                →
              </span>
```

Replace with:

```tsx
              <span
                className="justify-self-end -translate-x-2 text-[20px] text-rga-blood opacity-0 [@media(hover:none)]:translate-x-0 [@media(hover:none)]:opacity-100"
                style={{
                  opacity: hoveredIndex === i ? 1 : undefined,
                  transform: hoveredIndex === i ? "translateX(0)" : undefined,
                  transition: "all 400ms cubic-bezier(0.16,1,0.3,1)",
                }}
              >
                →
              </span>
```

This keeps the exact same JS-driven hover behavior for mouse/trackpad users
(inline styles still override when `hoveredIndex === i`, and clear back to
the CSS default otherwise). On touch devices (`@media (hover: none)`, which
never sets `hoveredIndex`), the inline styles stay `undefined` and the CSS
class default (`opacity-100 translate-x-0`) shows the arrow permanently.

- [ ] **Step 2: Type-check and lint**

```bash
npx tsc --noEmit && npm run lint
```

Expected: no errors.

- [ ] **Step 3: Manual check in browser**

In Chrome DevTools, open the device toolbar (Cmd+Shift+M) — this
automatically emulates `(hover: none)` and `(pointer: coarse)`. Load the
home page, scroll to the "Cases" list, and confirm the "→" arrow is visible
on every row by default (not just on hover/tap). Then close the device
toolbar (back to a normal mouse viewport) and confirm the arrow is hidden
by default, and fades in only on hovering a row, as before.

- [ ] **Step 4: Commit**

```bash
git add src/routes/\$lang/-components/Cases.tsx
git commit -m "fix: show Cases row arrow by default on touch devices

The tap affordance only reacted to onMouseEnter/onMouseLeave, which never
fire on touch — mobile users had no visual cue that rows were links."
```

---

### Task 7: Reduce `Servicos` accordion mobile indentation

**Files:**
- Modify: `src/routes/$lang/-components/Servicos.tsx` (around line 71)

- [ ] **Step 1: Change the padding-left formula**

Find:

```tsx
                <div
                  className="flex flex-wrap items-start gap-8 md:gap-16"
                  style={{ paddingLeft: "clamp(80px,calc(64px + 3vw),112px)" }}
                >
```

Replace with:

```tsx
                <div
                  className="flex flex-wrap items-start gap-8 md:gap-16"
                  style={{ paddingLeft: "clamp(24px,8vw,112px)" }}
                >
```

- [ ] **Step 2: Type-check and lint**

```bash
npx tsc --noEmit && npm run lint
```

Expected: no errors.

- [ ] **Step 3: Manual check in browser**

At 375px width, open the "Serviços" section, expand an accordion item, and
confirm the body text/tag list starts closer to the left edge (roughly
30px in, not ~80px). At a desktop width (e.g. 1440px), confirm the
indentation still looks like before (clamped near 112px).

- [ ] **Step 4: Commit**

```bash
git add src/routes/\$lang/-components/Servicos.tsx
git commit -m "fix: reduce Servicos accordion indentation on mobile

The old clamp() floor (80px) and fixed 64px base kept the left indent at
~75-80px even on the narrowest phones, eating a quarter of the screen
width before any content started."
```

---

### Task 8: Add the `prevCaseLabel` translation key

**Files:**
- Modify: `src/i18n/types.ts` (the `case` interface, around lines 67-88)
- Modify: `src/i18n/dictionaries/pt.ts` (around line 126)
- Modify: `src/i18n/dictionaries/en.ts` (around line 126)
- Modify: `src/i18n/dictionaries/es.ts` (around line 126)

- [ ] **Step 1: Add the key to the `Dictionary` type**

In `src/i18n/types.ts`, inside the `case` interface, find:

```tsx
    nextCaseLabel: string;
    footerLine: string;
```

Change to:

```tsx
    nextCaseLabel: string;
    prevCaseLabel: string;
    footerLine: string;
```

- [ ] **Step 2: Add the PT value**

In `src/i18n/dictionaries/pt.ts`, find:

```tsx
    nextCaseLabel: "Próximo case",
    footerLine: "Growth Designer · Florianópolis, Brasil · 2025",
```

Change to:

```tsx
    nextCaseLabel: "Próximo case",
    prevCaseLabel: "Case anterior",
    footerLine: "Growth Designer · Florianópolis, Brasil · 2025",
```

- [ ] **Step 3: Add the EN value**

In `src/i18n/dictionaries/en.ts`, find:

```tsx
    nextCaseLabel: "Next case",
```

Change to:

```tsx
    nextCaseLabel: "Next case",
    prevCaseLabel: "Previous case",
```

- [ ] **Step 4: Add the ES value**

In `src/i18n/dictionaries/es.ts`, find:

```tsx
    nextCaseLabel: "Próximo caso",
```

Change to:

```tsx
    nextCaseLabel: "Próximo caso",
    prevCaseLabel: "Caso anterior",
```

- [ ] **Step 5: Type-check**

```bash
npx tsc --noEmit
```

Expected: no errors. (If any dictionary is missing the key, TypeScript's
structural typing against the `Dictionary` interface will fail the build
here — this is the built-in safety net for this task.)

- [ ] **Step 6: Lint**

```bash
npm run lint
```

Expected: no errors.

- [ ] **Step 7: Commit**

```bash
git add src/i18n/types.ts src/i18n/dictionaries/pt.ts src/i18n/dictionaries/en.ts src/i18n/dictionaries/es.ts
git commit -m "feat: add prevCaseLabel translation key

Preparing the previous-case label for all three locales ahead of wiring
up the previous-case link on the case detail page."
```

---

### Task 9: Add the previous-case link to the case detail footer nav

**Files:**
- Modify: `src/routes/$lang/cases/$slug.tsx` (the `CasePage` function around
  lines 78-121, and the `NextCaseStrip` function around lines 500-559)

- [ ] **Step 1: Compute `prev` and pass it down in `CasePage`**

Find:

```tsx
  const localizedCases = cases.map((x) => localizeCase(x, locale));
  const idx = localizedCases.findIndex((x) => x.slug === c.slug);
  const next = localizedCases[(idx + 1) % localizedCases.length];
```

Change to:

```tsx
  const localizedCases = cases.map((x) => localizeCase(x, locale));
  const idx = localizedCases.findIndex((x) => x.slug === c.slug);
  const prev = idx > 0 ? localizedCases[idx - 1] : undefined;
  const next = localizedCases[(idx + 1) % localizedCases.length];
```

Then find:

```tsx
        <Cta t={t} />
        <NextCaseStrip lang={lang} next={next} label={t.case.nextCaseLabel} />
        <PageFooter t={t} lang={lang} />
```

Change to:

```tsx
        <Cta t={t} />
        <CaseNavStrip
          lang={lang}
          prev={prev}
          next={next}
          prevLabel={t.case.prevCaseLabel}
          nextLabel={t.case.nextCaseLabel}
        />
        <PageFooter t={t} lang={lang} />
```

- [ ] **Step 2: Replace `NextCaseStrip` with `CaseNavStrip` + `CaseNavLink`**

Find the entire `NextCaseStrip` function (currently lines ~500-559):

```tsx
function NextCaseStrip({
  lang,
  next,
  label,
}: {
  lang: string;
  next: CaseData;
  label: string;
}) {
  const navigateWithWipe = useRgaNavigate();
  const router = useRouter();

  return (
    <a
      href={`${import.meta.env.BASE_URL}${lang}/cases/${next.slug}`}
      data-cursor-link="1"
      className="group block bg-rga-navy text-rga-cream no-underline"
      style={{ padding: "clamp(28px,5vh,48px) clamp(16px,4vw,40px)" }}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigateWithWipe(() =>
          router.navigate({
            to: "/$lang/cases/$slug",
            params: { lang, slug: next.slug },
          }),
        );
      }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-6">
        <div>
          <div className="mb-2.5 text-[11px] uppercase tracking-[0.2em] text-rga-cream opacity-50">
            {label}
          </div>
          <div className="flex flex-wrap items-baseline gap-4">
            <h3
              className="m-0 font-rga-display font-semibold text-rga-cream transition-colors duration-[400ms] ease-out group-hover:text-rga-blood"
              style={{
                fontSize: "clamp(26px,3.4vw,44px)",
                lineHeight: 1,
                letterSpacing: "-0.01em",
              }}
            >
              {next.title}
            </h3>
            <span className="text-[12px] uppercase tracking-[0.14em] text-rga-text-muted">
              {next.roles.join(" · ")}
            </span>
          </div>
        </div>
        <span
          className="flex-shrink-0 text-rga-blood transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3"
          style={{ fontSize: "clamp(26px,3.4vw,44px)" }}
        >
          →
        </span>
      </div>
    </a>
  );
}
```

Replace it with:

```tsx
function CaseNavStrip({
  lang,
  prev,
  next,
  prevLabel,
  nextLabel,
}: {
  lang: string;
  prev?: CaseData;
  next: CaseData;
  prevLabel: string;
  nextLabel: string;
}) {
  if (!prev) {
    return (
      <CaseNavLink lang={lang} target={next} label={nextLabel} direction="next" />
    );
  }

  return (
    <div className="grid grid-cols-1 divide-y divide-rga-cream/[14%] bg-rga-navy sm:grid-cols-2 sm:divide-x sm:divide-y-0">
      <CaseNavLink lang={lang} target={prev} label={prevLabel} direction="prev" />
      <CaseNavLink lang={lang} target={next} label={nextLabel} direction="next" />
    </div>
  );
}

function CaseNavLink({
  lang,
  target,
  label,
  direction,
}: {
  lang: string;
  target: CaseData;
  label: string;
  direction: "prev" | "next";
}) {
  const navigateWithWipe = useRgaNavigate();
  const router = useRouter();
  const isPrev = direction === "prev";

  const arrow = (
    <span
      className={`flex-shrink-0 text-rga-blood transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isPrev ? "group-hover:-translate-x-3" : "group-hover:translate-x-3"
      }`}
      style={{ fontSize: "clamp(26px,3.4vw,44px)" }}
    >
      {isPrev ? "←" : "→"}
    </span>
  );

  const text = (
    <div>
      <div className="mb-2.5 text-[11px] uppercase tracking-[0.2em] text-rga-cream opacity-50">
        {label}
      </div>
      <div className="flex flex-wrap items-baseline gap-4">
        <h3
          className="m-0 font-rga-display font-semibold text-rga-cream transition-colors duration-[400ms] ease-out group-hover:text-rga-blood"
          style={{
            fontSize: "clamp(26px,3.4vw,44px)",
            lineHeight: 1,
            letterSpacing: "-0.01em",
          }}
        >
          {target.title}
        </h3>
        <span className="text-[12px] uppercase tracking-[0.14em] text-rga-text-muted">
          {target.roles.join(" · ")}
        </span>
      </div>
    </div>
  );

  return (
    <a
      href={`${import.meta.env.BASE_URL}${lang}/cases/${target.slug}`}
      data-cursor-link="1"
      className="group block bg-rga-navy text-rga-cream no-underline"
      style={{ padding: "clamp(28px,5vh,48px) clamp(16px,4vw,40px)" }}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigateWithWipe(() =>
          router.navigate({
            to: "/$lang/cases/$slug",
            params: { lang, slug: target.slug },
          }),
        );
      }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-6">
        {isPrev ? (
          <>
            {arrow}
            {text}
          </>
        ) : (
          <>
            {text}
            {arrow}
          </>
        )}
      </div>
    </a>
  );
}
```

Note: when `prev` is `undefined` (first case in the list), `CaseNavStrip`
renders a single `CaseNavLink` with `direction="next"` directly (no grid
wrapper) — this produces the exact same markup/classes as the original
`NextCaseStrip`, so the first case's page is visually unchanged.

- [ ] **Step 3: Type-check and lint**

```bash
npx tsc --noEmit && npm run lint
```

Expected: no errors. If `CaseData` is not already imported in this file,
this step will fail — it already is (see the file's top-level type import),
so no new import should be needed.

- [ ] **Step 4: Manual check in browser — first case (no previous)**

Navigate to the first case in the list (check `src/data/cases/index.ts` or
equivalent for the array order — it's whichever case renders when
`idx === 0`). Scroll to the bottom. Confirm only a single full-width
"Próximo case" strip renders, identical to before this task (arrow on the
far right, no divider, no "Case anterior" block).

- [ ] **Step 5: Manual check in browser — a later case (has previous)**

Navigate to any case with `idx > 0` (e.g. the second or third case).
Scroll to the bottom. At a desktop width (e.g. 1440px), confirm two
columns side by side: "Case anterior" on the left with a `←` arrow, "Próximo
case" on the right with a `→` arrow, separated by a vertical divider line.
At 375px width, confirm the two columns stack (previous on top, next below)
with a horizontal divider between them. Click both links and confirm each
navigates to the correct case with the wipe transition, and the URL/page
title update correctly.

- [ ] **Step 6: Commit**

```bash
git add src/routes/\$lang/cases/\$slug.tsx
git commit -m "feat: add previous-case link to case detail footer nav

Previous only appears when one exists in sequence (no backward wraparound
from the first case). Renders as a 2-column split with the existing next
link when present, stacking on mobile; the first case's page is visually
unchanged since it still renders a single next-only strip."
```

---

### Task 11: Add a back-to-top button on all pages

**Files:**
- Create: `src/components/BackToTop.tsx`
- Modify: `src/i18n/types.ts` (add a new top-level `common` section)
- Modify: `src/i18n/dictionaries/pt.ts`, `src/i18n/dictionaries/en.ts`,
  `src/i18n/dictionaries/es.ts` (add the `common` section's value)
- Modify: `src/routes/$lang/route.tsx` (render `<BackToTop t={dictionary} />`)

- [ ] **Step 1: Add the `common.backToTop` translation key**

In `src/i18n/types.ts`, add a new top-level section to the `Dictionary`
interface (place it anywhere among the other top-level sections, e.g.
right after the `meta` section at the top):

```tsx
  common: {
    backToTop: string;
  };
```

In `src/i18n/dictionaries/pt.ts`, add (matching the same position relative
to other top-level keys as in `types.ts`):

```tsx
  common: {
    backToTop: "Voltar ao topo",
  },
```

In `src/i18n/dictionaries/en.ts`:

```tsx
  common: {
    backToTop: "Back to top",
  },
```

In `src/i18n/dictionaries/es.ts`:

```tsx
  common: {
    backToTop: "Volver arriba",
  },
```

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: no new errors (TypeScript's structural typing will fail the
build if any dictionary is missing the `common` section).

- [ ] **Step 3: Create the `BackToTop` component**

Create `src/components/BackToTop.tsx`:

```tsx
import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/types";

const SCROLL_SHOW_RATIO = 1.5;

export function BackToTop({ t }: { t: Dictionary }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * SCROLL_SHOW_RATIO);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label={t.common.backToTop}
      data-cursor-link="1"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed z-[90] flex h-11 w-11 items-center justify-center rounded-full bg-rga-navy text-rga-cream shadow-[0_4px_20px_rgba(0,0,0,0.35)] transition-all duration-300 ease-out hover:text-rga-blood"
      style={{
        right: "calc(20px + env(safe-area-inset-right))",
        bottom: "calc(20px + env(safe-area-inset-bottom))",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(12px)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <span aria-hidden="true" style={{ fontSize: 18, lineHeight: 1 }}>
        ↑
      </span>
    </button>
  );
}
```

Notes on the values used:
- `SCROLL_SHOW_RATIO = 1.5` — the button appears once the user has
  scrolled down 1.5x the viewport height, matching the spec's "roughly
  1.5-2 viewport heights, not a literal scroll-event count" decision.
- `z-[90]` — deliberately below `HomeNav`/`TopBar` (`z-[100]`) and the
  mobile menu overlay (`z-[95]`), so it never covers the header or sits
  above the full-screen nav overlay.
- `data-cursor-link="1"` matches the attribute used on other clickable
  elements across the site (e.g. `HomeNav.tsx`, `Cases.tsx`) for the
  custom cursor behavior — keep it for consistency.

- [ ] **Step 4: Render it globally in the route layout**

In `src/routes/$lang/route.tsx`, add the import:

```tsx
import { BackToTop } from "@/components/BackToTop";
```

And render it inside `LangLayout`, alongside `<Outlet />`:

```tsx
  return (
    <I18nProvider locale={locale as Locale} dictionary={dictionary}>
      <Outlet />
      <BackToTop t={dictionary} />
    </I18nProvider>
  );
```

- [ ] **Step 5: Type-check and lint**

```bash
npx tsc --noEmit && npm run lint
```

Expected: no errors.

- [ ] **Step 6: Manual check in browser**

Open the home page. Confirm the button is invisible at the top of the
page. Scroll down past ~1.5 viewport heights (past the hero) and confirm
the circular button fades/slides in at the bottom-right corner. Click it
and confirm the page smooth-scrolls back to the top and the button fades
back out. Repeat on a case detail page. Check both a mobile-width viewport
(375px) and a desktop-width viewport (1440px) — the button must work and
be visible at both. Confirm it doesn't visually collide with the case
detail page's nav strip (Task 9) or `PageFooter` when scrolled to the very
bottom (it's `fixed`, so it stays pinned to the viewport corner
regardless of page content underneath).

- [ ] **Step 7: Commit**

```bash
git add src/components/BackToTop.tsx src/i18n/types.ts src/i18n/dictionaries/pt.ts src/i18n/dictionaries/en.ts src/i18n/dictionaries/es.ts src/routes/\$lang/route.tsx
git commit -m "feat: add back-to-top button on all pages

Shows once the user scrolls past ~1.5 viewport heights, on both mobile
and desktop. Fixed bottom-right, styled with the redesign's navy/blood
tokens, smooth-scrolls to top on click."
```

---

### Task 13: Make the case nav strip always side-by-side (not stacked on mobile)

**Files:**
- Modify: `src/routes/$lang/cases/$slug.tsx` (`CaseNavStrip` and
  `CaseNavLink` functions, added in Task 9)

- [ ] **Step 1: Make the grid unconditionally 2-column**

Find:

```tsx
    <div className="grid grid-cols-1 divide-y divide-rga-cream/[14%] bg-rga-navy sm:grid-cols-2 sm:divide-x sm:divide-y-0">
```

Replace with:

```tsx
    <div className="grid grid-cols-2 divide-x divide-rga-cream/[14%] bg-rga-navy">
```

- [ ] **Step 2: Shrink `CaseNavLink`'s padding and arrow size for the compact 2-up layout**

Find:

```tsx
  const arrow = (
    <span
      className={`flex-shrink-0 text-rga-blood transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isPrev ? "group-hover:-translate-x-3" : "group-hover:translate-x-3"
      }`}
      style={{ fontSize: "clamp(26px,3.4vw,44px)" }}
    >
      {isPrev ? "←" : "→"}
    </span>
  );
```

Change the arrow's `fontSize` to a smaller mobile floor:

```tsx
  const arrow = (
    <span
      className={`flex-shrink-0 text-rga-blood transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isPrev ? "group-hover:-translate-x-3" : "group-hover:translate-x-3"
      }`}
      style={{ fontSize: "clamp(18px,3.4vw,44px)" }}
    >
      {isPrev ? "←" : "→"}
    </span>
  );
```

Then find the outer `<a>`'s padding and the inner row's gap:

```tsx
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-6">
```

and

```tsx
      style={{ padding: "clamp(28px,5vh,48px) clamp(16px,4vw,40px)" }}
```

Change to:

```tsx
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3">
```

and

```tsx
      style={{ padding: "clamp(20px,5vh,48px) clamp(12px,4vw,40px)" }}
```

(These two changes appear once each inside `CaseNavLink` — apply both.)

- [ ] **Step 3: Type-check and lint**

```bash
npx tsc --noEmit && npm run lint
```

Expected: no NEW errors (there is a known pre-existing, unrelated tsc error
in `src/components/LanguageSwitcher.tsx:30` — ignore it).

- [ ] **Step 4: Manual check in browser**

At a narrow mobile width (375px and 320px), open a case detail page that
has a previous case (not the first one in the list). Confirm "Case
anterior" and "Próximo case" now render side-by-side as two columns
(not stacked), separated by a vertical divider, and both titles/arrows
are visible without horizontal overflow or clipping. Long titles may wrap
to 2 lines within their own column — that's expected, not a bug. At a
desktop width (1440px), confirm the two columns still look correct (just
with tighter internal spacing than before, from the smaller `gap-3` and
padding floors).

- [ ] **Step 5: Commit**

```bash
git add src/routes/\$lang/cases/\$slug.tsx
git commit -m "fix: keep case nav prev/next side-by-side at all widths

Live testing showed the approved stacked-on-mobile layout wasn't what was
wanted — both links should always share the same row, even on narrow
phones. Shrunk padding/arrow-size floors so both compact columns fit."
```

---

### Task 14: Fix header legibility over light sections

**Files:**
- Modify: `src/routes/$lang/-components/HomeNav.tsx`
- Modify: `src/routes/$lang/cases/$slug.tsx` (the `TopBar` function)

Both headers use `style={{ mixBlendMode: "difference" }}` so the same
`text-rga-cream` text adapts over both dark and light page sections. Over
the light `bg-rga-cream-light` sections directly under both headers (
`Hero` on home, `Cover` on the case detail page), the difference blend of
two similar light colors produces low-contrast, hard-to-read text. The
fix replaces the blend-mode trick with a static gradient scrim behind the
header content, so text stays reliably legible regardless of what's
behind it.

- [ ] **Step 1: Fix `HomeNav.tsx`**

Find:

```tsx
    <header
      className="fixed left-0 right-0 top-0 z-[100]"
      style={{ mixBlendMode: "difference" }}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-[22px] sm:px-6 md:px-10">
```

Replace with:

```tsx
    <header className="fixed left-0 right-0 top-0 z-[100]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[160px] bg-gradient-to-b from-black/55 via-black/20 to-transparent"
      />
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-[22px] sm:px-6 md:px-10">
```

- [ ] **Step 2: Fix `TopBar` in `cases/$slug.tsx`**

Find:

```tsx
    <header
      className="fixed left-0 right-0 top-0 z-[100]"
      style={{ mixBlendMode: "difference" }}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-[22px] sm:px-6 md:px-10">
```

Replace with:

```tsx
    <header className="fixed left-0 right-0 top-0 z-[100]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[160px] bg-gradient-to-b from-black/55 via-black/20 to-transparent"
      />
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-[22px] sm:px-6 md:px-10">
```

- [ ] **Step 3: Type-check and lint**

```bash
npx tsc --noEmit && npm run lint
```

Expected: no NEW errors (ignore the known pre-existing, unrelated tsc
error in `src/components/LanguageSwitcher.tsx:30`).

- [ ] **Step 4: Manual check in browser**

Open the home page — confirm the header ("Rodrigo Anselmo", nav links,
language switcher, hamburger on mobile) is clearly legible over the Hero
section's light background, with a subtle dark gradient visible at the
very top of the page behind it. Scroll down past a dark section (e.g.
Manifesto) and confirm the header still reads fine there too (now a plain
cream color instead of a blend effect — should look like a normal fixed
header, not broken). Repeat on a case detail page: confirm the back link,
case counter (desktop only), and language switcher are all clearly
legible over the `Cover` section's light background.

- [ ] **Step 5: Commit**

```bash
git add src/routes/\$lang/-components/HomeNav.tsx src/routes/\$lang/cases/\$slug.tsx
git commit -m "fix: replace mix-blend-mode header trick with a gradient scrim

mixBlendMode:difference produced illegible low-contrast text wherever the
header sat directly over the light bg-rga-cream-light sections (Hero,
Cover) on both the home and case detail pages. A static dark-to-transparent
scrim behind the header guarantees legibility regardless of what's
scrolled underneath, on both pages."
```

- [ ] **Step 6: Verified insufficient — strengthened to a solid blurred bar**

A real headless-browser screenshot (via `playwright-core` + the locally
cached Chromium binary, no additional install needed) taken while
scrolled to y=1400 on a case detail page showed the `h-[160px]`
fade-gradient scrim wasn't enough: header text over ordinary light
body-text sections further down the page was nearly illegible (the fade
only substantially darkens the first ~160px near page-top). In both
`HomeNav.tsx` and `TopBar` (`cases/$slug.tsx`), change the scrim div from:

```tsx
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[160px] bg-gradient-to-b from-black/55 via-black/20 to-transparent"
      />
```

to:

```tsx
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-rga-navy/80 backdrop-blur-md"
      />
```

Re-verify with a screenshot at scroll positions 0 and ~1400 on both pages
— confirm legible in both cases, including over the dark `Manifesto`
section on the home page. Commit:

```bash
git add src/routes/\$lang/-components/HomeNav.tsx src/routes/\$lang/cases/\$slug.tsx
git commit -m "fix: strengthen header scrim to a solid blurred bar

Code review + a real headless-browser screenshot confirmed the initial
160px fade-gradient scrim wasn't enough: scrolled past the top, header
text became nearly illegible over ordinary light body-text sections
(the fade only helped near the very top of the page). Replaced it with
a solid bg-rga-navy/80 + backdrop-blur-md bar sized to the header's own
height (inset-0), which stays legible over any content at any scroll
position, verified via screenshot at scroll=0 and scroll=1400 on both
the home and case detail pages."
```

---

### Task 12: Full manual regression pass

**Files:** none (verification only)

- [ ] **Step 1: Full type-check, lint, and production build**

```bash
npx tsc --noEmit && npm run lint && npm run build
```

Expected: all three commands succeed with no errors.

- [ ] **Step 2: Walk through every fix at 375px width**

With `npm run dev` running and the browser device toolbar set to 375px
width, go through this checklist on the home page and a case detail page:

- [ ] No floating bottom-center pill nav anywhere (Task 1)
- [ ] Case detail header shows only back-link + language switcher, no
      wrapping (Task 2)
- [ ] "Diferencial" section text isn't clipped at 320px width (Task 3)
- [ ] Language switcher links (in the mobile menu overlay and the case
      header) feel comfortably tappable (Task 4)
- [ ] Hamburger button in the top-right has a generous tap area (Task 5)
- [ ] "Cases" list rows show the "→" arrow by default in device-toolbar/
      touch emulation (Task 6)
- [ ] "Serviços" accordion content isn't overly indented on mobile (Task 7)
- [ ] The case detail footer shows a "Case anterior" + "Próximo case" split
      (stacked) on any case after the first, and only "Próximo case" on the
      first case (Tasks 8-9)
- [ ] Scrolling down ~1.5 viewport heights on any page fades in a
      bottom-right circular back-to-top button; clicking it smooth-scrolls
      to the top and it fades back out (Task 11)
- [ ] On a case page after the first, "Case anterior" and "Próximo case"
      render side-by-side (not stacked) even at 320-375px widths (Task 13)
- [ ] The home page header and the case detail `TopBar` are both clearly
      legible over their light-background sections, with a visible dark
      gradient scrim at the top of the page (Task 14)

- [ ] **Step 3: Walk through language switching**

Confirm that changing language via the top-right menu (hamburger overlay
on home, header on case pages) works correctly in all three cases, and
that no other UI on the page offers a redundant language control.

- [ ] **Step 4: Check desktop widths didn't regress**

Resize to a desktop width (e.g. 1440px) and spot-check: `HomeNav`'s inline
nav links + language switcher still show (unaffected by Task 4/5's mobile-
only classes), the case detail header still shows the case counter (Task
2's `sm:inline`), `Diferencial` still has its 52%-width column (Task 3),
`Cases` row arrows still only show on hover (Task 6), `Servicos` accordion
indentation still reaches ~112px (Task 7), the case nav strip at the
bottom of a case page (idx > 0) shows the 2-column split (Task 9), and the
back-to-top button still appears/works the same way at 1440px (Task 11).

No commit for this task — it's a verification pass. If anything fails,
go back to the relevant task above, fix it, and re-commit there.

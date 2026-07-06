# Case Template Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the case-study detail page (`src/routes/$lang/cases/$slug.tsx`) to match `Claude Design/rodrigo-growth-designer/project/Case Template.dc.html` pixel-for-pixel, on top of a new, namespaced "Navy & Blood" design-token layer and a set of reusable primitives/motion behaviors that a later Home v2 pass will also consume.

**Architecture:** New tokens (`--rga-*` custom properties, mapped into Tailwind via `@theme inline` as `rga-*` utilities) live alongside the existing `navy`/`bronze`/`ivory` tokens without touching them, so the still-live home page is unaffected. New presentational primitives live in `src/components/rga/`. Motion behaviors (scroll reveal, image clip-reveal, scroll-%, page wipe, custom cursor) are hooks assembled into an `RgaChrome` wrapper mounted only by the case page. The `CaseData` model gains three optional fields (`platform`, `process`, `resultMetrics`) with no invented content — those blocks simply don't render for the 4 existing cases until real data is authored.

**Tech Stack:** React 19, TanStack Router, Tailwind CSS v4 (`@theme inline`), TypeScript (strict). No test runner exists in this repo — verification is `tsc --noEmit`, `eslint`, and manual browser QA (see Task 10).

---

### Task 1: Design tokens + fonts

**Files:**
- Modify: `src/styles.css`
- Modify: `index.html`

- [ ] **Step 1: Add the new token values to `:root`**

In `src/styles.css`, inside the existing `:root { ... }` block, add these lines right after `--ring: #C58A4A;` (before the closing `}`):

```css
  --rga-navy: #0F1A2E;
  --rga-navy-mid: #1E3050;
  --rga-blood: #B8220E;
  --rga-blood-hover: #9A1B0B;
  --rga-cream: #EDE8DC;
  --rga-cream-light: #F8F5EF;
  --rga-border: #D4CFC6;
  --rga-text-muted: #6B7A8D;
```

- [ ] **Step 2: Register them as Tailwind utilities**

In the same file, inside the existing `@theme inline { ... }` block, add these lines right after `--color-bronze-dark: var(--bronze-dark);` (before the `--font-display` line):

```css
  --color-rga-navy: var(--rga-navy);
  --color-rga-navy-mid: var(--rga-navy-mid);
  --color-rga-blood: var(--rga-blood);
  --color-rga-blood-hover: var(--rga-blood-hover);
  --color-rga-cream: var(--rga-cream);
  --color-rga-cream-light: var(--rga-cream-light);
  --color-rga-border: var(--rga-border);
  --color-rga-text-muted: var(--rga-text-muted);

  --font-rga-display: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
  --font-rga-body: 'DM Sans', system-ui, -apple-system, sans-serif;
```

- [ ] **Step 3: Load DM Sans and the extra Cormorant Garamond weights**

In `index.html`, replace the existing Google Fonts `<link>` (the one with `href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond..."`) with:

```html
    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Geist:wght@300;400;500;600&family=Geist+Mono:wght@400;500&display=swap"
      rel="stylesheet"
    />
```

- [ ] **Step 4: Verify**

Run: `npx tsc --noEmit && npm run lint`
Expected: both exit 0 (CSS changes aren't type-checked, but this confirms nothing else is broken).

- [ ] **Step 5: Commit**

```bash
git add src/styles.css index.html
git commit -m "feat: add rga design tokens and DM Sans font"
```

---

### Task 2: Extend the case data model

**Files:**
- Modify: `src/data/cases/types.ts`
- Modify: `src/data/cases/localize.ts`
- Modify: `src/data/cases/index.ts`

- [ ] **Step 1: Add the new types**

In `src/data/cases/types.ts`, replace the entire file with:

```ts
import type { Locale } from "@/i18n/config";

export type LocalizedText = Record<Locale, string>;

export interface CaseSection {
  title: string;
  subtitle?: string;
  body: string;
  image?: string;
}

export interface CaseProcessPhase {
  phase: string;
  body: string;
}

export interface CaseResultMetric {
  value: string;
  color?: "blood" | "navy";
  label: string;
}

export interface CaseData {
  slug: string;
  n: string;
  title: string;
  summary: string;
  cover: string;
  client: string;
  tools: string[];
  year: string;
  roles: string[];
  platform?: string;
  sections: CaseSection[];
  process?: CaseProcessPhase[];
  resultMetrics?: CaseResultMetric[];
}

export interface LocalizedCaseSection {
  title: LocalizedText;
  subtitle?: LocalizedText;
  body: LocalizedText;
  image?: string;
}

export interface LocalizedCaseProcessPhase {
  phase: LocalizedText;
  body: LocalizedText;
}

export interface LocalizedCaseResultMetric {
  value: string;
  color?: "blood" | "navy";
  label: LocalizedText;
}

export interface LocalizedCaseData {
  slug: string;
  n: string;
  cover: string;
  client: string;
  tools: string[];
  year: string;
  roles: string[];
  platform?: string;
  title: LocalizedText;
  summary: LocalizedText;
  sections: LocalizedCaseSection[];
  process?: LocalizedCaseProcessPhase[];
  resultMetrics?: LocalizedCaseResultMetric[];
}
```

- [ ] **Step 2: Pass the new fields through `localizeCase`**

Replace the entire content of `src/data/cases/localize.ts` with:

```ts
import type { Locale } from "@/i18n/config";
import type { CaseData, LocalizedCaseData } from "./types";

function pick(text: Record<Locale, string>, locale: Locale): string {
  return text[locale] || text.pt;
}

export function localizeCase(c: LocalizedCaseData, locale: Locale): CaseData {
  return {
    slug: c.slug,
    n: c.n,
    cover: c.cover,
    client: c.client,
    tools: c.tools,
    year: c.year,
    roles: c.roles,
    platform: c.platform,
    title: pick(c.title, locale),
    summary: pick(c.summary, locale),
    sections: c.sections.map((s) => ({
      title: pick(s.title, locale),
      subtitle: s.subtitle ? pick(s.subtitle, locale) : undefined,
      body: pick(s.body, locale),
      image: s.image,
    })),
    process: c.process?.map((p) => ({
      phase: pick(p.phase, locale),
      body: pick(p.body, locale),
    })),
    resultMetrics: c.resultMetrics?.map((m) => ({
      value: m.value,
      color: m.color,
      label: pick(m.label, locale),
    })),
  };
}
```

- [ ] **Step 3: Export the new types from the barrel**

Replace the entire content of `src/data/cases/index.ts` with:

```ts
export type {
  CaseData,
  CaseSection,
  CaseProcessPhase,
  CaseResultMetric,
  LocalizedCaseData,
} from "./types";
export { localizeCase } from "./localize";

import georgiapro from "./georgiapro";
import plataformaDeLicitacoes from "./cliente-licitacoes";
import aionSolution from "./aion-solution";
import eadtech from "./eadtech";

import type { LocalizedCaseData } from "./types";

export const cases: LocalizedCaseData[] = [
  georgiapro,
  plataformaDeLicitacoes,
  aionSolution,
  eadtech,
];
```

- [ ] **Step 4: Verify**

Run: `npx tsc --noEmit`
Expected: exit 0, no type errors (the 4 existing case data files satisfy `LocalizedCaseData` because the 3 new fields are optional).

- [ ] **Step 5: Commit**

```bash
git add src/data/cases/types.ts src/data/cases/localize.ts src/data/cases/index.ts
git commit -m "feat: add optional platform/process/resultMetrics fields to CaseData"
```

---

### Task 3: rga atoms — Eyebrow, AccentLine, Tag

**Files:**
- Create: `src/components/rga/Eyebrow.tsx`
- Create: `src/components/rga/AccentLine.tsx`
- Create: `src/components/rga/Tag.tsx`

- [ ] **Step 1: Create `Eyebrow`**

```tsx
// src/components/rga/Eyebrow.tsx
import type { ReactNode } from "react";

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.2em] text-rga-text-muted ${className}`}
    >
      <span className="inline-block h-[1.5px] w-7 bg-rga-blood" />
      <span>{children}</span>
    </span>
  );
}
```

- [ ] **Step 2: Create `AccentLine`**

```tsx
// src/components/rga/AccentLine.tsx
export function AccentLine({
  orientation = "horizontal",
  className = "",
}: {
  orientation?: "horizontal" | "vertical";
  className?: string;
}) {
  if (orientation === "vertical") {
    return <span className={`block w-[2px] self-stretch bg-rga-blood ${className}`} />;
  }
  return <span className={`block h-[1.5px] w-7 bg-rga-blood ${className}`} />;
}
```

- [ ] **Step 3: Create `Tag`**

```tsx
// src/components/rga/Tag.tsx
import type { ReactNode } from "react";

type TagVariant = "navy" | "blood" | "outline";

const VARIANT_CLASSES: Record<TagVariant, string> = {
  navy: "bg-rga-navy text-rga-cream",
  blood: "bg-rga-blood text-rga-cream-light",
  outline: "border border-rga-border text-rga-navy",
};

export function Tag({
  children,
  variant = "outline",
  className = "",
}: {
  children: ReactNode;
  variant?: TagVariant;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center px-2 py-1 text-[11px] font-medium uppercase tracking-[0.12em] ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
```

- [ ] **Step 4: Verify**

Run: `npx tsc --noEmit && npm run lint`
Expected: both exit 0. (Nothing imports these yet, so this only checks the files parse and type-check standalone.)

- [ ] **Step 5: Commit**

```bash
git add src/components/rga/Eyebrow.tsx src/components/rga/AccentLine.tsx src/components/rga/Tag.tsx
git commit -m "feat: add rga Eyebrow, AccentLine, Tag primitives"
```

---

### Task 4: rga Button + Card

**Files:**
- Create: `src/components/rga/Button.tsx`
- Create: `src/components/rga/Card.tsx`

- [ ] **Step 1: Create `Button`**

```tsx
// src/components/rga/Button.tsx
import type { AnchorHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-rga-blood text-rga-cream-light hover:bg-rga-blood-hover",
  secondary:
    "border border-rga-navy text-rga-navy hover:bg-rga-navy hover:text-rga-cream-light",
  ghost:
    "text-rga-navy underline decoration-rga-blood underline-offset-4 hover:text-rga-blood",
};

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
}

export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  return (
    <a
      className={`inline-flex items-center justify-center px-8 py-4 text-[13px] font-medium uppercase tracking-[0.1em] transition-colors duration-[250ms] ease-out ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
```

- [ ] **Step 2: Create `Card`**

```tsx
// src/components/rga/Card.tsx
import type { ReactNode } from "react";

type CardVariant = "default" | "dark" | "featured";

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default: "bg-rga-cream-light border border-rga-border p-8",
  dark: "bg-rga-navy text-rga-cream p-8",
  featured: "bg-rga-cream-light border-t-2 border-rga-blood p-8",
};

export function Card({
  variant = "default",
  className = "",
  children,
}: {
  variant?: CardVariant;
  className?: string;
  children: ReactNode;
}) {
  return <div className={`${VARIANT_CLASSES[variant]} ${className}`}>{children}</div>;
}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit && npm run lint`
Expected: both exit 0.

- [ ] **Step 4: Commit**

```bash
git add src/components/rga/Button.tsx src/components/rga/Card.tsx
git commit -m "feat: add rga Button and Card primitives"
```

---

### Task 5: Scroll reveal + image reveal

**Files:**
- Create: `src/components/rga/hooks/useScrollReveal.ts`
- Create: `src/components/rga/hooks/useImageReveal.ts`
- Create: `src/components/rga/Reveal.tsx`
- Create: `src/components/rga/ImageReveal.tsx`

- [ ] **Step 1: Create the scroll-reveal hook**

```ts
// src/components/rga/hooks/useScrollReveal.ts
import { useEffect, useRef } from "react";

export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    el.style.transform = "translateY(115%)";
    el.style.transition = "transform 900ms cubic-bezier(0.16,1,0.3,1)";
    el.style.willChange = "transform";

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transform = "translateY(0)";
          io.unobserve(el);
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return ref;
}
```

- [ ] **Step 2: Create the `Reveal` wrapper**

```tsx
// src/components/rga/Reveal.tsx
import type { ReactNode } from "react";
import { useScrollReveal } from "./hooks/useScrollReveal";

export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useScrollReveal<HTMLDivElement>();
  return (
    <div style={{ overflow: "hidden" }} className={className}>
      <div ref={ref}>{children}</div>
    </div>
  );
}
```

- [ ] **Step 3: Create the image-reveal hook**

```ts
// src/components/rga/hooks/useImageReveal.ts
import { useEffect, useRef } from "react";

export function useImageReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    el.style.clipPath = "inset(0 0 100% 0)";
    el.style.transition = "clip-path 1100ms cubic-bezier(0.16,1,0.3,1)";
    el.style.willChange = "clip-path";

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.clipPath = "inset(0 0 0% 0)";
          io.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return ref;
}
```

- [ ] **Step 4: Create the `ImageReveal` wrapper**

```tsx
// src/components/rga/ImageReveal.tsx
import type { ReactNode } from "react";
import { useImageReveal } from "./hooks/useImageReveal";

export function ImageReveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useImageReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
```

- [ ] **Step 5: Verify**

Run: `npx tsc --noEmit && npm run lint`
Expected: both exit 0.

- [ ] **Step 6: Commit**

```bash
git add src/components/rga/hooks/useScrollReveal.ts src/components/rga/hooks/useImageReveal.ts src/components/rga/Reveal.tsx src/components/rga/ImageReveal.tsx
git commit -m "feat: add rga scroll-reveal and image-reveal behaviors"
```

---

### Task 6: RgaChrome — scroll %, cursor, page wipe

**Files:**
- Create: `src/components/rga/hooks/useScrollProgress.ts`
- Create: `src/components/rga/hooks/useCustomCursor.ts`
- Create: `src/components/rga/hooks/usePageWipe.ts`
- Create: `src/components/rga/RgaChrome.tsx`
- Create: `src/components/rga/index.ts`

- [ ] **Step 1: Create the scroll-progress hook**

```ts
// src/components/rga/hooks/useScrollProgress.ts
import { useEffect, useState } from "react";

export function useScrollProgress(): string {
  const [pct, setPct] = useState("00%");

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
      setPct(String(p).padStart(2, "0") + "%");
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  return pct;
}
```

- [ ] **Step 2: Create the custom-cursor hook**

```ts
// src/components/rga/hooks/useCustomCursor.ts
import { useEffect, useRef } from "react";

export function useCustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let scale = 1;
    let raf = 0;

    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.opacity = "1";
    };
    window.addEventListener("mousemove", move, { passive: true });

    const tick = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      dot.style.transform = `translate(${cx.toFixed(2)}px, ${cy.toFixed(2)}px) translate(-50%, -50%) scale(${scale})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const grow = () => {
      scale = 3.2;
      dot.style.background = "rgba(184,34,14,0.25)";
    };
    const shrink = () => {
      scale = 1;
      dot.style.background = "#B8220E";
    };
    const targets = document.querySelectorAll<HTMLElement>('[data-cursor-link="1"], a, button');
    targets.forEach((el) => {
      el.addEventListener("mouseenter", grow);
      el.addEventListener("mouseleave", shrink);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", grow);
        el.removeEventListener("mouseleave", shrink);
      });
    };
  }, []);

  return dotRef;
}
```

- [ ] **Step 3: Create the page-wipe hook**

```ts
// src/components/rga/hooks/usePageWipe.ts
import { useEffect, useRef } from "react";

const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

export function usePageWipe() {
  const wipeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wipe = wipeRef.current;
    if (!wipe) return;
    const reduce = window.matchMedia(REDUCE_QUERY).matches;
    if (reduce) {
      wipe.style.display = "none";
      return;
    }
    let hideTimeout: ReturnType<typeof setTimeout>;
    const raf = requestAnimationFrame(() => {
      const revealTimeout = setTimeout(() => {
        wipe.style.transition = "transform 720ms cubic-bezier(0.76,0,0.24,1)";
        wipe.style.transform = "translateY(-100%)";
        hideTimeout = setTimeout(() => {
          wipe.style.display = "none";
        }, 760);
      }, 240);
      return () => clearTimeout(revealTimeout);
    });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(hideTimeout);
    };
  }, []);

  function navigateWithWipe(run: () => void) {
    const wipe = wipeRef.current;
    const reduce = window.matchMedia(REDUCE_QUERY).matches;
    if (!wipe || reduce) {
      run();
      return;
    }
    wipe.style.display = "flex";
    wipe.style.transition = "none";
    wipe.style.transform = "translateY(100%)";
    requestAnimationFrame(() => {
      wipe.style.transition = "transform 620ms cubic-bezier(0.76,0,0.24,1)";
      wipe.style.transform = "translateY(0)";
    });
    setTimeout(run, 640);
  }

  return { wipeRef, navigateWithWipe };
}
```

- [ ] **Step 4: Create `RgaChrome`**

```tsx
// src/components/rga/RgaChrome.tsx
import { createContext, useContext, type ReactNode } from "react";
import { usePageWipe } from "./hooks/usePageWipe";
import { useCustomCursor } from "./hooks/useCustomCursor";
import { useScrollProgress } from "./hooks/useScrollProgress";

interface RgaChromeContextValue {
  navigateWithWipe: (run: () => void) => void;
}

const RgaChromeContext = createContext<RgaChromeContextValue | null>(null);

export function useRgaNavigate(): (run: () => void) => void {
  const ctx = useContext(RgaChromeContext);
  if (!ctx) throw new Error("useRgaNavigate must be used within RgaChrome");
  return ctx.navigateWithWipe;
}

export function RgaChrome({
  wipeLabel,
  children,
}: {
  wipeLabel: string;
  children: ReactNode;
}) {
  const { wipeRef, navigateWithWipe } = usePageWipe();
  const cursorRef = useCustomCursor();
  const scrollPct = useScrollProgress();

  return (
    <RgaChromeContext.Provider value={{ navigateWithWipe }}>
      <div
        ref={wipeRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 300,
          background: "#0F1A2E",
          transform: "translateY(0)",
          pointerEvents: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          className="font-rga-display"
          style={{ fontWeight: 600, fontSize: "clamp(30px,5vw,64px)", color: "#EDE8DC" }}
        >
          {wipeLabel}
        </span>
      </div>

      <div
        ref={cursorRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 290,
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: "#B8220E",
          pointerEvents: "none",
          transform: "translate(-50%,-50%)",
          opacity: 0,
          transition: "opacity 300ms ease",
        }}
      />

      <div
        style={{
          position: "fixed",
          left: "clamp(16px,4vw,40px)",
          bottom: 22,
          zIndex: 90,
          pointerEvents: "none",
          mixBlendMode: "difference",
        }}
      >
        <span
          style={{
            fontSize: 12,
            letterSpacing: "0.12em",
            color: "#EDE8DC",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {scrollPct}
        </span>
      </div>

      {children}
    </RgaChromeContext.Provider>
  );
}
```

- [ ] **Step 5: Create the barrel export**

```ts
// src/components/rga/index.ts
export { Eyebrow } from "./Eyebrow";
export { AccentLine } from "./AccentLine";
export { Tag } from "./Tag";
export { Button } from "./Button";
export { Card } from "./Card";
export { Reveal } from "./Reveal";
export { ImageReveal } from "./ImageReveal";
export { RgaChrome, useRgaNavigate } from "./RgaChrome";
```

- [ ] **Step 6: Verify**

Run: `npx tsc --noEmit && npm run lint`
Expected: both exit 0.

- [ ] **Step 7: Commit**

```bash
git add src/components/rga/hooks/useScrollProgress.ts src/components/rga/hooks/useCustomCursor.ts src/components/rga/hooks/usePageWipe.ts src/components/rga/RgaChrome.tsx src/components/rga/index.ts
git commit -m "feat: add RgaChrome (page wipe, custom cursor, scroll progress)"
```

---

### Task 7: Restyleable `LanguageSwitcher`

**Files:**
- Modify: `src/components/LanguageSwitcher.tsx`

- [ ] **Step 1: Add optional class-override props**

Replace the entire content of `src/components/LanguageSwitcher.tsx` with:

```tsx
import { Link } from "@tanstack/react-router";
import { LOCALES, LOCALE_LABELS } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import { useLocale } from "@/i18n/context";

interface LanguageSwitcherProps {
  className?: string;
  activeClassName?: string;
  inactiveClassName?: string;
  separatorClassName?: string;
}

export function LanguageSwitcher({
  className = "",
  activeClassName = "text-bronze",
  inactiveClassName = "text-ivory/30 hover:text-ivory/60 transition-colors",
  separatorClassName = "text-bronze/30",
}: LanguageSwitcherProps) {
  const locale = useLocale();

  return (
    <div className={`flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.3em] ${className}`}>
      {LOCALES.map((lang, i) => (
        <span key={lang} className="flex items-center gap-2">
          {i > 0 && <span className={separatorClassName}>·</span>}
          <Link
            to="."
            params={(p) => ({ ...p, lang })}
            className={lang === locale ? activeClassName : inactiveClassName}
            aria-current={lang === locale ? "true" : undefined}
          >
            {LOCALE_LABELS[lang as Locale]}
          </Link>
        </span>
      ))}
    </div>
  );
}
```

This is backwards-compatible: every existing caller (the home page) gets the same default
bronze/ivory classes it already renders with — only new callers that pass the override props
see different colors.

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit && npm run lint`
Expected: both exit 0.

- [ ] **Step 3: Commit**

```bash
git add src/components/LanguageSwitcher.tsx
git commit -m "feat: allow LanguageSwitcher color classes to be overridden"
```

---

### Task 8: i18n dictionary additions

**Files:**
- Modify: `src/i18n/types.ts`
- Modify: `src/i18n/dictionaries/pt.ts`
- Modify: `src/i18n/dictionaries/en.ts`
- Modify: `src/i18n/dictionaries/es.ts`

- [ ] **Step 1: Extend the `Dictionary.case` type**

In `src/i18n/types.ts`, replace the `case: { ... };` block with:

```ts
  case: {
    client: string;
    tools: string;
    year: string;
    role: string;
    platform: string;
    archive: string;
    previous: string;
    next: string;
    backToArchive: string;
    backToPortfolio: string;
    notFound: string;
    caseLabel: string;
    processTitle: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaLead: string;
    ctaEmail: string;
    ctaWhatsapp: string;
    nextCaseLabel: string;
    footerLine: string;
  };
```

- [ ] **Step 2: Fill in Portuguese**

In `src/i18n/dictionaries/pt.ts`, replace the `case: { ... },` block with:

```ts
  case: {
    client: "Cliente",
    tools: "Ferramentas",
    year: "Ano",
    role: "Papel",
    platform: "Plataforma",
    archive: "Arquivo",
    previous: "Anterior",
    next: "Próximo",
    backToArchive: "← Arquivo",
    backToPortfolio: "Voltar ao portfólio",
    notFound: "Case não encontrado.",
    caseLabel: "Caso",
    processTitle: "O Processo",
    ctaEyebrow: "Vamos conversar",
    ctaTitle: "Você chegou até aqui. O próximo case pode ser o seu.",
    ctaLead: "Me conta o que você está construindo — respondo rápido.",
    ctaEmail: "Enviar e-mail",
    ctaWhatsapp: "WhatsApp",
    nextCaseLabel: "Próximo case",
    footerLine: "Growth Designer · Florianópolis, Brasil · 2025",
  },
```

- [ ] **Step 3: Fill in English**

In `src/i18n/dictionaries/en.ts`, replace the `case: { ... },` block with:

```ts
  case: {
    client: "Client",
    tools: "Tools",
    year: "Year",
    role: "Role",
    platform: "Platform",
    archive: "Archive",
    previous: "Previous",
    next: "Next",
    backToArchive: "← Archive",
    backToPortfolio: "Back to portfolio",
    notFound: "Case not found.",
    caseLabel: "Case",
    processTitle: "The Process",
    ctaEyebrow: "Let's talk",
    ctaTitle: "You made it this far. The next case could be yours.",
    ctaLead: "Tell me what you're building — I reply fast.",
    ctaEmail: "Send an email",
    ctaWhatsapp: "WhatsApp",
    nextCaseLabel: "Next case",
    footerLine: "Growth Designer · Florianópolis, Brazil · 2025",
  },
```

- [ ] **Step 4: Fill in Spanish**

In `src/i18n/dictionaries/es.ts`, replace the `case: { ... },` block with:

```ts
  case: {
    client: "Cliente",
    tools: "Herramientas",
    year: "Año",
    role: "Rol",
    platform: "Plataforma",
    archive: "Archivo",
    previous: "Anterior",
    next: "Siguiente",
    backToArchive: "← Archivo",
    backToPortfolio: "Volver al portafolio",
    notFound: "Caso no encontrado.",
    caseLabel: "Caso",
    processTitle: "El Proceso",
    ctaEyebrow: "Hablemos",
    ctaTitle: "Llegaste hasta aquí. El próximo caso podría ser el tuyo.",
    ctaLead: "Cuéntame qué estás construyendo — respondo rápido.",
    ctaEmail: "Enviar correo",
    ctaWhatsapp: "WhatsApp",
    nextCaseLabel: "Próximo caso",
    footerLine: "Growth Designer · Florianópolis, Brasil · 2025",
  },
```

- [ ] **Step 5: Verify**

Run: `npx tsc --noEmit`
Expected: exit 0 (all three dictionaries must satisfy the extended `Dictionary` type — a
missing key here is a compile error, which is exactly the safety net this type gives you).

- [ ] **Step 6: Commit**

```bash
git add src/i18n/types.ts src/i18n/dictionaries/pt.ts src/i18n/dictionaries/en.ts src/i18n/dictionaries/es.ts
git commit -m "feat: add i18n keys for the redesigned case page"
```

---

### Task 9: Rewrite the case-detail page

**Files:**
- Modify: `src/routes/$lang/cases/$slug.tsx` (full replacement)

- [ ] **Step 1: Replace the entire file**

Replace the entire content of `src/routes/$lang/cases/$slug.tsx` with:

```tsx
import { createFileRoute, useRouter, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { RgaChrome, Reveal, ImageReveal, useRgaNavigate, Eyebrow, Button } from "@/components/rga";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { cases, localizeCase } from "@/data/cases";
import type { CaseData, CaseSection, CaseProcessPhase, CaseResultMetric } from "@/data/cases";
import { useI18n, useLocale } from "@/i18n/context";
import { isLocale, OG_LOCALES, SITE_ORIGIN } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export const Route = createFileRoute("/$lang/cases/$slug")({
  loader: ({ params }) => {
    const c = cases.find((c) => c.slug === params.slug);
    if (!c) throw notFound();
    return localizeCase(c, isLocale(params.lang) ? params.lang : "pt");
  },
  head: ({ loaderData, params }) => {
    const locale = isLocale(params.lang) ? (params.lang as Locale) : "pt";
    const base = `${SITE_ORIGIN}/portfolio`;
    const slug = params.slug;
    if (!loaderData) return { meta: [], links: [] };
    return {
      meta: [
        { title: `${loaderData.title} — Rodrigo Anselmo` },
        { name: "description", content: loaderData.summary },
        { property: "og:title", content: `${loaderData.title} — Rodrigo Anselmo` },
        { property: "og:description", content: loaderData.summary },
        { property: "og:locale", content: OG_LOCALES[locale] },
        { property: "og:url", content: `${base}/${locale}/cases/${slug}` },
        { property: "og:type", content: "article" },
      ],
      links: [
        { rel: "canonical", href: `${base}/${locale}/cases/${slug}` },
        { rel: "alternate", hreflang: "pt-BR", href: `${base}/pt/cases/${slug}` },
        { rel: "alternate", hreflang: "en", href: `${base}/en/cases/${slug}` },
        { rel: "alternate", hreflang: "es", href: `${base}/es/cases/${slug}` },
        { rel: "alternate", hreflang: "x-default", href: `${base}/pt/cases/${slug}` },
      ],
    };
  },
  component: CasePage,
  notFoundComponent: () => (
    <div className="flex h-dvh items-center justify-center bg-rga-cream-light font-rga-body text-rga-navy/50">
      Case não encontrado.
    </div>
  ),
});

function CasePage() {
  const c = Route.useLoaderData();
  const locale = useLocale();
  const { lang } = Route.useParams();
  const t = useI18n();

  useEffect(() => {
    document.title = `${c.title} — Rodrigo Anselmo`;
    return () => {
      document.title = "Rodrigo Anselmo — Builder of Digital Legacies";
    };
  }, [c.title]);

  const localizedCases = cases.map((x) => localizeCase(x, locale));
  const idx = localizedCases.findIndex((x) => x.slug === c.slug);
  const next = localizedCases[(idx + 1) % localizedCases.length];

  return (
    <RgaChrome wipeLabel={c.title}>
      <div className="relative w-full overflow-x-clip bg-rga-cream-light font-rga-body text-rga-navy">
        <TopBar lang={lang} caseData={c} index={idx} total={localizedCases.length} t={t} />
        <Cover caseData={c} t={t} />
        <CoverImage caseData={c} />
        <MetaBar caseData={c} t={t} />
        <Narrative caseData={c} />
        {c.process && c.process.length > 0 && (
          <ProcessSection process={c.process} title={t.case.processTitle} />
        )}
        {c.resultMetrics && c.resultMetrics.length > 0 && (
          <ResultMetrics metrics={c.resultMetrics} />
        )}
        <Cta t={t} />
        <NextCaseStrip lang={lang} next={next} label={t.case.nextCaseLabel} />
        <PageFooter t={t} lang={lang} />
      </div>
    </RgaChrome>
  );
}

function TopBar({
  lang,
  caseData,
  index,
  total,
  t,
}: {
  lang: string;
  caseData: CaseData;
  index: number;
  total: number;
  t: Dictionary;
}) {
  const navigateWithWipe = useRgaNavigate();
  const router = useRouter();

  return (
    <header className="fixed left-0 right-0 top-0 z-[100]" style={{ mixBlendMode: "difference" }}>
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-[22px] sm:px-6 md:px-10">
        <a
          href={`/${lang}#projects`}
          data-cursor-link="1"
          className="inline-flex items-center gap-2.5 text-rga-cream no-underline"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
            e.preventDefault();
            navigateWithWipe(() =>
              router.navigate({ to: "/$lang", params: { lang }, hash: "projects" }),
            );
          }}
        >
          <span className="text-[17px]">←</span>
          <span className="text-[11px] uppercase tracking-[0.16em]">{t.case.backToPortfolio}</span>
        </a>
        <div className="flex items-center gap-6">
          <span className="tabular-nums text-[11px] uppercase tracking-[0.16em] text-rga-cream opacity-60">
            {t.case.caseLabel} {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <LanguageSwitcher
            activeClassName="text-rga-blood"
            inactiveClassName="text-rga-cream/50 hover:text-rga-cream transition-colors"
            separatorClassName="text-rga-cream/30"
          />
        </div>
      </div>
    </header>
  );
}

function Cover({ caseData, t }: { caseData: CaseData; t: Dictionary }) {
  return (
    <section
      className="relative bg-rga-cream-light px-4 sm:px-6 md:px-10"
      style={{ paddingTop: "clamp(120px,20vh,200px)", paddingBottom: "clamp(40px,6vh,64px)" }}
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <Reveal className="mb-6">
          <Eyebrow>
            {t.case.caseLabel} {caseData.n} · {caseData.roles.join(" · ")}
          </Eyebrow>
        </Reveal>
        <h1
          className="m-0 max-w-[16ch] font-rga-display font-semibold text-rga-navy"
          style={{ lineHeight: 1.04, letterSpacing: "-0.015em", fontSize: "clamp(40px,7vw,104px)" }}
        >
          <Reveal>
            <span className="inline-block">{caseData.title}</span>
          </Reveal>
        </h1>
        <div style={{ marginTop: "clamp(28px,5vh,52px)" }}>
          <Reveal>
            <p
              className="m-0 max-w-[52ch] text-rga-navy-mid"
              style={{ fontSize: "clamp(16px,1.6vw,20px)", lineHeight: 1.6 }}
            >
              {caseData.summary}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CoverImage({ caseData }: { caseData: CaseData }) {
  const src = `${import.meta.env.BASE_URL}cases/${caseData.slug}/${caseData.cover}`;
  return (
    <section
      className="bg-rga-cream-light px-4 sm:px-6 md:px-10"
      style={{ paddingBottom: "clamp(56px,9vh,96px)" }}
    >
      <ImageReveal className="mx-auto max-w-[1600px] overflow-hidden">
        <div className="aspect-video w-full bg-rga-navy">
          <img src={src} alt={caseData.title} className="h-full w-full object-cover" loading="eager" />
        </div>
      </ImageReveal>
    </section>
  );
}

function MetaBar({ caseData, t }: { caseData: CaseData; t: Dictionary }) {
  const items = [
    { label: t.case.client, value: caseData.client },
    { label: t.case.role, value: caseData.roles.join(" · ") },
    { label: t.case.year, value: caseData.year },
    ...(caseData.platform ? [{ label: t.case.platform, value: caseData.platform }] : []),
  ];

  return (
    <section className="bg-rga-navy text-rga-cream" style={{ padding: "clamp(44px,7vh,72px) clamp(16px,4vw,40px)" }}>
      <div
        className="mx-auto grid max-w-[1440px] gap-6 md:gap-14"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))" }}
      >
        {items.map((item) => (
          <Reveal key={item.label}>
            <div className="mb-3 text-[11px] uppercase tracking-[0.18em] text-rga-cream opacity-50">
              {item.label}
            </div>
            <div className="font-rga-display text-rga-cream" style={{ fontSize: "clamp(20px,2vw,26px)" }}>
              {item.value}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Narrative({ caseData }: { caseData: CaseData }) {
  return (
    <section
      className="bg-rga-cream-light px-4 sm:px-6 md:px-10"
      style={{ paddingTop: "clamp(72px,12vh,140px)", paddingBottom: "clamp(24px,4vh,40px)" }}
    >
      <div className="mx-auto w-full max-w-[1000px]">
        {caseData.sections.map((section, i) => (
          <NarrativeSection key={i} section={section} slug={caseData.slug} />
        ))}
      </div>
    </section>
  );
}

function NarrativeSection({ section, slug }: { section: CaseSection; slug: string }) {
  return (
    <div style={{ marginBottom: "clamp(56px,9vh,96px)" }}>
      <div className="border-l-2 border-rga-blood" style={{ paddingLeft: "clamp(20px,3vw,32px)", marginBottom: 28 }}>
        <Reveal>
          <h2
            className="m-0 font-rga-display font-semibold text-rga-navy"
            style={{ fontSize: "clamp(30px,4vw,52px)", lineHeight: 1.05 }}
          >
            {section.title}
          </h2>
        </Reveal>
        {section.subtitle && (
          <Reveal className="mt-3.5">
            <div className="text-[12px] uppercase tracking-[0.18em] text-rga-text-muted">
              {section.subtitle}
            </div>
          </Reveal>
        )}
      </div>
      <Reveal>
        <p
          className="m-0 max-w-[66ch] text-rga-navy-mid"
          style={{ fontSize: "clamp(16px,1.4vw,19px)", lineHeight: 1.75 }}
        >
          {section.body}
        </p>
      </Reveal>
      {section.image && (
        <ImageReveal className="my-14 overflow-hidden md:my-24">
          <div className="aspect-video w-full border border-rga-border bg-rga-cream">
            <img
              src={`/cases/${slug}/${section.image}`}
              alt={section.title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </ImageReveal>
      )}
    </div>
  );
}

function ProcessSection({ process, title }: { process: CaseProcessPhase[]; title: string }) {
  return (
    <section className="bg-rga-navy text-rga-cream" style={{ padding: "clamp(72px,12vh,140px) clamp(16px,4vw,40px)" }}>
      <div className="mx-auto w-full max-w-[1000px]">
        <div
          className="border-l-2 border-rga-blood"
          style={{ paddingLeft: "clamp(20px,3vw,32px)", marginBottom: "clamp(28px,4vh,48px)" }}
        >
          <Reveal>
            <h2
              className="m-0 font-rga-display font-semibold text-rga-cream"
              style={{ fontSize: "clamp(30px,4vw,52px)", lineHeight: 1.05 }}
            >
              {title}
            </h2>
          </Reveal>
        </div>
        <div>
          {process.map((phase, i) => (
            <div
              key={i}
              className="grid items-baseline gap-4 border-t border-rga-cream/[16%] py-6 sm:grid-cols-[56px_0.85fr_1.15fr] sm:gap-8 md:gap-12"
              style={i === process.length - 1 ? { borderBottom: "1px solid rgba(237,232,220,0.16)" } : undefined}
            >
              <span className="tabular-nums text-[13px] tracking-[0.12em] text-rga-cream opacity-55">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                className="m-0 font-rga-display font-medium text-rga-cream"
                style={{ fontSize: "clamp(22px,2.6vw,32px)", lineHeight: 1.1 }}
              >
                {phase.phase}
              </h3>
              <p
                className="m-0 max-w-[52ch] text-rga-cream/[72%]"
                style={{ fontSize: "clamp(15px,1.3vw,17px)", lineHeight: 1.7 }}
              >
                {phase.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResultMetrics({ metrics }: { metrics: CaseResultMetric[] }) {
  return (
    <section
      className="bg-rga-cream-light px-4 sm:px-6 md:px-10"
      style={{ paddingBottom: "clamp(72px,12vh,140px)" }}
    >
      <div
        className="mx-auto grid w-full max-w-[1000px] gap-10 md:gap-16"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}
      >
        {metrics.map((metric, i) => (
          <Reveal key={i}>
            <div
              className="font-rga-display font-semibold"
              style={{
                fontSize: "clamp(52px,7vw,92px)",
                lineHeight: 0.95,
                letterSpacing: "-0.01em",
                color: metric.color === "navy" ? "#0F1A2E" : "#B8220E",
              }}
            >
              {metric.value}
            </div>
            <div className="mt-3.5 max-w-[24ch] text-[14px] leading-[1.5] text-rga-navy-mid">
              {metric.label}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Cta({ t }: { t: Dictionary }) {
  return (
    <section
      className="border-t border-rga-border bg-rga-cream-light"
      style={{ padding: "clamp(80px,14vh,160px) clamp(16px,4vw,40px)" }}
    >
      <div className="mx-auto w-full max-w-[1000px]">
        <Reveal className="mb-6">
          <Eyebrow>{t.case.ctaEyebrow}</Eyebrow>
        </Reveal>
        <h2
          className="m-0 max-w-[18ch] font-rga-display font-semibold text-rga-navy"
          style={{ fontSize: "clamp(34px,5vw,72px)", lineHeight: 1.05, letterSpacing: "-0.015em" }}
        >
          <Reveal>
            <span className="inline-block">{t.case.ctaTitle}</span>
          </Reveal>
        </h2>
        <Reveal className="mt-6">
          <p
            className="m-0 max-w-[46ch] text-rga-navy-mid"
            style={{ fontSize: "clamp(16px,1.5vw,20px)", lineHeight: 1.6 }}
          >
            {t.case.ctaLead}
          </p>
        </Reveal>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button
            variant="primary"
            data-cursor-link="1"
            href="mailto:rodrigoanselmodasilva@gmail.com?subject=Contato%20pelo%20portf%C3%B3lio"
          >
            {t.case.ctaEmail}
          </Button>
          <Button variant="secondary" data-cursor-link="1" href="https://wa.me/5548991304511">
            {t.case.ctaWhatsapp}
          </Button>
        </div>
      </div>
    </section>
  );
}

function NextCaseStrip({ lang, next, label }: { lang: string; next: CaseData; label: string }) {
  const navigateWithWipe = useRgaNavigate();
  const router = useRouter();

  return (
    <a
      href={`/${lang}/cases/${next.slug}`}
      data-cursor-link="1"
      className="group block bg-rga-navy text-rga-cream no-underline"
      style={{ padding: "clamp(28px,5vh,48px) clamp(16px,4vw,40px)" }}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigateWithWipe(() =>
          router.navigate({ to: "/$lang/cases/$slug", params: { lang, slug: next.slug } }),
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
              style={{ fontSize: "clamp(26px,3.4vw,44px)", lineHeight: 1, letterSpacing: "-0.01em" }}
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

function PageFooter({ t, lang }: { t: Dictionary; lang: string }) {
  const navigateWithWipe = useRgaNavigate();
  const router = useRouter();

  return (
    <footer className="border-t border-rga-cream/[14%] bg-rga-navy" style={{ padding: "30px clamp(16px,4vw,40px)" }}>
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-5">
        <a
          href={`/${lang}`}
          data-cursor-link="1"
          className="font-rga-display font-semibold text-rga-cream no-underline"
          style={{ fontSize: 18 }}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
            e.preventDefault();
            navigateWithWipe(() => router.navigate({ to: "/$lang", params: { lang } }));
          }}
        >
          Rodrigo Anselmo
        </a>
        <span className="text-[12px] uppercase tracking-[0.12em] text-rga-cream opacity-50">
          {t.case.footerLine}
        </span>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Verify types**

Run: `npx tsc --noEmit`
Expected: exit 0.

- [ ] **Step 3: Verify lint**

Run: `npm run lint`
Expected: exit 0.

- [ ] **Step 4: Manual smoke test**

Run: `npm run dev`
Visit `http://localhost:5173/portfolio/pt/cases/cliente` (adjust port/base path if the terminal
output differs) and confirm the page renders without console errors: navy meta bar, cream
narrative sections with blood accent borders, next-case strip at the bottom, custom cursor
follows the mouse, and the page wipes on load.

- [ ] **Step 5: Commit**

```bash
git add src/routes/\$lang/cases/\$slug.tsx
git commit -m "feat: rebuild case-detail page to match Case Template.dc.html"
```

---

### Task 10: Full verification pass

**Files:** none (verification only)

- [ ] **Step 1: Type-check and lint the whole project**

Run: `npx tsc --noEmit && npm run lint`
Expected: both exit 0.

- [ ] **Step 2: Production build**

Run: `npm run build`
Expected: exit 0, `dist/` produced with no errors.

- [ ] **Step 3: Manual QA across all cases and locales**

Run: `npm run preview` and visit each of:
- `/portfolio/pt/cases/georgiapro`, `/portfolio/pt/cases/cliente`, `/portfolio/pt/cases/aion-solution`, `/portfolio/pt/cases/eadtech`
- Same 4 slugs under `/portfolio/en/...` and `/portfolio/es/...`

For each, confirm: cover title/summary render, meta bar shows Client/Role/Year (Platform
column absent, since no case sets it), narrative sections render with the correct number of
beats for that case (5 or 6, matching its data file), no Processo/Resultado-numbers blocks
appear (none of the 4 cases populate those fields yet), next-case strip points at the correct
next slug (wrapping from the last case back to the first), and the language switcher swaps
locale without a full page reload.

- [ ] **Step 4: Reduced-motion check**

In the browser devtools, enable "Emulate CSS prefers-reduced-motion: reduce" (Chrome: Rendering
tab) and reload a case page. Confirm: no wipe overlay, no custom cursor (native cursor visible),
text/images appear immediately without the translateY/clip-path reveal animation.

- [ ] **Step 5: Keyboard/accessibility spot check**

Tab through a case page. Confirm focus reaches the back link, language switcher, CTA buttons,
and next-case link, and that Page Down / Space / arrow-key scrolling works natively (no
wheel-hijacking exists in this build, so this should just work).

- [ ] **Step 6: Commit (if any fixes were needed)**

If Steps 1–5 required changes, commit them individually with a message describing the fix. If
everything passed with no changes, there is nothing to commit for this task.

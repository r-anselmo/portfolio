# Home Page Redesign — Design (Sub-project 2 of 2)

## Context

This is the second and final sub-project of the total UI refactor toward the Claude Design
"Marinho & Sangue" (Navy & Blood) system, following the case-detail page redesign
(`docs/superpowers/specs/2026-07-05-case-template-redesign-design.md`). This spec covers
rebuilding `src/routes/$lang/index.tsx` (the home page) to match
`Claude Design/rodrigo-growth-designer/project/Rodrigo Anselmo v2.dc.html` in the repo.

Unlike the case template — a blank template with bracket placeholders — this prototype is
fully authored: real bio copy, real service descriptions, a real (if incomplete) case list.
It is also structurally very different from the current home page, not a re-skin: new sections
(Diferencial, Serviços), a different section order and nav, and several new interaction
patterns (loader, word-rotator, horizontal-scroll-hijacked Process section, magnetic button,
mouse-parallax backgrounds, hover-following case preview, mobile menu overlay, contact form).

## Decisions already made with the user

- **Case list**: the prototype names 3 cases (Licitacoes, EMS, MoodBe); EMS and MoodBe don't exist
  in this site's data at all, and the site's other 3 real cases (georgiapro, aion-solution,
  eadtech) aren't in the prototype. Resolved: use the 4 real existing cases from
  `src/data/cases`, in their existing order (georgiapro, licitacoes, aion-solution, eadtech), with
  no invented content. All 4 already have `cover.png` in `public/cases/<slug>/`, reused
  directly for the hover-following preview panel.
- **Pacing**: build this as one spec and one implementation plan, executed in one session —
  same approach as the case page, just a larger task list.
- **Wheel-hijacked smooth scroll**: the prototype has its own `initSmoothScroll` (identical
  wheel-interception pattern to the case template's, which was explicitly dropped there for
  accessibility reasons). Dropped here too, for the same reason and for consistency. Anchor-link
  navigation (nav clicks) uses the site's existing global `scroll-behavior: smooth` (already in
  `styles.css`) instead of JS wheel interception.
- **i18n/old-system cleanup**: once this ships, nothing will use the old `Dictionary` keys
  (`story`, `method`, `projects.eyebrow/title`, `principles`, old `hero`/`contact` fields,
  `topMeta`, `nav.sections`) or the old `navy`/`bronze`/`ivory` tokens and
  `Monolith`/`MonolithNav`/`LivingBackground` components. This spec builds the new page with
  its own new dictionary keys; deleting the old keys/components is a separate, quick follow-up
  cleanup pass after this ships and is verified working — not bundled into this already-large
  effort.

## Non-goals

- No invented biographical, service, or case-outcome content. Every string in the design file
  is real, authored copy and is used as-is (translated to Spanish by the same process used for
  the case page's new strings, since the source prototype has no ES text).
- No deletion of old tokens/components in this pass (see above).
- No backend for the contact form — mailto-based submission, matching the prototype exactly.

## Architecture

### Reused from the case-page work (no changes)

- `RgaChrome` (`src/components/rga/RgaChrome.tsx`) — mounts on this page too, for the custom
  cursor, scroll-% readout, and `useRgaNavigate()`-driven wipe transition when a Cases-section
  link navigates to a real case-detail page.
- `Reveal` / `ImageReveal` — reused as-is for scroll-in text/image animations throughout.
- `rga-*` design tokens and the `Eyebrow`/`AccentLine`/`Tag`/`Button`/`Card` primitives.

### New reusable hooks — `src/components/rga/hooks/`

- **`useWordRotator(words: string[])`** — cycles the hero's rotating word
  (designer/estrategista/sonhador/humano) on a 2200ms interval with the prototype's
  slide-up-and-fade transition; renders the first word statically with no interval under
  `prefers-reduced-motion`.
- **`useMagnetic<T extends HTMLElement>()`** — cursor-attraction effect for the contact
  submit button; returns a ref. No-ops under `(hover: hover) and (pointer: fine)` failing or
  reduced-motion.
- **`useParallaxFloat<T extends HTMLElement>(strength: number)`** — mouse-driven parallax for
  background decoration (the totem SVG in Manifesto, the bio photo in Diferencial). Built on
  Framer Motion's `useMotionValue` + `useSpring` (already a project dependency, already used by
  the current Hero/Story sections for scroll-driven motion) rather than a hand-rolled
  `requestAnimationFrame` loop — less code, and avoids reintroducing the class of timing bug
  just fixed in `useScrollReveal`/`useImageReveal`. No-ops on coarse pointers/reduced-motion.
- **`useHorizontalScroll<T extends HTMLElement>()`** — drives the Process section's
  sticky-and-translate horizontal scroll track. Built on Framer Motion's `useScroll` +
  `useTransform` (same pattern the current `Story` component already uses for its sticky
  scroll-driven timeline), not hand-rolled scroll math. Falls back to a static vertical stack
  (no sticky, no transform) on mobile (`useIsMobile()`), reduced-motion, or coarse pointers —
  porting the prototype's own `flat` fallback condition.

### Reused, not rebuilt

- **Services accordion**: uses the project's existing `src/components/ui/accordion.tsx`
  (Radix-based, already a dependency, already accessible/keyboard-navigable) restyled with
  `rga-*` tokens, instead of porting the prototype's hand-rolled vanilla height-animation JS.

### New, page-specific pieces — one file per section

Given this page has far more distinct sections than the case page (which stayed a single
~600-line file), sections split into `src/routes/$lang/-components/`:

- `HomeLoader.tsx` — the counting-percentage (0→100 over 1500ms, eased) intro overlay with the
  totem logo mark. Distinct from `RgaChrome`'s simple text wipe (used when navigating *away* to
  a case page) — this is the richer *entry* animation for the home page specifically. Skips
  straight to hidden under reduced-motion.
- `HomeNav.tsx` — fixed header (logo, 5 nav links, lang toggle, mobile menu button).
- `MobileMenu.tsx` — full-screen nav overlay toggled by the header's menu button.
- `Hero.tsx` — eyebrow, headline with `useWordRotator`, lead paragraph, location line.
- `Manifesto.tsx` — navy section, pull-quote statement, `useParallaxFloat`-driven totem SVG
  background.
- `Cases.tsx` — the 4-case list with hover-following preview panel (a small local
  cursor-follow-lerp effect, same technique as `useCustomCursor` but page-specific enough not
  to warrant a new shared primitive yet).
- `Diferencial.tsx` — split bio/photo section, `useParallaxFloat`-driven photo, diagonal
  clip-path layout.
- `Process.tsx` — the 4-step horizontal-scroll section via `useHorizontalScroll`.
- `Servicos.tsx` — the 4-service accordion via `components/ui/accordion.tsx`.
- `Sobre.tsx` — About prose + photo, two-column.
- `Contato.tsx` — contact links, mailto-submission form via `useMagnetic`, footer.

`src/routes/$lang/index.tsx` becomes a thin composition of these, mirroring how
`$lang/cases/$slug.tsx` composes its section functions — just split across files instead of
kept in one, given the section count.

### Data model

No changes needed. `cases`/`localizeCase` from `src/data/cases` are reused directly; no new
optional fields required (the Cases section only needs `n`, `title`, `roles`, `cover`, `slug` —
all already present).

### i18n

New `Dictionary` sections added (not replacing old ones yet, per the cleanup decision above):
`homeNav` (5 links + menu open/close labels), `hero` gets new fields alongside old ones
(rotator words, lead, location line) — **note:** since `hero` already exists with different
fields (`titleItalic`, `titleHighlight`, `cta`), the new home page will use a **new** top-level
key `heroV2` to avoid ambiguous overloading of the old `hero` shape; same treatment for
`contact` → `contatoV2`. New sections: `manifesto`, `casesV2` (eyebrow/label; the case content
itself comes from `CaseData`, not the dictionary), `diferencial`, `process` (eyebrow + 4 steps),
`servicos` (eyebrow + 4 services), `sobre`, `footerV2`.

## Testing

Same as the case-page spec: no test runner in this repo. Verification is `tsc --noEmit`,
targeted `eslint`, `npm run build`, and — given the case-page work found a real production bug
that automated checks alone missed — a mandatory real-browser Playwright screenshot pass across
normal motion and `prefers-reduced-motion`, at minimum for the Hero/Manifesto/Cases/Process
sections where the new scroll/mouse-driven hooks live.

## Follow-up (not this spec)

A final cleanup pass: delete the old `Dictionary` keys/dictionaries entries, the old
`navy`/`bronze`/`ivory` tokens in `styles.css`, and the now-fully-unused
`Monolith`/`MonolithNav`/`LivingBackground`/`MobileNav` components, once this page has shipped
and been verified.

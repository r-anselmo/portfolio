# Rodrigo Anselmo — Design System

**Marinho & Sangue. História extraordinária.**

The personal brand system for **Rodrigo Anselmo**, Growth Designer (ex-lawyer). Built for two surfaces: the personal portfolio **site** and **Instagram / social content**. This system is the technical pair of the Brand Brain — the Brain says *what* and *why*; this says *how*, in tokens and rules that don't ask for interpretation.

> Rodrigo Anselmo cria experiências que movem mercados — unindo a velocidade da IA com julgamento humano para empresas que não podem errar a direção.

## Sources
- `uploads/Rodrigo_Anselmo_Brand_Brain.docx` — Positioning, Voice, Visual Identity, Story (the four pillars).
- `uploads/Rodrigo_Anselmo_Design_System.docx` — color/type/spacing tokens, components, motion, iconography, imagery, do & don't, delivery checklist.

No codebase or Figma was provided; both docs are exhaustive and prescriptive, and are the ground truth for every value here.

---

## CONTENT FUNDAMENTALS — how the copy is written
The voice was trained on tension: law and design, speed and depth, business impact and human impact. It mediates — and mediators don't speak from one side only.

- **Language:** Brazilian Portuguese. First person ("Trabalho para produtos que…"), addresses the reader directly when needed, never corporate-plural.
- **Conviction, not caution.** When something is wrong, it says so. When a profession died, it declares the death — no nostalgia, no drama. This is respect for the reader's time, not arrogance.
- **Three-beat rhythm:** **Fact → Meaning → Larger impact.** Short paragraphs when declaring; longer when building an argument. Never mixed.
- **Pattern to follow:** strong statement → evidence/example → consequence or invitation. **Pattern to avoid:** soft intro → development with no position → generic conclusion.
- **Length rule:** a post/caption/thread-opener is **max two sentences**. The second is a *consequence* of the first, never an explanation. If you need three, the first is weak.
- **Five tone attributes:** Direct without being dry · Convicted without being dogmatic · Expansive without being scattered · Empathetic without being condescending · Provocative without being aggressive.
- **No emoji.** Cultural references (history, cinema, RPG, built worlds) appear as *structural analogies*, never ornament.
- **Vocabulary in:** impacto · direção · velocidade com sentido · mediação · ruptura de categoria · comportamento · evidência · escala · o quase perfeito · experiência que permanece.
- **Words Rodrigo never uses:** sinergia · entregar valor · jornada do usuário (as empty cliché) · inovar (loose) · disruptivo (no context) · engajar (as an end) · solução robusta · conteúdo relevante · no final do dia · pensando fora da caixa. And never *"clean"* as a compliment.

**Voice example.** ❌ "A IA está transformando o mercado de design e abrindo novas oportunidades." → ✓ "A IA não abriu oportunidades para designers. Fechou as antigas e criou uma mais difícil: saber se o que você gerou resolve alguma coisa de verdade."

---

## VISUAL FOUNDATIONS
**Palette — Marinho & Sangue (Navy & Blood).** Five values, each with a job, none interchangeable: Navy `#0F1A2E` (backgrounds, authority, anchor), Navy Mid `#1E3050` (cards/layers over navy), **Blood `#B8220E`** (the single accent — CTAs, declarations, urgency), Cream `#EDE8DC` (text on dark, content surfaces), Cream Light `#F8F5EF` (page background, breathing room). **Blood appears once per composition, maximum** — that's what gives it weight. Never blood-on-navy (2.4:1, fails). Pure white `#FFFFFF` never appears on any primary surface.

**Type.** Display = **Cormorant Garamond** (700 hero/headlines, 600 subheads; *never below 24px*; commands the space or doesn't enter). Body = **DM Sans** (400 body, 500 labels/UI; *never 700*; 16–18px, line-height ≥1.65, max 65 characters per line). Editorial accent = **Cormorant Garamond Italic** — not a third font, a third expression of the display; reserved for quotes, the moment the voice slows down. Never more than two weights of one family per composition. Labels are allcaps with 0.12–0.20em tracking; display is never tracked.

**Spacing & grid.** Base 8px — every value is a multiple of 8; odd values do not exist. Scale: 4 / 8 / 16 / 24 / 40 / 64 / 96. Content never touches the edge (min 10% lateral padding). Hero sections get 96px vertical; regular sections 64px. Desktop is a 12-col grid, 32px gutter, 1280–1440px max.

**Backgrounds & imagery.** No gradients, ever. No textures or patterns. Surfaces are flat navy or flat cream. Photography (when present): cool-to-neutral temperatures, high contrast, no oversaturation, no vintage warm filters; asymmetric composition, subject never centered by default; B&W allowed (raises authority) but high-contrast, not soft; navy overlay 40–60% if needed; allowed ratios only (1:1, 16:9, 4:5, 3:2). No rounded corners on photos, no decorative collages.

**Shape, borders, cards.** **Border-radius is 0 everywhere** — containers, buttons, tags, cards. Cards: *default* = cream-light + 1px border `#D4CFC6`, 32px padding; *dark* = navy, cream text, no border (the "negative block"); *featured* = cream with a 2px blood top edge only. **No shadows** — the system has no shadow elevation; separation comes from color contrast and the accent line, not depth.

**The recurring motifs.** (1) *The accent line* — a thin blood line, 1.5px digital / 2px social, horizontal (section separator) or vertical (quote border). Structural, never decorative, max once per visible section. (2) *The negative block* — cream text on deep navy, for thumbnails, covers, declaration moments; the visual equivalent of speaking slower. (3) *Space as declaration* — one phrase, one idea, lots of space around it; empty space communicates confidence.

**Composition.** Asymmetry with an anchor — one dominant weight on one side, deliberate space on the other. Brutal hierarchy — one element commands, the rest serve; never two elements competing for the same visual weight. Texture comes from collision (navy + cream, large serif + small sans, full + empty), not ornament.

**Motion.** Orients, never entertains. Durations 150 / 250 / 400ms — nothing above 500ms in UI. Easing is `ease-out` (entrances `cubic-bezier(0,0,0.2,1)`); never linear, never bounce. No loops, no autoplay, no un-initiated movement. Respect `prefers-reduced-motion` (tokens collapse to 0ms).

**Hover & press.** Hover: primary button darkens blood → `#9A1B0B`; secondary fills cream; ghost underlines; nav links go from 55%→100% opacity with a blood underline. No scaling, no shadows on hover. Transparency/blur appears only on the sticky nav (navy at 92% + 8px blur) — nowhere else.

**Never:** gradients · heavily rounded containers · decorative icons, emoji or cute illustrations · pastel palette or anything suggesting lightness as personality · centered/symmetric layout as default · pure white surfaces · Poppins/Nunito/Montserrat · blood as decoration · "clean" as a compliment.

---

## ICONOGRAPHY
This system uses icons **with restraint — a decorative icon does not exist here.**
- **Library:** **Phosphor Icons** (Regular / Thin weight) is the recommended base; **Lucide** is the approved alternative. Reason: thin lines, no excessive rounding, consistent with the aesthetic. Neither was bundled with the source, so consumers should link the chosen set from its CDN (e.g. `@phosphor-icons/web` or `lucide`); if you substitute, keep the same thin, unrounded stroke and flag it.
- **Rules:** an icon appears only when it replaces a word the user must recognize instantly (navigation, UI actions). Never a decorative icon in a headline or content card. Sizes: 16px (inline with text), 20px (standalone UI), 24px (max, navigation). Color always inherits from parent text — **never blood on an isolated icon.** Social icons only when they link directly, never as section decoration.
- **No emoji, no unicode glyphs as icons.** The brand uses none. (The specimen `✓ / ✗` marks in the Do & Don't card are documentation, not product UI.)
- The brand mark is the **totem emblem** — a vertical spear/rocket figure split navy + blood, in a circular badge. Three surface variants live in `assets/`: `logo-dark.png` (navy circle, for light surfaces), `logo-light.png` (cream circle, for navy surfaces), `logo-red.png` (blood circle, for declaration moments). It pairs with the **Rodrigo Anselmo** wordmark in Cormorant 700. See the Brand → Logo and Wordmark cards.

---

## INDEX — what's in this system
**Root**
- `styles.css` — the single entry point consumers link. `@import` manifest only.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `motion.css`, `fonts.css` (Google Fonts: Cormorant Garamond + DM Sans).
- `readme.md` — this file.
- `SKILL.md` — Agent-Skill manifest for download/use in Claude Code.

**Components** (`components/`, namespace `window.RodrigoAnselmoDesignSystem_df04b1`)
- `core/` — **Button** (primary/secondary/ghost), **Tag** (navy/blood/outline), **Card** (default/dark/featured), **AccentLine**, **Eyebrow**.
- `editorial/` — **Quote** (italic pull-quote with blood rule).
- `social/` — **PostCard** (square Instagram template, navy/blood/cream modes).

**Foundations** (`foundations/`) — specimen cards for the Design System tab: Colors (primary, state, pairings), Type (display, body, editorial), Spacing (scale, shape), Brand (logo, wordmark, negative block, do & don't).

**Assets** (`assets/`) — the totem logo in three surface variants (`logo-dark.png`, `logo-light.png`, `logo-red.png`), 1080×1080 transparent PNG.

**UI Kits** (`ui_kits/`)
- `portfolio/` — the personal site: hero, case grid, case-study detail, story, contact. Interactive (`index.html`).
- `social/` — Instagram profile grid + post viewer (`index.html`).

---
*Brand Brain + Design System — travados. Pronto para implementação.*

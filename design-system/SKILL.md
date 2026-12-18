---
name: nilesh-anand-design-system
description: Complete design system extracted 1:1 from nileshanand.in, a calm, editorial "résumé-as-product" portfolio. A Notion-inspired content layer (white canvas, semantic colored tags, yellow text highlights, Inter typography, soft shadows, 16px cards) sitting on a warm-cream editorial chrome, with a full deep-navy dark theme. Use when building or reviewing a personal portfolio, résumé site, case-study page, or any clean product-designer UI that should match this look and feel. Covers color tokens, typography scale, spacing, radii, shadows, and component recipes (buttons, chips/tags, cards, highlight marks, eyebrow labels, chat-input, sticky header).
---

# Nilesh Anand Design System

A faithful, production-ready replica of the visual language at **nileshanand.in**: the personal portfolio of a senior product designer. The site reads like a calm, confident document: an off-white editorial page that frames a crisp white "app card," Notion-style colored tags for scannability, and a single warm highlight color that marks the one thing that matters in each sentence.

## The one-paragraph brief

Think **"a beautifully typeset résumé rendered as a product."** Everything is quiet so the *content* and the *metrics* speak. There is exactly one expressive move per block, a yellow highlight behind a key phrase, or a colored chip labeling a domain (B2B / B2C / role). The page uses Inter throughout, generous line-height, hairline borders instead of heavy dividers, and shadows so soft they read as "lifted paper," never "drop shadow." Color is semantic, not decorative: peach = B2B, mint = B2C, lavender = role, blue = links, yellow = emphasis.

## Design principles (follow these, in order)

1. **One emphasis per thought.** Each sentence or stat gets at most one highlight or one colored chip. If everything is emphasized, nothing is. The yellow `<mark>` highlight is the signature move, use it on the single most important phrase ("**0-to-1 AI products**", "**under 2 min**").
2. **Semantic color only.** Never pick a tag color for looks. Peach means B2B, mint means B2C, lavender means a role/title, sky means a neutral metric, gray means a plain attribute. Links are always `--link` blue.
3. **Hairlines over fills.** Separate sections with 1px `--hairline` (#e5e3df) borders and whitespace, not background blocks or heavy rules.
4. **Lifted paper, not shadows.** Cards use the soft two-layer `--sh-2` shadow. Never use dark, tight, or colored shadows in the content layer.
5. **Metrics are the hero.** Numbers ("36%", "150K+", "6 months") are bolded in-line and often highlighted. The whole system exists to make quantified impact scannable.
6. **Warm chrome, white content.** The page frame (header, outer background) is warm cream `#f4f2ec`; the content lives on white cards. This two-layer contrast is what makes it feel like a document in a reader, not a flat web page.
7. **Calm motion.** Transitions use `--e-out` `cubic-bezier(.16,1,.3,1)` at ~160–240ms. Reveal-on-scroll is subtle (fade + 8px rise). Respect `prefers-reduced-motion`.
8. **No em dashes.** Never use the em dash character (`—`) anywhere: not in copy, headings, captions, code comments, alt text, or meta tags. Rewrite every pause with the right mark instead. Use a period for two complete thoughts, a comma for a brief aside, a colon to introduce a definition or list, parentheses for a true parenthetical, or a middle dot (` · `) for inline separators (dates, breadcrumbs, captions). This keeps the prose calm and human and avoids the em-dash "AI tell." En dashes in numeric ranges (`38–68px`, `160–240ms`) are fine.

## Writing & copy voice

The copy is as much a part of this system as the color. Match the tone of the source: calm, confident, plain-spoken, and metric-led.

- **No em dashes (`—`), ever.** See principle 8. Replace with period / comma / colon / parentheses / middle dot as the grammar requires. When you generate or edit any text for a page built on this system, scan it for `—` before you ship and rewrite each one.
- **Short sentences.** One idea per sentence. Let the whitespace and hairlines do the separating that an em dash would otherwise do.
- **Lead with the number.** Put the quantified outcome first and bold it. "Automated 99.97% of reconciliation," not "reconciliation was largely automated."
- **Middle dot for meta.** Use ` · ` to join kickers, dates, and breadcrumbs (e.g. "PRODUCT MANAGEMENT · CASE STUDY · 2023"), never a dash.
- **Sentence case** for headings and buttons; UPPERCASE only for the small eyebrow labels.

## Page templates

- **Case study page**: the full layout (sticky two-group left nav + left-aligned editorial hero + Role/Company/Scope/Timeline row + sectioned content). Spec in `references/case-study-template.md`; paste-ready CSS in `references/case-study.css`. **Use this for every new case study.** Live examples: `/razorpay/product-manager/recon`, `/internshala/product-manager/monetisation`.
- **Homepage**: warm hero card + numbered-pill "Selected work" filter with horizontal feature cards. (See the live `index.html`.)

## Quick start

1. Copy `references/tokens.css` into your project and `@import` or paste it at the top of your stylesheet. It defines every color, type size, space, radius, and shadow as a CSS custom property, including the `html.dark` overrides.
2. Set the page up as two layers: `body { background: var(--canvas-warm); }` for the chrome, white `.card` surfaces for content.
3. Load fonts: **Inter** (400–700) for everything, **Inter Tight** (500–700) for large display headings, **DM Mono** (400/500) for timestamps and small code/meta. Self-host woff2 or use Google Fonts.
4. Build components from `references/components.md`, copy the recipe, keep the token names.

## Core tokens at a glance

The full, authoritative set lives in `references/tokens.css`. The essentials:

| Role | Light | Dark |
|------|-------|------|
| Canvas (content) | `#ffffff` | `#070f24` |
| Surface (secondary) | `#f6f5f4` | `#0a1530` |
| Chrome / page bg | `#f4f2ec` | `#070f24` |
| Ink (primary text) | `#1a1a1a` | `#ffffff` |
| Charcoal (headings) | `#37352f` | `#ede9e4` |
| Slate (body) | `#5d5b54` | `#bbb8b1` |
| Steel (muted/labels) | `#787671` | `#a4a097` |
| Stone (faint) | `#a4a097` | `#83817b` |
| Hairline | `#e5e3df` | `#1a2a52` |
| Link / accent | `#0075de` | `#4da3ff` |
| Warm accent (chrome) | `#9a4b1b` | `#dd5b00` |

**Semantic tag pairs** (background tint / text):

| Meaning | Tint (bg) | Text | Dark tint |
|---------|-----------|------|-----------|
| B2B (peach) | `#ffe8d4` | `#793400` | `#5b2700` |
| B2C (mint) | `#d9f3e1` | `#1a5c2b` | `#123f1d` |
| Role (lavender) | `#e6e0f5` | `#391c57` | `#391c57` |
| Metric (sky) | `#dcecfa` | `#0b5394` | `#073863` |
| Emphasis (yellow) | `#fef7d6` | `#956400` | `#4c300f` |
| Alt (rose) | `#fde0ec` | `#601c41` | n/a |
| Neutral (gray) | `#f0eeec` | `#37352f` | `#1a2a52` |
| Status (green dot) | n/a | `#1aae39` | `#1aae39` |

## Typography

- **Family:** `"Inter", -apple-system, system-ui, "Segoe UI", Helvetica, sans-serif` for body and most headings; `"Inter Tight"` for large display; `"DM Mono"` for meta/timestamps.
- **Display H1:** fluid `clamp(2.375rem, 1.4rem + 3.6vw, 4.25rem)` (38→68px), weight 600, line-height ~1.05–1.3, tracking `-0.035em` on the warm/editorial pages (and `0` inside the Notion content layer, see note below).
- **Section titles (H2/H3):** `clamp(1.75rem, 1.2rem + 1.9vw, 2.5rem)`, weight 700.
- **Body:** 16px / line-height 1.55 (24.8px), weight 400, color `--slate`.
- **Eyebrow label:** 12px, weight 600, `letter-spacing: 0.08em`, `text-transform: uppercase`, color `--steel`. (The "SELECTED WORK", "EXPERIENCE" kickers.)
- **Tags/chips:** 14px, weight 600.
- **Mono meta:** 12px, `letter-spacing: 0.02em`.

> **Tracking note:** the site runs two tracking regimes. The editorial/chrome layer uses tight negative tracking (`--tr-d1: -0.035em` … `--tr-body: -0.006em`). The Notion "hp" content layer resets all tracking to `0` for a flatter, document-like feel. Match whichever layer you're in, see `references/tokens.css`.

## Spacing, radii, shadows

- **Space scale:** 8 / 16 / 24 / 32 / 48 / 64 / 88 px (`--sp-1`…`--sp-7`). Section rhythm ~56px, section heads ~48px. Max content width `1240px`, gutter `40px`.
- **Radii:** card `16px`, media/inner `12px`, chip & button `8px`, highlight mark `4px`, pill `999px`, icon buttons `50%`.
- **Shadows:** `--sh-2: 0 4px 12px rgba(15,15,15,.08)` (cards), `--sh-3: 0 24px 48px -8px rgba(15,15,15,.2)` (lifted/hover). Dark mode swaps to `rgba(0,0,0,.45–.7)`.

## Signature components (details in `references/components.md`)

- **Highlight mark**: yellow gradient behind one key phrase in a heading or sentence.
- **Semantic chip**: small colored pill labeling B2B / B2C / role / metric.
- **Primary / secondary / icon buttons**: dark-fill, hairline-outline, and circular icon variants.
- **Content card**: white, 16px radius, hairline border, soft shadow; the fundamental container.
- **Eyebrow + display heading**: the uppercase kicker above every big title.
- **Hero**: soft-blue `#c9dff0` panel with a floating white card and a bottom fade-to-canvas gradient.
- **Sticky header**: translucent cream, `backdrop-filter: saturate(1.4) blur(12px)`, hairline bottom border, with tabbed nav.
- **Chat/ask input**: rounded input with mic + send icons (the "ask me anything" panel).
- **Status line**: green dot + "Based in / Open to roles".

## Dark mode

Triggered by `html.dark`. The palette flips to a **deep navy** canvas (`#070f24`) with a slightly lighter surface (`#0a1530`), white ink, navy hairlines (`#1a2a52` / `#2b3d6b`), a brighter link blue (`#4da3ff`), and a hotter warm accent (`#dd5b00`). Tag tints become dark, saturated backs with light text. All overrides are in `references/tokens.css`.

## Accessibility & correctness

- Body text (`--slate` on white) and all tag text/tint pairs meet WCAG AA. Keep them paired, don't put `--steel` on white for anything smaller than 14px bold.
- Always provide a visible focus ring (use a 2px `--link` outline with 2px offset).
- The highlight `<mark>` is decorative emphasis; keep the semantic meaning in the text itself.
- Honor `prefers-reduced-motion: reduce`, disable reveals and transitions.

See `references/tokens.css` for the complete copy-paste token file and `references/components.md` for ready-to-use HTML+CSS recipes of every component.

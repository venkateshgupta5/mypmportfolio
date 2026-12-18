# Case study page template

The layout every case-study page uses (modeled on nileshanand.in/work/*). Live
examples: `/razorpay/product-manager/recon`, `/internshala/product-manager/monetisation`.
Pages are self-contained HTML that embed `tokens.css` inline, default to light
mode, and contain **no em dashes** (see principle 8).

## Page skeleton

```html
<header class="site-head"> brand · (tabs, hidden on desktop) · theme toggle · "Read the doc ↗" </header>
<main id="top">
  <div class="layout">                 <!-- grid: 200px TOC | content -->
    <aside class="toc">…two-group nav…</aside>
    <div class="layout__main">
      <header class="cshero" id="overview">…editorial hero…</header>
      <section class="section wrap" id="…">…</section>   <!-- repeated -->
    </div>
  </div>
</main>
<footer>…</footer>
```

- **Layout**: `.layout` is a `200px minmax(0,1fr)` grid, max-width 1240, centered.
  Below 980px it collapses to one column and the TOC hides (the header `.tab`s show
  on tablet, 761–980px).
- **No blue hero card** on case studies (that's the *homepage* hero). Case studies
  use the left-aligned `.cshero` instead. No stat band.

## Left nav: two groups (`.toc`)

Sticky (`top:84px`). Two groups, each a `.toc__list` with a 1px left hairline:

1. **"In 60 seconds"** (`.toc__h` bold header): a numbered quick-read. Each item is
   `a.toc__num` = `[number] [bold title + muted subline]`, linking to the key sections.
2. **"Full story"** (`.toc__label` uppercase): every section as plain `a.toc__plain` links.

```html
<aside class="toc" aria-label="On this page">
  <div class="toc__group">
    <p class="toc__h">In 60 seconds</p>
    <div class="toc__list">
      <a class="toc__num" href="#results"><span class="n">1</span><span class="t">Results<span class="s">99.97% automated, 12 to 4 people</span></span></a>
      …
    </div>
  </div>
  <div class="toc__group">
    <p class="toc__label">Full story</p>
    <div class="toc__list">
      <a class="toc__plain" href="#overview">Overview</a>
      …
    </div>
  </div>
</aside>
```

Active state (`.is-active`, accent left-border) is set by the scroll script, which
selects `.toc__list a, .tab`.

## Editorial hero (`.cshero`)

Left-aligned, on the warm page (no card). Order:
1. `a.backlink`: "← All work" (→ `/#work`)
2. `.cshero__meta`: one semantic `.chip` (B2B/B2C) + `<b>Company</b> · descriptor · descriptor`
3. `h1.cshero__title`: large display (`--fs-d1`), **plain** (no highlight), `max-width:18ch`
4. `p.cshero__metric`: the one headline metric, ~32px, with the key figure in a `.hl` yellow mark; rest in `--slate`
5. `p.cshero__lede`: one supporting sentence
6. `.hero-cta`: `btn--primary` "Read the doc ↗" + `btn--ghost` jump link
7. `dl.cshero__metarow`: 4 columns **Role / Company / Scope / Timeline** (`dt` uppercase label, `dd` value), with a top hairline

The signature split, straight from nileshanand: **the title is descriptive and plain;
the single punchy metric (with the highlight) lives on its own line below it.**

## Sections

Each section: `.section.wrap` with `p.kicker` (uppercase eyebrow) + `h2.display.display--3`,
then prose / `.blist` bullet lists / `.tbl-wrap` tables / `.callout` panels / `.fig` figures
(see `components.md`). Give every section a stable `id` that both TOC groups can target.

## CSS

The TOC and hero styles live in `case-study.css` (next to this file): paste that block
after `tokens.css` in a new case-study page, then fill in the skeleton above.

## Not yet templated (nileshanand extras, optional future work)
- Scroll **checkmarks** on visited "In 60 seconds" items
- A two-column hero with a **product recording/screenshot** on the right (needs real media)
- Collapsible **accordion** sections (e.g. failure states)
- A **"screens" gallery** of product shots
- The floating **"Ask"** widget

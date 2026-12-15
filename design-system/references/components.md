# Component Recipes: Nilesh Anand Design System

Every recipe below uses the custom properties from `tokens.css`. Copy the HTML +
CSS, keep the token names, and it will render identically in light and dark mode.
All measurements are taken 1:1 from nileshanand.in.

---

## 1. Highlight mark: the signature move

A yellow gradient behind the single most important phrase in a heading or
sentence. Inherits the surrounding font size and weight.

```html
<h1 class="display">I build <mark class="hl">0-to-1 AI products</mark> from
product strategy to shipped code.</h1>
```

```css
.hl {
  background: linear-gradient(var(--tint-yellow), var(--tint-yellow));
  background-repeat: no-repeat;
  color: inherit;
  border-radius: var(--r-mark);        /* 4px */
  padding: 0 .36em;                     /* ~5.76px at 16px */
  margin: 0 -.08em;                     /* pull back so text aligns */
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}
```

Rule: **one `.hl` per heading or sentence.** It marks the point, not the prose.

---

## 2. Semantic chips / tags

Small colored pills that label a domain or attribute. Color carries meaning, never choose it for looks.

```html
<span class="chip chip--b2b">B2B SaaS</span>
<span class="chip chip--b2c">B2C mobile</span>
<span class="chip chip--role">Senior Product Designer</span>
<span class="chip chip--sky">150K+ downloads</span>
<span class="chip chip--gray">4.7+ years</span>
```

```css
.chip {
  display: inline-flex;
  align-items: center;
  font: 600 var(--t-14)/1.2 var(--sans);
  padding: 4px 10px;
  border-radius: var(--r-tag);          /* 8px */
  white-space: nowrap;
}
.chip--b2b   { background: var(--tint-peach);    color: var(--b2b); }
.chip--b2c   { background: var(--tint-mint);     color: var(--b2c); }
.chip--role  { background: var(--tint-lavender); color: var(--role); }
.chip--sky   { background: var(--tint-sky);      color: var(--sky); }
.chip--yellow{ background: var(--tint-yellow);   color: var(--yellow); }
.chip--rose  { background: var(--tint-rose);     color: var(--rose); }
.chip--gray  { background: var(--tag-gray);      color: var(--charcoal); }
```

A compact inline variant (used beside running text) uses `padding: 3px 10px`.

---

## 3. Buttons

### Primary (dark fill)
```html
<a class="btn btn--primary" href="#work">See the work →</a>
```
```css
.btn {
  display: inline-flex; align-items: center; gap: 6px;
  font: 600 var(--t-14)/1 var(--sans);
  padding: 11px 16px;
  border-radius: var(--r-tag);          /* 8px */
  border: 1px solid transparent;
  cursor: pointer;
  transition: transform var(--dur-fast) var(--e-hover),
              box-shadow var(--dur-fast) var(--e-out),
              background var(--dur-fast) var(--e-out);
}
.btn--primary {
  background: var(--ink);               /* #1a1a1a content / #15140f chrome */
  color: var(--on-dark);
}
.btn--primary:hover { box-shadow: var(--sh-2); transform: translateY(-1px); }
```

### Secondary (hairline outline)
```html
<a class="btn btn--ghost" href="/resume.pdf">Resume (PDF) ↗</a>
```
```css
.btn--ghost {
  background: var(--canvas);
  color: var(--n-ink);
  border-color: var(--hairline);
}
.btn--ghost:hover { border-color: var(--hairline-strong); background: var(--n-surface); }
```

### Icon button (circular)
```css
.btn-icon {
  width: 40px; height: 40px;
  display: grid; place-items: center;
  border-radius: 50%;
  background: var(--canvas);
  color: var(--steel);
  border: 1px solid var(--hairline);
  box-shadow: var(--sh-2);
  transition: transform var(--dur-fast) var(--e-hover);
}
.btn-icon:hover { transform: translateY(-1px); color: var(--n-ink); }
```

---

## 4. Content card: the fundamental container

```html
<article class="card"> … </article>
```
```css
.card {
  background: var(--canvas);
  border: 1px solid var(--hairline);
  border-radius: var(--radius);         /* 16px */
  box-shadow: var(--sh-2);
  padding: var(--sp-4);                 /* 32px; use 24px on mobile */
}
.card--media { border-radius: var(--r-media); padding: 0; overflow: hidden; } /* for image/video cards */
.card:hover { box-shadow: var(--sh-3); }   /* optional lift on interactive cards */
```

Insets inside a card (quote, metric box) use `background: var(--n-surface)` and
`border-radius: var(--r-media)`.

---

## 5. Eyebrow label + display heading

The uppercase kicker that sits above every major section title.

```html
<header class="sec-head">
  <p class="eyebrow">Selected work · shipped products</p>
  <h2 class="display display--2">Shipped work across B2B SaaS and B2C mobile.</h2>
</header>
```
```css
.eyebrow {
  font: 600 var(--t-12)/1.2 var(--sans);
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--steel);
  margin: 0 0 12px;
}
.display {
  font-family: var(--ff-text);          /* Inter; use --ff-display for XL hero */
  color: var(--charcoal);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: var(--tr-d1);         /* 0 inside .content-layer */
  margin: 0;
}
.display--1 { font-size: var(--fs-d1); font-weight: 600; } /* hero H1 */
.display--2 { font-size: var(--fs-d2); font-weight: 700; } /* section H2 */
.display--3 { font-size: var(--fs-d3); font-weight: 700; }
```

---

## 6. Big metric number

```html
<p class="metric"><span class="metric__num">20 → <mark class="hl">under 2 min</mark></span>
  <span class="metric__label">to add one person</span></p>
```
```css
.metric__num   { font: 700 var(--fs-d3)/1.1 var(--sans); color: var(--charcoal); }
.metric__label { color: var(--slate); font-size: var(--t-16); }
```

---

## 7. Hero: soft-blue panel with floating white card

```html
<section class="hero">
  <div class="card hero__card"> … content … </div>
</section>
```
```css
.hero {
  position: relative;
  background: var(--hero-sky);          /* #c9dff0 */
  padding: var(--sp-6) var(--gutter);
  display: flex; justify-content: center;
}
/* fade the bottom of the hero into the page canvas */
.hero::after {
  content: ""; position: absolute; inset: auto 0 0 0; height: 45%;
  background: linear-gradient(180deg,
    transparent 55%,
    rgb(var(--hero-fade) / .3) 76%,
    rgb(var(--hero-fade) / .88) 91%,
    var(--canvas) 97%);
  pointer-events: none;
}
.hero__card { max-width: 980px; width: 100%; position: relative; z-index: 1; }
```

---

## 8. Sticky header with tabbed nav

```html
<header class="site-head">
  <a class="brand" href="/">Nilesh Anand</a>
  <nav class="tabs">
    <a class="tab is-active" href="#work">Work</a>
    <a class="tab" href="#experience">Experience</a>
    <a class="tab" href="#recs">Recommendations</a>
  </nav>
  <a class="btn btn--primary" href="/resume.pdf">Resume ↓</a>
</header>
```
```css
.site-head {
  position: sticky; top: 0; z-index: 50;
  display: flex; align-items: center; justify-content: space-between;
  gap: var(--sp-4);
  padding: 12px var(--gutter);
  background: color(srgb .9569 .949 .9255 / .9);  /* translucent cream */
  backdrop-filter: saturate(1.4) blur(12px);
  -webkit-backdrop-filter: saturate(1.4) blur(12px);
  border-bottom: 1px solid var(--line);           /* #dad6cb chrome hairline */
}
.brand { font-weight: 700; color: var(--ink); }
.tabs { display: flex; gap: var(--sp-4); }
.tab {
  font: 400 var(--t-14)/1 var(--sans);
  color: var(--mid);                              /* #4a4842 */
  padding: 8px 0;
  border-bottom: 2px solid transparent;
}
.tab.is-active { color: var(--ink); border-bottom-color: var(--ink); }
```

In dark mode swap the header background to `color(srgb .027 .059 .14 / .9)` (or
simply `rgba(7,15,36,.9)`).

---

## 9. Chat / "ask me anything" input

```html
<form class="ask">
  <input class="ask__field" placeholder="What's your biggest impact?">
  <button class="btn-icon ask__mic" aria-label="Voice">🎙</button>
  <button class="btn-icon ask__send" aria-label="Send">↑</button>
</form>
```
```css
.ask {
  display: flex; align-items: center; gap: var(--sp-1);
  background: var(--canvas);
  border: 1px solid var(--hairline);
  border-radius: var(--radius);         /* 16px rounded field */
  box-shadow: var(--sh-2);
  padding: 10px 10px 10px 18px;
}
.ask__field {
  flex: 1; border: 0; outline: 0; background: transparent;
  font: 400 var(--t-16)/1.4 var(--sans);
  color: var(--n-ink);
}
.ask__field::placeholder { color: var(--stone); }
```

Chat bubbles use `background: var(--n-surface)` with `border-radius: var(--radius)`
and a DM Mono timestamp (`font: 400 var(--t-12) var(--ff-mono); color: var(--steel)`).

---

## 10. Status line (availability)

```html
<p class="status"><span class="dot"></span> Based in 🇮🇳 · Open to remote roles or relocating</p>
```
```css
.status { display: flex; align-items: center; gap: 8px; color: var(--slate); font-size: var(--t-14); }
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--green); flex: none; }
```

---

## 11. In-text link / bold emphasis

Inside running copy, key facts are **bold ink** (not colored); only true
navigational links get `--link` blue.

```css
.prose strong { font-weight: 600; color: var(--n-ink); }   /* emphasize a metric */
.prose a      { color: var(--link); font-weight: 600; }    /* actual link */
.prose a:hover{ text-decoration: underline; }
```

---

## Layout skeleton

```css
.wrap { max-width: var(--maxw); margin-inline: auto; padding-inline: var(--gutter); }
.section { padding-block: var(--sec); }
.section + .section { border-top: 1px solid var(--hairline); }  /* hairline dividers */
```

## Do / Don't

- ✅ One highlight or one chip per thought.  ❌ A rainbow of chips on every line.
- ✅ Hairline borders + whitespace.          ❌ Heavy filled section bands.
- ✅ Soft `--sh-2` lifts.                     ❌ Dark/tight/colored shadows in content.
- ✅ Semantic color (peach=B2B …).           ❌ Decorative color choices.
- ✅ Bold the metric inline.                  ❌ Underline/italicize for emphasis.

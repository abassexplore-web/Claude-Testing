# Typography System — Nexus Design System

---

## 1. Typography Philosophy

Typography in Nexus is the **primary tool for establishing hierarchy, communicating brand, and enabling comprehension**. Good typography is invisible — users read the content, not the type.

Core commitments:
- **Legibility over style** — Body text is always optimized for readability
- **Systematic hierarchy** — Every level has a clear, unique role
- **Responsive by default** — Type scales fluidly across viewports
- **Accessible always** — Minimum body size is 14px; no color-only differentiation

---

## 2. Typefaces

### Primary: Inter

**Inter** is the primary typeface for all UI text. It is a variable font designed specifically for screen readability, with optical sizing for small text and excellent localization support.

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

/* Or self-hosted (recommended for enterprise) */
@font-face {
  font-family: 'Inter';
  src: url('/fonts/Inter-Variable.woff2') format('woff2-variations');
  font-weight: 100 900;
  font-display: swap;
}
```

**Why Inter:**
- Designed for screen interfaces
- Excellent x-height for small sizes
- Support for 147 languages and scripts
- Free, open source (SIL Open Font License)
- Variable font reduces network requests

### Display: Cal Sans

**Cal Sans** is used exclusively for hero displays and marketing moments. It communicates brand personality with warmth and distinction.

Use only for:
- Marketing hero text
- Empty state illustrations
- Splash screens / Onboarding

### Monospace: JetBrains Mono

Used for **code**, **technical values**, **timestamps**, and **data inputs** requiring monospace alignment.

```css
@font-face {
  font-family: 'JetBrains Mono';
  src: url('/fonts/JetBrainsMono-Variable.woff2') format('woff2-variations');
  font-weight: 400 700;
  font-display: swap;
}
```

---

## 3. Type Scale

The Nexus type scale is built on a **Major Third (1.25x)** modular scale from a 16px base, with practical adjustments for screen readability.

### Complete Scale

| Role | Token | Size | Line Height | Weight | Letter Spacing |
|------|-------|------|------------|--------|----------------|
| **Display XL** | `font-display-xl` | 72px | 1.1 | 800 | -0.04em |
| **Display LG** | `font-display-lg` | 56px | 1.1 | 800 | -0.03em |
| **Display MD** | `font-display-md` | 48px | 1.15 | 700 | -0.03em |
| **Display SM** | `font-display-sm` | 40px | 1.2 | 700 | -0.02em |
| **Heading 1** | `font-h1` | 36px | 1.25 | 700 | -0.02em |
| **Heading 2** | `font-h2` | 30px | 1.3 | 700 | -0.01em |
| **Heading 3** | `font-h3` | 24px | 1.35 | 600 | -0.01em |
| **Heading 4** | `font-h4` | 20px | 1.4 | 600 | 0em |
| **Heading 5** | `font-h5` | 18px | 1.5 | 600 | 0em |
| **Heading 6** | `font-h6` | 16px | 1.5 | 600 | 0em |
| **Title LG** | `font-title-lg` | 20px | 1.4 | 600 | 0em |
| **Title MD** | `font-title-md` | 18px | 1.4 | 600 | 0em |
| **Title SM** | `font-title-sm` | 16px | 1.5 | 600 | 0em |
| **Subtitle** | `font-subtitle` | 18px | 1.6 | 400 | 0em |
| **Body LG** | `font-body-lg` | 18px | 1.6 | 400 | 0em |
| **Body MD** | `font-body-md` | 16px | 1.6 | 400 | 0em |
| **Body SM** | `font-body-sm` | 14px | 1.6 | 400 | 0em |
| **Label LG** | `font-label-lg` | 16px | 1.25 | 500 | 0em |
| **Label MD** | `font-label-md` | 14px | 1.25 | 500 | 0.01em |
| **Label SM** | `font-label-sm` | 12px | 1.25 | 500 | 0.02em |
| **Caption LG** | `font-caption-lg` | 13px | 1.5 | 400 | 0.01em |
| **Caption MD** | `font-caption-md` | 12px | 1.5 | 400 | 0.01em |
| **Caption SM** | `font-caption-sm` | 11px | 1.5 | 400 | 0.02em |
| **Code LG** | `font-code-lg` | 16px | 1.6 | 400 | 0em |
| **Code MD** | `font-code-md` | 14px | 1.6 | 400 | 0em |
| **Code SM** | `font-code-sm` | 12px | 1.6 | 400 | 0em |
| **Overline** | `font-overline` | 11px | 1.25 | 700 | 0.1em |

---

## 4. Role Definitions & Use Cases

### Display

**Purpose:** Hero headlines, splash screens, marketing moments, empty states with illustration.

**Do:**
- Use for the primary message of a landing or marketing page
- Pair with substantial whitespace
- Use Cal Sans for brand-heavy moments

**Don't:**
- Use in application UI body content
- Use more than one Display style per page
- Use below 600px viewport without responsive reduction

```css
.display-xl {
  font-family: var(--nexus-font-family-display);
  font-size: var(--nexus-font-size-72);
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -0.04em;
}
```

---

### Heading (H1–H6)

**Purpose:** Page titles, section headers, card titles, modal titles.

**Hierarchy:**
- H1: Page title (one per page)
- H2: Major section title
- H3: Subsection title
- H4: Card title, panel title
- H5: Widget title, sub-panel title
- H6: List section header, micro-section

**Do:**
- Use semantic HTML `<h1>`–`<h6>` for accessibility
- Maintain logical heading order (never skip levels)
- Use only one H1 per page

**Don't:**
- Choose heading level for visual appearance — use heading + visual overrides
- Use headings inside table cells or form labels

---

### Body

**Purpose:** Paragraph text, descriptions, content, prose.

| Variant | Use |
|---------|-----|
| Body LG (18px) | Long-form reading articles, documentation |
| Body MD (16px) | Default UI text, descriptions, helper text |
| Body SM (14px) | Secondary descriptions, table cell content |

**Minimum body size:** `14px` in any UI context.

---

### Label

**Purpose:** Form labels, navigation items, button text, tags, status text.

| Variant | Use |
|---------|-----|
| Label LG (16px) | Primary navigation, large form labels |
| Label MD (14px) | Standard form labels, button text, tags |
| Label SM (12px) | Compact navigation, small tags, status chips |

**Key characteristic:** Medium weight (500) for visual emphasis at small sizes.

---

### Caption

**Purpose:** Supplementary information, timestamps, footnotes, metadata.

| Variant | Use |
|---------|-----|
| Caption LG (13px) | Helper text, input hints |
| Caption MD (12px) | Image captions, footnotes, metadata |
| Caption SM (11px) | Legal text, ultra-compact UI |

**Accessibility note:** Caption SM (11px) must NEVER be used for critical information and must maintain 4.5:1 contrast.

---

### Overline

**Purpose:** Section category labels, eyebrow text above headings.

```
SECTION CATEGORY
──────────────────────
Heading Below
```

Always uppercase, heavy letter-spacing, lighter color (Secondary text token).

---

## 5. CSS Typography Classes

```css
/* Display */
.nx-display-xl  { font-size: 72px; line-height: 1.1;  font-weight: 800; letter-spacing: -0.04em; }
.nx-display-lg  { font-size: 56px; line-height: 1.1;  font-weight: 800; letter-spacing: -0.03em; }
.nx-display-md  { font-size: 48px; line-height: 1.15; font-weight: 700; letter-spacing: -0.03em; }
.nx-display-sm  { font-size: 40px; line-height: 1.2;  font-weight: 700; letter-spacing: -0.02em; }

/* Headings */
.nx-h1  { font-size: 36px; line-height: 1.25; font-weight: 700; letter-spacing: -0.02em; }
.nx-h2  { font-size: 30px; line-height: 1.3;  font-weight: 700; letter-spacing: -0.01em; }
.nx-h3  { font-size: 24px; line-height: 1.35; font-weight: 600; letter-spacing: -0.01em; }
.nx-h4  { font-size: 20px; line-height: 1.4;  font-weight: 600; }
.nx-h5  { font-size: 18px; line-height: 1.5;  font-weight: 600; }
.nx-h6  { font-size: 16px; line-height: 1.5;  font-weight: 600; }

/* Body */
.nx-body-lg { font-size: 18px; line-height: 1.6; font-weight: 400; }
.nx-body-md { font-size: 16px; line-height: 1.6; font-weight: 400; }
.nx-body-sm { font-size: 14px; line-height: 1.6; font-weight: 400; }

/* Labels */
.nx-label-lg { font-size: 16px; line-height: 1.25; font-weight: 500; }
.nx-label-md { font-size: 14px; line-height: 1.25; font-weight: 500; letter-spacing: 0.01em; }
.nx-label-sm { font-size: 12px; line-height: 1.25; font-weight: 500; letter-spacing: 0.02em; }

/* Captions */
.nx-caption-lg { font-size: 13px; line-height: 1.5; }
.nx-caption-md { font-size: 12px; line-height: 1.5; }
.nx-caption-sm { font-size: 11px; line-height: 1.5; }

/* Code */
.nx-code-lg { font-family: var(--nexus-font-family-mono); font-size: 16px; }
.nx-code-md { font-family: var(--nexus-font-family-mono); font-size: 14px; }
.nx-code-sm { font-family: var(--nexus-font-family-mono); font-size: 12px; }

/* Special */
.nx-overline {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--nexus-color-text-secondary);
}
```

---

## 6. Responsive Typography

Nexus uses a **fluid type scale** for display and heading sizes, with fixed sizes for body, labels, and captions (for predictable readability).

### Fluid Scale Implementation (CSS clamp)

```css
/* Fluid Display — scales between mobile and desktop */
.nx-display-xl {
  font-size: clamp(40px, 5vw + 24px, 72px);
}
.nx-display-lg {
  font-size: clamp(32px, 4vw + 20px, 56px);
}
.nx-h1 {
  font-size: clamp(24px, 3vw + 12px, 36px);
}
.nx-h2 {
  font-size: clamp(20px, 2.5vw + 10px, 30px);
}
.nx-h3 {
  font-size: clamp(18px, 2vw + 8px, 24px);
}
```

### Breakpoint-Based Scale Table

| Style | Mobile (< 640px) | Tablet (640–1024px) | Desktop (> 1024px) |
|-------|-----------------|--------------------|--------------------|
| Display XL | 40px | 56px | 72px |
| Display LG | 32px | 44px | 56px |
| H1 | 28px | 32px | 36px |
| H2 | 22px | 26px | 30px |
| H3 | 19px | 21px | 24px |
| Body MD | 16px | 16px | 16px |
| Body SM | 14px | 14px | 14px |

---

## 7. Line Length (Measure)

Optimal reading line length is **50–75 characters** (approx. 60 is ideal).

```css
/* Apply to long-form content containers */
.nx-prose {
  max-width: 68ch;
}

/* Application UI content (denser) */
.nx-ui-content {
  max-width: 80ch;
}
```

---

## 8. Localization & Multi-Language Support

### Script Support

| Script | Language Examples | Notes |
|--------|-----------------|-------|
| Latin | English, French, German, Spanish | Primary |
| Arabic | Arabic, Urdu | RTL, requires Inter Arabic subset |
| Hebrew | Hebrew | RTL |
| CJK | Chinese, Japanese, Korean | Inter has limited CJK; use system stack fallback |
| Devanagari | Hindi, Marathi | Inter supports basic Devanagari |
| Cyrillic | Russian, Ukrainian | Full Inter support |
| Greek | Greek | Full Inter support |

### RTL Typography Rules

```css
[dir="rtl"] {
  /* Typography-specific RTL rules */
  letter-spacing: 0; /* Arabic/Hebrew don't use tracked letter-spacing */
  word-spacing: normal;
}

[dir="rtl"] .nx-overline {
  letter-spacing: 0; /* Override the LTR tracking */
}
```

### CJK Fallback Stack

```css
:root {
  --nexus-font-family-sans-cjk:
    "Inter",
    "Noto Sans SC",  /* Simplified Chinese */
    "Noto Sans TC",  /* Traditional Chinese */
    "Noto Sans JP",  /* Japanese */
    "Noto Sans KR",  /* Korean */
    sans-serif;
}
```

### Font Scaling for Dense Scripts

Arabic and Hebrew use larger apparent sizes — scale down 1–2 sizes:

```css
:lang(ar), :lang(he) {
  font-size: 0.9em; /* Compensate for larger apparent size */
  line-height: 1.8; /* More line height for complex scripts */
}
```

---

## 9. Vertical Rhythm

All typography respects the **8pt grid**. Line heights and spacing values always resolve to multiples of 4px or 8px.

| Size | Line Height | Resolved Height |
|------|------------|----------------|
| 12px | 1.5 | 18px (~20px on grid) |
| 14px | 1.6 | ~22px (~24px on grid) |
| 16px | 1.5 | 24px ✓ |
| 18px | 1.6 | ~29px (~32px on grid) |
| 24px | 1.35 | ~32px ✓ |
| 36px | 1.25 | 45px (~48px on grid) |

---

## 10. Accessibility Requirements

- **Minimum body text size:** 14px (WCAG 1.4.4 — Resize Text)
- **Zoom support to 200%:** All text must reflow without horizontal scroll at 200% zoom
- **No text in images:** (WCAG 1.4.5 — Images of Text)
- **Line height ≥ 1.5 for body:** (WCAG 1.4.12 — Text Spacing)
- **Letter spacing adjustable:** (WCAG 1.4.12)
- **Text on background meets contrast:** Per Section 4 of the Color System

```css
/* WCAG 1.4.12 Text Spacing support */
* {
  line-height: max(var(--applied-line-height), 1.5em) !important;
  letter-spacing: max(var(--applied-letter-spacing), 0.12em) !important;
  word-spacing: max(var(--applied-word-spacing), 0.16em) !important;
}
```

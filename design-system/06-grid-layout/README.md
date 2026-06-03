# Grid & Layout System — Nexus Design System

---

## 1. Grid Philosophy

Nexus uses a **harmonious dual-grid system**: an 8pt macro grid for layout and a 4pt micro grid for component spacing. Together, they create visual rhythm, predictability, and perfect alignment across every product surface.

> **Rule:** Every measurement in a Nexus product must be a multiple of 4px. Every major layout unit must be a multiple of 8px.

---

## 2. 4pt Micro Grid

The micro grid governs **component-level spacing** — padding, gaps, icon sizes, border widths.

```
4px  (space-1) — Minimum padding, icon gap
8px  (space-2) — Tight component padding, gap between related elements
12px (space-3) — Input padding (vertical), small badges
16px (space-4) — Standard component padding, card inner gap
20px (space-5) — Medium component padding
24px (space-6) — Large component padding, card gap
```

**Use micro grid for:**
- Button padding
- Input field padding
- Icon sizing
- Gap between label and input
- Internal component whitespace

---

## 3. 8pt Macro Grid

The macro grid governs **layout-level spacing** — column gutters, section padding, component-to-component distance.

```
8px  (space-2)  — Minimum layout unit
16px (space-4)  — Small section padding
24px (space-6)  — Standard column gutter
32px (space-8)  — Large section padding
40px (space-10) — Section separation
48px (space-12) — Major section spacing
64px (space-16) — Page section spacing
80px (space-20) — Hero section spacing
96px (space-24) — Extra large section spacing
```

**Use macro grid for:**
- Page gutters
- Column gaps
- Section vertical spacing
- Layout margins

---

## 4. Breakpoint System

Nexus uses **6 breakpoints** covering every major device class:

| Name | Token | Min Width | Max Width | Primary Device |
|------|-------|-----------|-----------|----------------|
| `xs`  | `breakpoint-xs`  | 0px    | 479px  | Small mobile |
| `sm`  | `breakpoint-sm`  | 480px  | 639px  | Mobile (portrait) |
| `md`  | `breakpoint-md`  | 640px  | 767px  | Mobile (landscape) / Small tablet |
| `lg`  | `breakpoint-lg`  | 768px  | 1023px | Tablet |
| `xl`  | `breakpoint-xl`  | 1024px | 1279px | Laptop |
| `2xl` | `breakpoint-2xl` | 1280px | 1535px | Desktop |
| `3xl` | `breakpoint-3xl` | 1536px | ∞      | Wide screen, 4K |

```css
/* CSS Custom Media (with PostCSS or native) */
@custom-media --nx-xs   (width >= 0px);
@custom-media --nx-sm   (width >= 480px);
@custom-media --nx-md   (width >= 640px);
@custom-media --nx-lg   (width >= 768px);
@custom-media --nx-xl   (width >= 1024px);
@custom-media --nx-2xl  (width >= 1280px);
@custom-media --nx-3xl  (width >= 1536px);
```

---

## 5. Column Grid

### Default Column System

| Breakpoint | Columns | Gutter | Margin |
|------------|---------|--------|--------|
| xs (0–479px) | 4 | 16px | 16px |
| sm (480–639px) | 4 | 16px | 24px |
| md (640–767px) | 8 | 24px | 24px |
| lg (768–1023px) | 12 | 24px | 32px |
| xl (1024–1279px) | 12 | 24px | 40px |
| 2xl (1280–1535px) | 12 | 32px | 48px |
| 3xl (1536px+) | 12 | 32px | 64px |

### CSS Grid Implementation

```css
.nx-grid {
  display: grid;
  width: 100%;
  padding-inline: var(--nx-page-margin);
  column-gap: var(--nx-gutter);
  grid-template-columns: repeat(var(--nx-columns), 1fr);
}

/* Responsive custom properties */
.nx-grid {
  --nx-columns: 4;
  --nx-gutter: 16px;
  --nx-page-margin: 16px;
}

@media (min-width: 640px) {
  .nx-grid {
    --nx-columns: 8;
    --nx-gutter: 24px;
    --nx-page-margin: 24px;
  }
}

@media (min-width: 768px) {
  .nx-grid {
    --nx-columns: 12;
    --nx-gutter: 24px;
    --nx-page-margin: 32px;
  }
}

@media (min-width: 1280px) {
  .nx-grid {
    --nx-columns: 12;
    --nx-gutter: 32px;
    --nx-page-margin: 48px;
  }
}
```

### Column Span Utilities

```css
.nx-col-1  { grid-column: span 1; }
.nx-col-2  { grid-column: span 2; }
.nx-col-3  { grid-column: span 3; }
.nx-col-4  { grid-column: span 4; }
.nx-col-5  { grid-column: span 5; }
.nx-col-6  { grid-column: span 6; }
.nx-col-7  { grid-column: span 7; }
.nx-col-8  { grid-column: span 8; }
.nx-col-9  { grid-column: span 9; }
.nx-col-10 { grid-column: span 10; }
.nx-col-11 { grid-column: span 11; }
.nx-col-12 { grid-column: span 12; }
.nx-col-full { grid-column: 1 / -1; }
```

---

## 6. Max Width Containers

| Container | Max Width | Use |
|-----------|-----------|-----|
| `nx-container-sm` | 640px | Forms, narrow content |
| `nx-container-md` | 768px | Articles, documentation |
| `nx-container-lg` | 1024px | Standard application layout |
| `nx-container-xl` | 1280px | Wide application layout |
| `nx-container-2xl` | 1536px | Dashboard, data tables |
| `nx-container-full` | 100% | Full-bleed layouts |

```css
.nx-container {
  width: 100%;
  margin-inline: auto;
}
.nx-container-sm  { max-width: 640px; }
.nx-container-md  { max-width: 768px; }
.nx-container-lg  { max-width: 1024px; }
.nx-container-xl  { max-width: 1280px; }
.nx-container-2xl { max-width: 1536px; }
```

---

## 7. Layout Templates

### Template 1: Standard Dashboard Layout

```
┌─────────────────────────────────────────────────────────────────┐
│                     TOP NAVIGATION (64px)                       │
├──────────────┬──────────────────────────────────────────────────┤
│              │                                                   │
│   SIDE NAV   │              MAIN CONTENT AREA                   │
│   (240px)    │              (fluid)                             │
│              │                                                   │
│ - Navigation │  ┌─────────┐ ┌─────────┐ ┌─────────┐            │
│ - User Menu  │  │  KPI 1  │ │  KPI 2  │ │  KPI 3  │            │
│ - Settings   │  └─────────┘ └─────────┘ └─────────┘            │
│              │                                                   │
│              │  ┌─────────────────────┐ ┌─────────────────────┐ │
│              │  │    Chart Widget     │ │    Chart Widget     │ │
│              │  └─────────────────────┘ └─────────────────────┘ │
│              │                                                   │
│              │  ┌───────────────────────────────────────────┐   │
│              │  │                Data Table                  │   │
│              │  └───────────────────────────────────────────┘   │
└──────────────┴──────────────────────────────────────────────────┘
```

**CSS:**
```css
.nx-layout-dashboard {
  display: grid;
  grid-template-areas:
    "nav nav"
    "sidebar main";
  grid-template-rows: 64px 1fr;
  grid-template-columns: 240px 1fr;
  min-height: 100vh;
}
```

**Collapsed sidebar (mobile):**
```css
@media (max-width: 768px) {
  .nx-layout-dashboard {
    grid-template-areas:
      "nav"
      "main";
    grid-template-columns: 1fr;
  }
  /* Sidebar becomes a drawer */
}
```

---

### Template 2: Data Table Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ PAGE TITLE                           [Filter] [Export] [+ New]  │
├─────────────────────────────────────────────────────────────────┤
│ [Search...          ] [Status ▼] [Date Range ▼] [Clear Filters] │
├─────────────────────────────────────────────────────────────────┤
│ ☐ │ Name ↕ │ Status │ Category │ Created ↕ │ Owner │ Actions   │
├─────────────────────────────────────────────────────────────────┤
│ ☐ │ Item 1  │ ● Active │ Cat A │ Jan 5 │ User │ ⋯           │
│ ☐ │ Item 2  │ ○ Draft  │ Cat B │ Jan 4 │ User │ ⋯           │
│ ☐ │ Item 3  │ ● Active │ Cat A │ Jan 3 │ User │ ⋯           │
├─────────────────────────────────────────────────────────────────┤
│ Showing 1-20 of 847 results          ← 1  2  3 ... 43 →        │
└─────────────────────────────────────────────────────────────────┘
```

---

### Template 3: Form Layout

```
┌─────────────────────────────────────────────────────────────────┐
│  ← Back to List                                                 │
│                                                                 │
│  Create New Project                                             │
│  Fill in the details below to create your project.             │
│                                                                 │
│  ┌─────────────────────────────────┐                            │
│  │  Project Name *                 │                            │
│  │  ┌───────────────────────────┐  │                            │
│  │  │ Enter project name        │  │                            │
│  │  └───────────────────────────┘  │                            │
│  │                                 │                            │
│  │  Description                    │                            │
│  │  ┌───────────────────────────┐  │                            │
│  │  │                           │  │                            │
│  │  │                           │  │                            │
│  │  └───────────────────────────┘  │                            │
│  │                                 │                            │
│  │  [Cancel]              [Create] │                            │
│  └─────────────────────────────────┘                            │
└─────────────────────────────────────────────────────────────────┘
```

**Form Layout Rules:**
- Single column on mobile (< 640px)
- 1–2 column on tablet (640–1023px)
- Up to 3 columns for complex forms on desktop
- Labels always above fields (never inline for complex forms)
- Field width signals expected input length (short for dates, wide for descriptions)

---

### Template 4: Analytics Dashboard

```
┌─────────────────────────────────────────────────────────────────┐
│ Analytics                              [Last 30 days ▼] [Share] │
├──────────┬──────────┬──────────┬───────────────────────────────┤
│ Users    │ Sessions │ Bounce   │  Conversion                   │
│ 24,891   │ 38,420   │ 42.3%    │  3.8%                         │
│ ↑ 12%    │ ↑ 8%     │ ↓ 2.1%   │  ↑ 0.4%                       │
├──────────┴──────────┴──────────┼───────────────────────────────┤
│                                │                               │
│   User Trend (Line Chart)      │   Top Pages (Horizontal Bar)  │
│                                │                               │
│   ∿∿∿∿∿∿∿∿∿∿∿∿∿∿               │   /dashboard  ████████  8,240 │
│                                │   /reports    ████     4,100  │
│                                │   /settings   ██       1,980  │
├────────────────────────────────┴───────────────────────────────┤
│   Geographic Distribution (Map)                                │
│   [Interactive Choropleth Map]                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### Template 5: Landing / Marketing Page

```
┌─────────────────────────────────────────────────────────────────┐
│  [Logo]   [Products] [Solutions] [Pricing] [Docs]  [Sign In]   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│         HERO SECTION (full-width, centered)                     │
│         Display XL Headline                                     │
│         Subtitle text explaining the value proposition          │
│         [Get Started Free]  [Watch Demo]                        │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│   Feature 1     │     Feature 2     │     Feature 3             │
│   Icon          │     Icon          │     Icon                  │
│   Title         │     Title         │     Title                 │
│   Description   │     Description   │     Description           │
├─────────────────────────────────────────────────────────────────┤
│                  SOCIAL PROOF / LOGOS                           │
├─────────────────────────────────────────────────────────────────┤
│                  CTA SECTION                                    │
│         [Start Free Trial]                                      │
└─────────────────────────────────────────────────────────────────┘
```

---

## 8. Layout Density

Nexus supports three density modes for data-heavy applications:

| Density | Token | Row Height | Padding | Use Case |
|---------|-------|-----------|---------|----------|
| **Comfortable** | `density-comfortable` | 56px | 16px | Consumer, accessibility-critical |
| **Default** | `density-default` | 44px | 12px | Standard enterprise applications |
| **Compact** | `density-compact` | 32px | 8px | Power user, data tables, trading |

```css
[data-density="comfortable"] {
  --nx-row-height: 56px;
  --nx-cell-padding: 16px;
}
[data-density="default"] {
  --nx-row-height: 44px;
  --nx-cell-padding: 12px;
}
[data-density="compact"] {
  --nx-row-height: 32px;
  --nx-cell-padding: 8px;
}
```

---

## 9. Spacing Scale Reference

```
4px  = space-1   ← 1 unit
8px  = space-2   ← 2 units
12px = space-3   ← 3 units
16px = space-4   ← 4 units
20px = space-5   ← 5 units
24px = space-6   ← 6 units
28px = space-7   ← 7 units
32px = space-8   ← 8 units
36px = space-9   ← 9 units
40px = space-10  ← 10 units
48px = space-12  ← 12 units
56px = space-14  ← 14 units
64px = space-16  ← 16 units
80px = space-20  ← 20 units
96px = space-24  ← 24 units
```

---

## 10. Z-Index Scale

```css
:root {
  --nx-z-base:          0;
  --nx-z-raised:        1;
  --nx-z-dropdown:      100;
  --nx-z-sticky:        200;
  --nx-z-fixed:         300;
  --nx-z-overlay:       400;
  --nx-z-modal:         500;
  --nx-z-popover:       600;
  --nx-z-tooltip:       700;
  --nx-z-toast:         800;
  --nx-z-max:           9999;
}
```

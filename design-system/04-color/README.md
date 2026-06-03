# Color System — Nexus Design System

---

## 1. Color Philosophy

Color in Nexus serves **function before form**. Every color decision communicates meaning:
- **Blue** = Action, trust, information
- **Green** = Success, positive, growth
- **Yellow/Amber** = Warning, caution, attention
- **Red** = Error, danger, critical
- **Neutral** = Content, structure, surface

Color is never used decoratively without semantic purpose.

---

## 2. Brand Colors

### Primary: Nexus Blue

The primary brand color. Used for primary actions, links, focus states, and brand moments.

| Scale | Hex | CSS Token | Use |
|-------|-----|-----------|-----|
| 50  | `#EFF6FF` | `--nexus-blue-50`  | Subtle backgrounds, tints |
| 100 | `#DBEAFE` | `--nexus-blue-100` | Hover backgrounds |
| 200 | `#BFDBFE` | `--nexus-blue-200` | Focus rings, subtle borders |
| 300 | `#93C5FD` | `--nexus-blue-300` | Decorative, illustrations |
| 400 | `#60A5FA` | `--nexus-blue-400` | Dark theme actions |
| 500 | `#3B82F6` | `--nexus-blue-500` | Focus borders |
| **600** | **`#2563EB`** | **`--nexus-blue-600`** | **Primary action (default)** |
| 700 | `#1D4ED8` | `--nexus-blue-700` | Hover state |
| 800 | `#1E40AF` | `--nexus-blue-800` | Pressed state |
| 900 | `#1E3A8A` | `--nexus-blue-900` | Dark mode pressed |
| 950 | `#172554` | `--nexus-blue-950` | Text on light |
| 1000 | `#0F172A` | `--nexus-blue-1000` | Maximum contrast text |

**Primary WCAG Notes:**
- Blue-600 on white: **5.88:1** (AA ✓, AAA ✓ for large text)
- Blue-700 on white: **8.59:1** (AA ✓, AAA ✓)
- White on Blue-600: **5.88:1** (AA ✓)

---

### Secondary: Nexus Cyan

Used for secondary accent, highlights, data visualization series 2.

| Scale | Hex | Use |
|-------|-----|-----|
| 50  | `#ECFEFF` | Subtle backgrounds |
| 100 | `#CFFAFE` | Light backgrounds |
| 200 | `#A5F3FC` | Illustrations |
| 300 | `#67E8F9` | Data viz accent |
| 400 | `#22D3EE` | Dark theme accent |
| **500** | **`#06B6D4`** | **Secondary action** |
| 600 | `#0891B2` | Secondary hover |
| 700 | `#0E7490` | Secondary pressed |
| 800 | `#155E75` | Dark mode secondary |
| 900 | `#164E63` | Text accent |

---

## 3. Neutral Scale

Used for text, backgrounds, borders, and structural elements.

| Scale | Hex | CSS Token | Primary Use |
|-------|-----|-----------|-------------|
| 0    | `#FFFFFF` | `--nexus-neutral-0`    | Page background (light) |
| 50   | `#F8FAFC` | `--nexus-neutral-50`   | Subtle page background |
| 100  | `#F1F5F9` | `--nexus-neutral-100`  | Input backgrounds, subtle surfaces |
| 200  | `#E2E8F0` | `--nexus-neutral-200`  | Borders (default), dividers |
| 300  | `#CBD5E1` | `--nexus-neutral-300`  | Borders (strong), disabled fill |
| 400  | `#94A3B8` | `--nexus-neutral-400`  | Placeholder text, disabled text |
| 500  | `#64748B` | `--nexus-neutral-500`  | Tertiary text, icons |
| 600  | `#475569` | `--nexus-neutral-600`  | Secondary text |
| 700  | `#334155` | `--nexus-neutral-700`  | Secondary text (dark theme borders) |
| 800  | `#1E293B` | `--nexus-neutral-800`  | Dark theme surfaces |
| 900  | `#0F172A` | `--nexus-neutral-900`  | Primary text (light theme) |
| 950  | `#020617` | `--nexus-neutral-950`  | Dark theme page background |
| 1000 | `#000000` | `--nexus-neutral-1000` | Maximum contrast |

---

## 4. Functional Colors

### Green — Success

| Scale | Hex | Use |
|-------|-----|-----|
| 50  | `#F0FDF4` | Success backgrounds |
| 100 | `#DCFCE7` | Success subtle |
| 200 | `#BBF7D0` | Success borders |
| **500** | **`#22C55E`** | **Success icons** |
| **600** | **`#16A34A`** | **Success text, actions** |
| 700 | `#15803D` | Success text (high contrast) |
| 800 | `#166534` | Dark mode success text |

### Amber — Warning

| Scale | Hex | Use |
|-------|-----|-----|
| 50  | `#FFFBEB` | Warning backgrounds |
| 100 | `#FEF3C7` | Warning subtle |
| 200 | `#FDE68A` | Warning borders |
| **400** | **`#FBBF24`** | **Warning icons (bold bg)** |
| 500 | `#F59E0B` | Warning icons |
| **700** | **`#B45309`** | **Warning text (AA compliant)** |
| 800 | `#92400E` | Dark mode warning text |

### Red — Danger / Error

| Scale | Hex | Use |
|-------|-----|-----|
| 50  | `#FFF1F2` | Error backgrounds |
| 100 | `#FFE4E6` | Error subtle |
| 200 | `#FECDD3` | Error borders |
| **500** | **`#F43F5E`** | **Error icons** |
| **600** | **`#E11D48`** | **Error actions, text** |
| 700 | `#BE123C` | Error hover |
| 800 | `#9F1239` | Dark mode error text |

### Blue — Information

| Scale | Hex | Use |
|-------|-----|-----|
| 50  | `#EFF6FF` | Info backgrounds |
| 100 | `#DBEAFE` | Info subtle |
| 200 | `#BFDBFE` | Info borders |
| **500** | **`#3B82F6`** | **Info icons** |
| **600** | **`#2563EB`** | **Info actions, text** |
| 700 | `#1D4ED8` | Info hover |

---

## 5. Data Visualization Color Palette

A carefully curated, WCAG-AA accessible palette for charts and graphs. Designed to be distinguishable by users with color vision deficiency.

```
Series 1:  #2563EB  (Blue)
Series 2:  #0891B2  (Cyan)
Series 3:  #16A34A  (Green)
Series 4:  #CA8A04  (Yellow — text only)
Series 5:  #DC2626  (Red)
Series 6:  #9333EA  (Purple)
Series 7:  #EA580C  (Orange)
Series 8:  #0F766E  (Teal)
Series 9:  #BE185D  (Pink)
Series 10: #1E40AF  (Navy)
Series 11: #4D7C0F  (Olive)
Series 12: #6B21A8  (Violet)
```

**CVD (Color Vision Deficiency) Testing:**
All 12 series colors were tested with Deuteranopia, Protanopia, and Tritanopia simulations. Distinguishable in all common CVD types when used with pattern/shape differentiation.

---

## 6. Dark Theme

Dark theme is a **first-class theme**, not an inverted light theme. Token values are individually tuned for optimal contrast and visual comfort.

### Dark Theme Key Tokens

| Semantic Token | Light Value | Dark Value |
|----------------|-------------|------------|
| `color-surface-page` | `#F8FAFC` | `#020617` |
| `color-surface-default` | `#FFFFFF` | `#0F172A` |
| `color-surface-raised` | `#FFFFFF` | `#1E293B` |
| `color-surface-overlay` | `#FFFFFF` | `#334155` |
| `color-text-primary` | `#0F172A` | `#F8FAFC` |
| `color-text-secondary` | `#475569` | `#94A3B8` |
| `color-text-tertiary` | `#64748B` | `#64748B` |
| `color-border-default` | `#E2E8F0` | `#1E293B` |
| `color-border-strong` | `#CBD5E1` | `#334155` |
| `color-action-background-primary` | `#2563EB` | `#3B82F6` |
| `color-action-foreground-primary` | `#FFFFFF` | `#FFFFFF` |

### Dark Theme Shadow

Shadows in dark mode are subtle and use opacity, not opacity-less black:

```css
[data-theme="dark"] {
  --nexus-shadow-sm: 0 1px 3px 0 rgba(0, 0, 0, 0.4);
  --nexus-shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.5);
  --nexus-shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.6);
}
```

---

## 7. High Contrast Theme

The High Contrast theme meets **WCAG 2.2 AAA** standards (7:1 contrast ratio for normal text, 4.5:1 for large text). It also satisfies **Windows High Contrast Mode** compatibility.

### High Contrast Key Tokens

| Semantic Token | Value |
|----------------|-------|
| `color-surface-page` | `#000000` |
| `color-surface-default` | `#000000` |
| `color-text-primary` | `#FFFFFF` |
| `color-text-secondary` | `#FFFFFF` |
| `color-action-background-primary` | `#FFFF00` |
| `color-action-foreground-primary` | `#000000` |
| `color-border-default` | `#FFFFFF` |
| `color-feedback-foreground-danger` | `#FF6B6B` |
| `color-feedback-foreground-success` | `#69FF69` |

### Forced Colors Support

```css
@media (forced-colors: active) {
  .nexus-button-primary {
    background-color: ButtonFace;
    color: ButtonText;
    border-color: ButtonText;
  }

  .nexus-button-primary:focus-visible {
    outline: 3px solid Highlight;
  }
}
```

---

## 8. WCAG 2.2 Compliance Matrix

### Normal Text (< 18pt / < 14pt bold) — Requires 4.5:1

| Foreground | Background | Ratio | AA | AAA |
|------------|------------|-------|----|----|
| Neutral-900 | White | 19.1:1 | ✓ | ✓ |
| Neutral-700 | White | 10.5:1 | ✓ | ✓ |
| Neutral-600 | White | 7.3:1  | ✓ | ✓ |
| Neutral-500 | White | 4.6:1  | ✓ | ✗ |
| Blue-600 | White | 5.9:1 | ✓ | ✗ |
| Blue-700 | White | 8.6:1 | ✓ | ✓ |
| White | Blue-600 | 5.9:1 | ✓ | ✗ |
| White | Blue-700 | 8.6:1 | ✓ | ✓ |
| Red-700 | White | 7.2:1 | ✓ | ✓ |
| Green-700 | White | 6.0:1 | ✓ | ✗ |
| Amber-700 | White | 5.5:1 | ✓ | ✗ |

### Large Text (≥ 18pt / ≥ 14pt bold) — Requires 3:1

| Foreground | Background | Ratio | AA |
|------------|------------|-------|-----|
| Blue-500 | White | 3.5:1 | ✓ |
| Green-600 | White | 4.5:1 | ✓ |
| All pairs above | — | > 4.5 | ✓ |

### Non-Text Elements (Focus rings, icons, borders) — Requires 3:1

| Element | Background | Ratio | AA |
|---------|------------|-------|-----|
| Blue-500 focus ring | White | 3.5:1 | ✓ |
| Neutral-400 border | White | 2.5:1 | ✗ — use Neutral-500+ |
| Neutral-500 border | White | 4.6:1 | ✓ |

### Forbidden Combinations

The following combinations are explicitly prohibited in Nexus:

```
❌ Neutral-400 text on White (1.9:1)
❌ Blue-300 text on White (2.7:1)
❌ Green-400 text on White (2.5:1)
❌ Yellow-400 text on White (1.5:1)
❌ Neutral-500 text on Neutral-200 (2.7:1)
```

---

## 9. Color Usage Rules

### Rule 1: Never Use Color Alone to Convey Meaning

Always pair color with a second indicator (icon, text, pattern):
- Error: Red color **+ error icon + error text**
- Success: Green color **+ checkmark icon + success text**
- Warning: Amber color **+ warning icon + warning text**

### Rule 2: Respect the Token System

Never hardcode color values. Always use semantic tokens:
```css
/* ✓ Correct */
color: var(--nexus-color-text-primary);

/* ✗ Wrong */
color: #0F172A;
```

### Rule 3: Test Every New Combination

Before using any color combination not in the pre-tested matrix, run it through the accessibility checker:
```bash
npx @nexus-ds/a11y check-contrast --fg "#2563EB" --bg "#FFFFFF"
```

### Rule 4: Brand Colors in Non-Action Contexts

Blue may be used for decorative brand moments (illustrations, banners) **only when it carries no semantic meaning**. Clearly differentiate from actionable blue elements.

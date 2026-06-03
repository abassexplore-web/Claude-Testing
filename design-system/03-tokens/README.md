# Design Tokens — Nexus Design System

---

## 1. What Are Design Tokens?

Design tokens are the **atomic, named decisions** that define the visual properties of the Nexus design language. They are the bridge between design tools and code — a single source of truth that flows from Figma variables through a build pipeline to CSS custom properties, JavaScript constants, Android resources, and iOS Swift variables.

> A token is not just a value. It is a **named decision with semantic meaning** that can be consumed by any platform, any tool, and any team.

---

## 2. Token Architecture

Nexus uses a **three-tier token architecture**:

```
┌─────────────────────────────────────────────────────────────────┐
│  TIER 3: COMPONENT TOKENS                                       │
│  (e.g., button-primary-background)                             │
│  ↑ Reference Semantic Tokens                                    │
├─────────────────────────────────────────────────────────────────┤
│  TIER 2: SEMANTIC TOKENS                                        │
│  (e.g., color-action-primary)                                   │
│  ↑ Reference Global Tokens                                      │
├─────────────────────────────────────────────────────────────────┤
│  TIER 1: GLOBAL TOKENS (PRIMITIVES)                             │
│  (e.g., blue-600 = #2563EB)                                     │
│  Raw values — no semantic meaning                               │
└─────────────────────────────────────────────────────────────────┘
```

### Why Three Tiers?

- **Tier 1 (Global):** The complete palette of raw values. Never used directly in components.
- **Tier 2 (Semantic):** Meaning applied to raw values. Theme-switchable. Used in component tokens.
- **Tier 3 (Component):** Component-specific references. Allow component-level customization without breaking the semantic layer.

---

## 3. Naming Conventions

### Format

```
[category]-[concept]-[property]-[variant]-[state]
```

| Segment | Description | Example |
|---------|-------------|---------|
| `category` | Token category | `color`, `space`, `font`, `shadow`, `radius`, `motion`, `opacity` |
| `concept` | Semantic concept | `action`, `surface`, `feedback`, `text`, `border` |
| `property` | CSS property it maps to | `background`, `foreground`, `border`, `ring` |
| `variant` | Optional variant | `primary`, `secondary`, `danger`, `subtle` |
| `state` | Optional interaction state | `hover`, `pressed`, `focus`, `disabled` |

### Examples

```
color-action-background-primary
color-action-background-primary-hover
color-feedback-background-danger
color-text-on-primary
space-component-button-padding-horizontal
font-heading-size-lg
shadow-elevation-2
radius-component-card
motion-duration-standard
```

### Rules

1. **Use kebab-case** for all token names
2. **No abbreviations** — full words only (`background` not `bg`)
3. **Category first** — always start with the category
4. **Most general to most specific** — broad → narrow
5. **No hardcoded values in component code** — always reference a token
6. **Semantic tokens never reference other semantic tokens** — only global tokens

---

## 4. Global Tokens (Primitives)

Global tokens define the complete palette of raw values. They are the foundation of the system.

### 4.1 Color Primitives

```json
{
  "color": {
    "blue": {
      "50":  "#EFF6FF",
      "100": "#DBEAFE",
      "200": "#BFDBFE",
      "300": "#93C5FD",
      "400": "#60A5FA",
      "500": "#3B82F6",
      "600": "#2563EB",
      "700": "#1D4ED8",
      "800": "#1E40AF",
      "900": "#1E3A8A",
      "950": "#172554",
      "1000": "#0F172A"
    },
    "cyan": { "...": "..." },
    "teal": { "...": "..." },
    "green": {
      "50":  "#F0FDF4",
      "100": "#DCFCE7",
      "200": "#BBF7D0",
      "300": "#86EFAC",
      "400": "#4ADE80",
      "500": "#22C55E",
      "600": "#16A34A",
      "700": "#15803D",
      "800": "#166534",
      "900": "#14532D",
      "950": "#052E16",
      "1000": "#021A0B"
    },
    "yellow": { "...": "..." },
    "orange": { "...": "..." },
    "red": {
      "50":  "#FFF1F2",
      "100": "#FFE4E6",
      "200": "#FECDD3",
      "300": "#FDA4AF",
      "400": "#FB7185",
      "500": "#F43F5E",
      "600": "#E11D48",
      "700": "#BE123C",
      "800": "#9F1239",
      "900": "#881337",
      "950": "#4C0519",
      "1000": "#2D0110"
    },
    "purple": { "...": "..." },
    "neutral": {
      "0":    "#FFFFFF",
      "50":   "#F8FAFC",
      "100":  "#F1F5F9",
      "200":  "#E2E8F0",
      "300":  "#CBD5E1",
      "400":  "#94A3B8",
      "500":  "#64748B",
      "600":  "#475569",
      "700":  "#334155",
      "800":  "#1E293B",
      "900":  "#0F172A",
      "950":  "#020617",
      "1000": "#000000"
    }
  }
}
```

### 4.2 Spacing Primitives

```json
{
  "space": {
    "0":   "0px",
    "1":   "4px",
    "2":   "8px",
    "3":   "12px",
    "4":   "16px",
    "5":   "20px",
    "6":   "24px",
    "7":   "28px",
    "8":   "32px",
    "9":   "36px",
    "10":  "40px",
    "12":  "48px",
    "14":  "56px",
    "16":  "64px",
    "20":  "80px",
    "24":  "96px",
    "28":  "112px",
    "32":  "128px",
    "36":  "144px",
    "40":  "160px",
    "48":  "192px",
    "56":  "224px",
    "64":  "256px"
  }
}
```

### 4.3 Typography Primitives

```json
{
  "font": {
    "family": {
      "sans":  "\"Inter\", \"Helvetica Neue\", Arial, sans-serif",
      "mono":  "\"JetBrains Mono\", \"Fira Code\", \"Cascadia Code\", monospace",
      "display": "\"Cal Sans\", \"Inter\", sans-serif"
    },
    "size": {
      "10": "10px",
      "11": "11px",
      "12": "12px",
      "13": "13px",
      "14": "14px",
      "16": "16px",
      "18": "18px",
      "20": "20px",
      "24": "24px",
      "28": "28px",
      "32": "32px",
      "36": "36px",
      "40": "40px",
      "48": "48px",
      "56": "56px",
      "64": "64px",
      "72": "72px",
      "96": "96px"
    },
    "weight": {
      "regular":   "400",
      "medium":    "500",
      "semibold":  "600",
      "bold":      "700",
      "extrabold": "800"
    },
    "lineHeight": {
      "none":    "1",
      "tight":   "1.25",
      "snug":    "1.375",
      "normal":  "1.5",
      "relaxed": "1.625",
      "loose":   "2"
    },
    "letterSpacing": {
      "tighter": "-0.05em",
      "tight":   "-0.025em",
      "normal":  "0em",
      "wide":    "0.025em",
      "wider":   "0.05em",
      "widest":  "0.1em"
    }
  }
}
```

### 4.4 Border Radius Primitives

```json
{
  "radius": {
    "none":  "0px",
    "xs":    "2px",
    "sm":    "4px",
    "md":    "6px",
    "lg":    "8px",
    "xl":    "12px",
    "2xl":   "16px",
    "3xl":   "24px",
    "full":  "9999px"
  }
}
```

### 4.5 Shadow Primitives

```json
{
  "shadow": {
    "none": "none",
    "xs":   "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    "sm":   "0 1px 3px 0 rgba(0, 0, 0, 0.10), 0 1px 2px -1px rgba(0, 0, 0, 0.10)",
    "md":   "0 4px 6px -1px rgba(0, 0, 0, 0.10), 0 2px 4px -2px rgba(0, 0, 0, 0.10)",
    "lg":   "0 10px 15px -3px rgba(0, 0, 0, 0.10), 0 4px 6px -4px rgba(0, 0, 0, 0.10)",
    "xl":   "0 20px 25px -5px rgba(0, 0, 0, 0.10), 0 8px 10px -6px rgba(0, 0, 0, 0.10)",
    "2xl":  "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    "inner": "inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)"
  }
}
```

### 4.6 Motion Primitives

```json
{
  "motion": {
    "duration": {
      "instant":  "0ms",
      "fast":     "100ms",
      "normal":   "200ms",
      "moderate": "300ms",
      "slow":     "400ms",
      "slower":   "500ms",
      "slowest":  "700ms"
    },
    "easing": {
      "linear":      "cubic-bezier(0, 0, 1, 1)",
      "ease":        "cubic-bezier(0.4, 0, 0.2, 1)",
      "ease-in":     "cubic-bezier(0.4, 0, 1, 1)",
      "ease-out":    "cubic-bezier(0, 0, 0.2, 1)",
      "ease-in-out": "cubic-bezier(0.4, 0, 0.2, 1)",
      "spring":      "cubic-bezier(0.34, 1.56, 0.64, 1)",
      "decelerate":  "cubic-bezier(0, 0, 0.2, 1)",
      "accelerate":  "cubic-bezier(0.4, 0, 1, 1)"
    }
  }
}
```

### 4.7 Opacity Primitives

```json
{
  "opacity": {
    "0":   "0",
    "5":   "0.05",
    "10":  "0.10",
    "20":  "0.20",
    "25":  "0.25",
    "30":  "0.30",
    "40":  "0.40",
    "50":  "0.50",
    "60":  "0.60",
    "70":  "0.70",
    "75":  "0.75",
    "80":  "0.80",
    "90":  "0.90",
    "95":  "0.95",
    "100": "1"
  }
}
```

---

## 5. Semantic Tokens

Semantic tokens assign meaning to global tokens. They are theme-aware — the same semantic token resolves to different global values in light, dark, and high-contrast modes.

### 5.1 Action / Interactive Tokens

```json
{
  "color-action-background-primary":         "color.blue.600",
  "color-action-background-primary-hover":   "color.blue.700",
  "color-action-background-primary-pressed": "color.blue.800",
  "color-action-background-primary-disabled":"color.neutral.200",

  "color-action-background-secondary":         "color.neutral.0",
  "color-action-background-secondary-hover":   "color.blue.50",
  "color-action-background-secondary-pressed": "color.blue.100",

  "color-action-background-danger":            "color.red.600",
  "color-action-background-danger-hover":      "color.red.700",
  "color-action-background-danger-pressed":    "color.red.800",

  "color-action-foreground-primary":           "color.neutral.0",
  "color-action-foreground-secondary":         "color.blue.600",
  "color-action-foreground-danger":            "color.neutral.0",
  "color-action-foreground-disabled":          "color.neutral.400",

  "color-action-border-primary":               "color.blue.600",
  "color-action-border-secondary":             "color.neutral.300",
  "color-action-border-danger":                "color.red.600",
  "color-action-border-focus":                 "color.blue.500",
  "color-action-border-focus-ring":            "color.blue.200"
}
```

### 5.2 Surface Tokens

```json
{
  "color-surface-page":          "color.neutral.50",
  "color-surface-default":       "color.neutral.0",
  "color-surface-raised":        "color.neutral.0",
  "color-surface-overlay":       "color.neutral.0",
  "color-surface-sunken":        "color.neutral.100",
  "color-surface-brand":         "color.blue.600",
  "color-surface-brand-subtle":  "color.blue.50",
  "color-surface-inverse":       "color.neutral.900"
}
```

### 5.3 Text Tokens

```json
{
  "color-text-primary":        "color.neutral.900",
  "color-text-secondary":      "color.neutral.600",
  "color-text-tertiary":       "color.neutral.500",
  "color-text-placeholder":    "color.neutral.400",
  "color-text-disabled":       "color.neutral.400",
  "color-text-inverse":        "color.neutral.0",
  "color-text-on-primary":     "color.neutral.0",
  "color-text-link":           "color.blue.600",
  "color-text-link-hover":     "color.blue.700",
  "color-text-link-visited":   "color.purple.600",
  "color-text-danger":         "color.red.600",
  "color-text-success":        "color.green.700",
  "color-text-warning":        "color.yellow.700",
  "color-text-info":           "color.blue.700"
}
```

### 5.4 Feedback / Status Tokens

```json
{
  "color-feedback-background-success":       "color.green.50",
  "color-feedback-background-success-bold":  "color.green.600",
  "color-feedback-foreground-success":       "color.green.700",
  "color-feedback-border-success":           "color.green.200",
  "color-feedback-icon-success":             "color.green.600",

  "color-feedback-background-warning":       "color.yellow.50",
  "color-feedback-background-warning-bold":  "color.yellow.400",
  "color-feedback-foreground-warning":       "color.yellow.800",
  "color-feedback-border-warning":           "color.yellow.200",
  "color-feedback-icon-warning":             "color.yellow.500",

  "color-feedback-background-danger":        "color.red.50",
  "color-feedback-background-danger-bold":   "color.red.600",
  "color-feedback-foreground-danger":        "color.red.700",
  "color-feedback-border-danger":            "color.red.200",
  "color-feedback-icon-danger":              "color.red.600",

  "color-feedback-background-info":          "color.blue.50",
  "color-feedback-background-info-bold":     "color.blue.600",
  "color-feedback-foreground-info":          "color.blue.700",
  "color-feedback-border-info":              "color.blue.200",
  "color-feedback-icon-info":                "color.blue.600"
}
```

### 5.5 Border Tokens

```json
{
  "color-border-default":   "color.neutral.200",
  "color-border-strong":    "color.neutral.300",
  "color-border-stronger":  "color.neutral.400",
  "color-border-subtle":    "color.neutral.100",
  "color-border-inverse":   "color.neutral.700",
  "color-border-focus":     "color.blue.500",
  "color-border-danger":    "color.red.500",
  "color-border-success":   "color.green.500"
}
```

### 5.6 Spacing Semantic Tokens

```json
{
  "space-layout-page-gutter":   "space.6",
  "space-layout-section-gap":   "space.10",
  "space-layout-column-gap":    "space.6",

  "space-component-xs":  "space.1",
  "space-component-sm":  "space.2",
  "space-component-md":  "space.4",
  "space-component-lg":  "space.6",
  "space-component-xl":  "space.8",
  "space-component-2xl": "space.12"
}
```

---

## 6. Component Tokens

Component tokens are the most specific tier. They reference semantic tokens and allow per-component customization.

### 6.1 Button Tokens

```json
{
  "button-primary-background":          "color-action-background-primary",
  "button-primary-background-hover":    "color-action-background-primary-hover",
  "button-primary-background-pressed":  "color-action-background-primary-pressed",
  "button-primary-background-disabled": "color-action-background-primary-disabled",
  "button-primary-foreground":          "color-action-foreground-primary",
  "button-primary-foreground-disabled": "color-action-foreground-disabled",
  "button-primary-border":              "color-action-border-primary",
  "button-primary-focus-ring":          "color-action-border-focus-ring",

  "button-secondary-background":         "color-action-background-secondary",
  "button-secondary-background-hover":   "color-action-background-secondary-hover",
  "button-secondary-foreground":         "color-action-foreground-secondary",
  "button-secondary-border":             "color-action-border-secondary",

  "button-danger-background":            "color-action-background-danger",
  "button-danger-background-hover":      "color-action-background-danger-hover",
  "button-danger-foreground":            "color-action-foreground-danger",

  "button-size-sm-height":               "space.7",
  "button-size-sm-padding-horizontal":   "space.3",
  "button-size-sm-font-size":            "font.size.12",
  "button-size-md-height":               "space.9",
  "button-size-md-padding-horizontal":   "space.4",
  "button-size-md-font-size":            "font.size.14",
  "button-size-lg-height":               "space.11",
  "button-size-lg-padding-horizontal":   "space.5",
  "button-size-lg-font-size":            "font.size.16",

  "button-border-radius":                "radius.md",
  "button-font-weight":                  "font.weight.medium"
}
```

### 6.2 Input Tokens

```json
{
  "input-background":                   "color-surface-default",
  "input-background-disabled":          "color-surface-sunken",
  "input-foreground":                   "color-text-primary",
  "input-foreground-placeholder":       "color-text-placeholder",
  "input-foreground-disabled":          "color-text-disabled",
  "input-border":                       "color-border-strong",
  "input-border-hover":                 "color-border-stronger",
  "input-border-focus":                 "color-border-focus",
  "input-border-error":                 "color-border-danger",
  "input-border-success":               "color-border-success",
  "input-focus-ring":                   "color-action-border-focus-ring",
  "input-label-foreground":             "color-text-primary",
  "input-helper-foreground":            "color-text-secondary",
  "input-error-foreground":             "color-feedback-foreground-danger",
  "input-height-sm":                    "space.7",
  "input-height-md":                    "space.9",
  "input-height-lg":                    "space.11",
  "input-padding-horizontal":           "space.3",
  "input-border-radius":                "radius.md",
  "input-border-width":                 "1px"
}
```

### 6.3 Card Tokens

```json
{
  "card-background":           "color-surface-default",
  "card-background-hover":     "color-surface-raised",
  "card-border":               "color-border-default",
  "card-border-hover":         "color-border-strong",
  "card-shadow":               "shadow.sm",
  "card-shadow-hover":         "shadow.md",
  "card-radius":               "radius.xl",
  "card-padding":              "space-component-lg",
  "card-gap":                  "space-component-md"
}
```

---

## 7. Token Pipeline

### Figma → Code Flow

```
Figma Variables (Design)
         ↓
   Token Export Plugin
         ↓
   tokens.json (source of truth)
         ↓
   Style Dictionary Build
         ↙         ↘         ↘
CSS Custom     JS/TS      iOS Swift
Properties    Constants   & Android
                           XML
         ↓
   npm publish @nexus-ds/tokens
         ↓
   Consumed by all framework libs
```

### CSS Output Example

```css
:root {
  /* Global Tokens */
  --nexus-color-blue-600: #2563EB;
  --nexus-space-4: 16px;

  /* Semantic Tokens */
  --nexus-color-action-background-primary: var(--nexus-color-blue-600);
  --nexus-color-text-primary: #0F172A;

  /* Component Tokens */
  --nexus-button-primary-background: var(--nexus-color-action-background-primary);
}

[data-theme="dark"] {
  --nexus-color-action-background-primary: #3B82F6;
  --nexus-color-text-primary: #F8FAFC;
}

[data-theme="high-contrast"] {
  --nexus-color-action-background-primary: #000000;
  --nexus-color-text-primary: #FFFFFF;
}
```

### JavaScript / TypeScript Output Example

```typescript
export const tokens = {
  color: {
    action: {
      background: {
        primary: 'var(--nexus-color-action-background-primary)',
        primaryHover: 'var(--nexus-color-action-background-primary-hover)',
      }
    }
  },
  space: {
    component: {
      md: 'var(--nexus-space-component-md)',
    }
  }
} as const;
```

---

## 8. Token Governance

### Token Request Process

1. Designer identifies a new token need
2. Submits token request via the design system portal
3. Core team reviews for consistency with existing token architecture
4. Token is designed at all three tiers (global → semantic → component)
5. Reviewed for dark/high-contrast modes
6. Token is added to Figma variables and tokens.json simultaneously
7. Published in next minor release

### Token Deprecation

When a token is deprecated:
1. Marked `@deprecated` in tokens.json with replacement token reference
2. Console warning added in CSS/JS build
3. Listed in CHANGELOG under `Deprecated Tokens`
4. Removed after 2 major version releases (minimum 6-month notice)

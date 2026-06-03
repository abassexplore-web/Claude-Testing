# Figma Architecture — Nexus Design System

---

## 1. Library Structure

Nexus maintains a **modular Figma library system** — separated by concern rather than a single monolithic file. This allows teams to subscribe to only what they need and reduces merge conflicts.

### Library Files

| Library File | Contents | Audience |
|-------------|----------|----------|
| `Nexus — Tokens` | Variables, color styles, text styles, effect styles | All |
| `Nexus — Icons` | 1,200+ icon components | All |
| `Nexus — Core` | Primitive + composite components | All |
| `Nexus — Enterprise` | Enterprise-specific components (KPI, Monitoring, etc.) | Enterprise teams |
| `Nexus — Data Viz` | Chart components and data visualization | Analytics teams |
| `Nexus — AI` | AI components (Chat, Confidence, Prompt, etc.) | AI product teams |
| `Nexus — Patterns` | Page templates, layout patterns | Product design |

---

## 2. Variables Architecture

Nexus uses Figma's native **Variables** feature for all design tokens.

### Variable Collections

```
Collections:
├── 🎨 Primitives
│   ├── Mode: Default
│   └── Groups: Color, Space, Radius, Shadow, Typography
│
├── 🔤 Semantic
│   ├── Mode: Light (default)
│   ├── Mode: Dark
│   ├── Mode: High Contrast
│   └── Groups: Color/Action, Color/Surface, Color/Text, Color/Border, Color/Feedback
│
├── 📦 Components
│   ├── Mode: Default
│   └── Groups: Button, Input, Card, Table, Badge, ...
│
└── 🏢 Brand
    ├── Mode: Nexus (default)
    ├── Mode: [Client Brand A]
    ├── Mode: [Client Brand B]
    └── Groups: Primary, Secondary, Accent
```

### Variable Naming in Figma

Variables use the same naming structure as code tokens, with `/` as separator:

```
Color/Primitives/Blue/600          → #2563EB
Color/Semantic/Action/Background/Primary  → references Blue/600
Color/Component/Button/Primary/Background → references Action/Background/Primary

Space/Primitive/4                  → 4
Space/Component/Button/Padding-Horizontal → references Primitive/12

Radius/Primitive/MD                → 6
Radius/Component/Button            → references MD
```

---

## 3. Component Organization

### Frame Structure

```
Nexus — Core.fig
│
├── 🗂 Foundation
│   ├── Color Swatches
│   ├── Typography Specimens
│   ├── Spacing Scale
│   └── Elevation Scale
│
├── 🗂 Components
│   ├── 📁 Inputs
│   │   ├── Text Field
│   │   ├── Text Area
│   │   ├── Select
│   │   ├── Multi-Select
│   │   ├── Checkbox
│   │   ├── Radio
│   │   ├── Toggle
│   │   ├── Date Picker
│   │   └── File Upload
│   │
│   ├── 📁 Actions
│   │   ├── Button
│   │   ├── Icon Button
│   │   ├── Split Button
│   │   ├── FAB
│   │   └── Link
│   │
│   ├── 📁 Navigation
│   │   ├── Top Nav
│   │   ├── Side Nav
│   │   ├── Breadcrumb
│   │   ├── Tabs
│   │   ├── Pagination
│   │   └── Stepper
│   │
│   ├── 📁 Feedback
│   │   ├── Alert
│   │   ├── Toast
│   │   ├── Banner
│   │   ├── Progress
│   │   └── Skeleton
│   │
│   ├── 📁 Data Display
│   │   ├── Table
│   │   ├── Data Grid
│   │   ├── Card
│   │   ├── List
│   │   ├── Accordion
│   │   ├── Tree View
│   │   └── Timeline
│   │
│   └── 📁 Overlays
│       ├── Modal
│       ├── Dialog
│       ├── Drawer
│       ├── Popover
│       └── Tooltip
│
├── 🗂 Patterns
│   ├── Authentication
│   ├── User Management
│   ├── Settings
│   ├── Dashboard
│   └── Data Tables
│
└── 🗂 Documentation
    ├── Usage Examples
    ├── Do's and Don'ts
    └── Handoff Notes
```

---

## 4. Component Structure Convention

Every Nexus component in Figma follows a strict structure:

### Component Naming

```
[Component Name] / [Variant 1] / [Variant 2] / [State]

Examples:
Button / Primary / Large / Default
Button / Primary / Large / Hover
Button / Primary / Large / Disabled
Button / Primary / Large / Loading
TextField / Default / Medium / Error
Card / Default / — / Selected
```

### Required Layers

Every component frame must contain:

```
Component Frame
├── [Background / Container layer]
├── Content (group)
│   ├── Leading element (optional, auto-hidden when empty)
│   ├── Label / Content
│   └── Trailing element (optional, auto-hidden when empty)
└── States (variants frame or separate)
```

### Auto Layout Rules

All components must use **Auto Layout** for:
- Responsive resizing
- Easy spacing adjustments
- Consistent behavior across instances

```
Button component Auto Layout:
- Direction: Horizontal
- Gap: 8px (via space token)
- Padding: 0 12px (via space token)
- Alignment: Center
- Hug contents width by default
- Fixed height per size variant
```

---

## 5. Figma Variables → Code Pipeline

```
Figma Variables (Source)
         │
         ▼
Figma REST API / Variables Plugin
         │
         ▼
tokens.json (raw export)
         │
         ▼
Style Dictionary transform
         │
    ┌────┴──────────────┐
    ▼         ▼         ▼
 CSS vars   JS/TS     iOS/Android
```

### Figma Plugin for Token Export

We use a custom Figma plugin (`nexus-tokens-export`) that:
1. Reads all Variables from all collections
2. Resolves aliases (semantic → primitive values)
3. Exports to `tokens.json` with metadata
4. Optionally pushes directly to the design system GitHub repo via API

---

## 6. Figma Branching Strategy

### Branch Model

```
main (always published, stable)
├── release/1.1.0 (upcoming release staging)
│   ├── feature/button-icon-only-variant
│   ├── feature/date-range-picker-v2
│   └── fix/modal-focus-trap
│
└── feature/ai-components-v2 (longer-running work)
```

### Branch Rules

1. **Main** is always the published library — no WIP on main
2. **Feature branches** for all changes
3. PR review required before merging to main
4. **Component changes require design + engineering sign-off**
5. **Breaking changes** (component renaming, variant removal) require 2-sprint notice

---

## 7. Figma Component Annotations

Every component page includes:

```
┌──────────────────────────────────────────────────────────────┐
│ 📝 ANATOMY                                                    │
│ [Annotated component diagram showing all parts numbered]      │
├──────────────────────────────────────────────────────────────┤
│ ✅ DO                          ❌ DON'T                       │
│ [Do example]                   [Don't example]                │
├──────────────────────────────────────────────────────────────┤
│ ♿ ACCESSIBILITY NOTES                                        │
│ - Role: button                                               │
│ - Keyboard: Enter/Space to activate                          │
│ - Screen reader: Announces label + state                     │
├──────────────────────────────────────────────────────────────┤
│ 🔗 CODE LINK                                                  │
│ @nexus-ds/core > Button                                      │
│ Storybook: nexus.design/storybook/button                     │
└──────────────────────────────────────────────────────────────┘
```

---

## 8. Handoff Workflow

### Design-to-Dev Handoff

1. Designer creates screen/feature in Figma using library components
2. Uses **Nexus Variables** (no hardcoded values)
3. Adds **Handoff annotations** (interactions, edge cases, states)
4. Marks frame as **Ready for dev** in Figma status
5. Creates Jira/GitHub ticket linking to Figma frame
6. Developer uses **Dev Mode** in Figma to inspect tokens and properties
7. Developer references Storybook for component API and examples
8. Design review in PR before merge

### What Developers Get in Dev Mode

- **Token names** instead of raw values (e.g., "button-primary-background" not "#2563EB")
- **Auto Layout** properties mapped to CSS flexbox
- **Variable** names for all fills, strokes, effects
- **Component** props linked to Storybook via Code Connect

---

## 9. Figma Code Connect

Nexus uses **Figma Code Connect** to link Figma components to React components, so developers see real code snippets in Dev Mode.

### Code Connect Setup

```typescript
// figma.config.ts
import { figmaCodeConnect } from '@figma/code-connect';
import { Button } from '@nexus-ds/core';

figmaCodeConnect(Button, 'https://figma.com/file/.../Button', {
  props: {
    variant: figmaCodeConnect.enum('Variant', {
      'Primary': 'primary',
      'Secondary': 'secondary',
      'Tertiary': 'tertiary',
      'Danger': 'danger',
    }),
    size: figmaCodeConnect.enum('Size', {
      'Small': 'sm',
      'Medium': 'md',
      'Large': 'lg',
    }),
    disabled: figmaCodeConnect.boolean('Disabled'),
    loading: figmaCodeConnect.boolean('Loading'),
    label: figmaCodeConnect.string('Label'),
  },
  example: ({ variant, size, disabled, loading, label }) => (
    <Button
      variant={variant}
      size={size}
      disabled={disabled}
      loading={loading}
    >
      {label}
    </Button>
  ),
});
```

---

## 10. Version Control

### Figma Library Versioning

| Action | Version Bump |
|--------|-------------|
| New component added | Minor (0.X.0) |
| Component variant added | Minor (0.X.0) |
| Token added | Minor (0.X.0) |
| Bug fix | Patch (0.0.X) |
| Component renamed | Major (X.0.0) |
| Variant removed | Major (X.0.0) |
| Token renamed | Major (X.0.0) |

### Figma Version Tags

Every release is tagged in Figma with:
- Version number (e.g., `v1.2.0`)
- Date
- Release notes link
- Breaking changes (if any)

### Publishing Checklist

- [ ] All new/modified components have Auto Layout
- [ ] All values use Variables (no hardcoded colors/spacing)
- [ ] Dark mode and High Contrast modes work
- [ ] Component anatomy and annotations updated
- [ ] Do's and Don'ts examples updated
- [ ] Code Connect updated for changed components
- [ ] Version history note added
- [ ] Team notification sent in #design-system Slack

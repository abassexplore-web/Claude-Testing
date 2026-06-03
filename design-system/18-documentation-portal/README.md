# Documentation Portal — Nexus Design System

---

## 1. Portal Vision

The Nexus documentation portal is a **world-class, Carbon-inspired documentation experience** — the primary destination for every designer, engineer, and product manager working with Nexus. It is fast, searchable, interactive, and beautiful.

> Reference: IBM Carbon Design System (carbondesignsystem.com), Atlassian Design System (atlassian.design), Radix UI (radix-ui.com)

---

## 2. Site Architecture

```
nexus.design/
│
├── /                          # Home — Hero, quick links, what's new
│
├── /getting-started/
│   ├── /overview              # What is Nexus?
│   ├── /designers             # Designer quick start
│   ├── /developers            # Developer quick start
│   ├── /react                 # React installation + setup
│   ├── /angular               # Angular setup
│   ├── /vue                   # Vue setup
│   ├── /figma                 # Figma library access
│   └── /faq                   # Frequently asked questions
│
├── /foundations/
│   ├── /tokens                # Design tokens + explorer
│   ├── /color                 # Color system + palette
│   ├── /typography            # Type scale + specimens
│   ├── /grid                  # Grid + layout system
│   ├── /iconography           # Icon library + search
│   ├── /motion                # Animation standards
│   └── /elevation             # Shadow + depth system
│
├── /components/
│   ├── /[component-name]      # Individual component pages
│   │   ├── Overview
│   │   ├── Usage              # Guidelines, do/don't
│   │   ├── Code               # API reference + examples
│   │   ├── Accessibility      # A11y spec
│   │   └── Figma              # Figma usage
│   └── /overview              # All components grid
│
├── /patterns/
│   ├── /authentication
│   ├── /data-entry
│   ├── /navigation
│   ├── /search
│   ├── /notifications
│   ├── /dashboards
│   ├── /ai-workflows
│   └── /...
│
├── /accessibility/
│   ├── /overview              # Accessibility philosophy
│   ├── /wcag                  # WCAG 2.2 compliance matrix
│   ├── /keyboard              # Keyboard patterns
│   ├── /screen-readers        # Screen reader support
│   ├── /testing               # Testing guide
│   └── /vpat                  # Voluntary Product Accessibility Template
│
├── /resources/
│   ├── /figma                 # Figma library links
│   ├── /icons                 # Icon download + search
│   ├── /design-kit            # Design kit download
│   ├── /storybook             # Storybook link
│   └── /github                # GitHub link
│
├── /changelog/                # Version history
│   ├── /[version]             # Individual version notes
│   └── /migration/[v-to-v]    # Migration guides
│
└── /ai-assistant/             # Embedded AI assistant page
```

---

## 3. Component Documentation Page Structure

Every component page follows this standard layout:

```
nexus.design/components/button

┌─────────────────────────────────────────────────────────────────┐
│ [Logo] Nexus DS   [Search...]          [Dark mode] [GitHub]      │
├──────────────┬──────────────────────────────────────────────────┤
│ Foundations  │  Button                            v1.0.0 Stable │
│ Components ▼ │  ─────────────────────────────────────────────── │
│   Inputs     │  Buttons trigger actions when clicked.           │
│   Actions ▼  │  Use the right variant to communicate hierarchy.  │
│   ► Button   │                                                   │
│   Icon Button│  ┌──── Overview ─── Usage ─── Code ─── A11y ──┐  │
│   Split Btn  │  │                                             │  │
│   FAB        │  │  [Interactive Preview]                      │  │
│   Navigation │  │                                             │  │
│   Feedback   │  │  [Primary]  [Secondary]  [Tertiary]         │  │
│   ...        │  │  [Danger]   [Loading]    [Disabled]         │  │
│              │  │                                             │  │
│ Patterns     │  │  ┌─ Controls ──────────────────────────┐   │  │
│ Accessibility│  │  │ Variant: [Primary ▼]                │   │  │
│ Resources    │  │  │ Size: [Medium ▼]                    │   │  │
│              │  │  │ Loading: [Off ●──○]                 │   │  │
│              │  │  └─────────────────────────────────────┘   │  │
│              │  │                                             │  │
│              │  │  [Copy code]                                │  │
│              │  │  <Button variant="primary">Label</Button>   │  │
│              │  └─────────────────────────────────────────────┘  │
│              │                                                   │
│              │  [On this page]                                   │
│              │  • Overview                                       │
│              │  • Anatomy                                        │
│              │  • Variants                                       │
│              │  • States                                         │
│              │  • Usage guidelines                               │
│              │  • API reference                                  │
│              │  • Accessibility                                  │
└──────────────┴──────────────────────────────────────────────────┘
```

---

## 4. Interactive Playground

Every component page includes a live code playground:

```tsx
// Embedded in the documentation portal

import { Playground } from '@nexus-ds/docs-components';

<Playground
  component={Button}
  defaultProps={{
    variant: 'primary',
    size: 'md',
    children: 'Click me',
  }}
  controls={[
    {
      prop: 'variant',
      type: 'select',
      options: ['primary', 'secondary', 'tertiary', 'danger'],
    },
    {
      prop: 'size',
      type: 'select',
      options: ['sm', 'md', 'lg'],
    },
    {
      prop: 'disabled',
      type: 'boolean',
    },
    {
      prop: 'loading',
      type: 'boolean',
    },
    {
      prop: 'children',
      type: 'string',
      label: 'Label',
    },
  ]}
  codeTemplate={({ variant, size, disabled, loading, children }) => `
<Button
  variant="${variant}"
  size="${size}"${disabled ? '\n  disabled' : ''}${loading ? '\n  loading' : ''}
>
  ${children}
</Button>
  `}
  frameworks={['react', 'vue', 'angular', 'html']}
  showA11yPanel
/>
```

---

## 5. Token Explorer

An interactive tool for browsing and copying tokens:

```
nexus.design/foundations/tokens

┌─────────────────────────────────────────────────────────────────┐
│ Token Explorer                                                  │
│ [Search tokens...] [Category ▼] [Theme: Light ▼]               │
├─────────────────────────────────────────────────────────────────┤
│ COLOR TOKENS                                                    │
│                                                                 │
│ Action                                                          │
│ ┌───────────────────────────────────────────────────────────┐  │
│ │ ██ color-action-background-primary    #2563EB  [Copy]    │  │
│ │    → color.blue.600                                       │  │
│ │                                                           │  │
│ │ ██ color-action-background-primary-hover  #1D4ED8  [Copy]│  │
│ │    → color.blue.700                                       │  │
│ └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│ Surface                                                         │
│ ┌───────────────────────────────────────────────────────────┐  │
│ │ ██ color-surface-default              #FFFFFF  [Copy]    │  │
│ └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 6. Icon Library

```
nexus.design/resources/icons

┌─────────────────────────────────────────────────────────────────┐
│ Icon Library — 1,200+ icons                                     │
│ [Search icons...] [Category: All ▼] [Size: 24 ▼] [Style ▼]     │
├─────────────────────────────────────────────────────────────────┤
│ [Grid of icons]                                                 │
│                                                                 │
│  🏠 home        ✏️ edit        🗑️ trash       📁 folder         │
│  ⚙️ settings    👤 user        📊 chart       🔔 bell           │
│  ➕ plus        ✕ close        ← arrow-left   → arrow-right    │
│  ...                                                           │
├─────────────────────────────────────────────────────────────────┤
│ When icon is clicked:                                           │
│ ┌───────────────────────────────────────────────────────────┐  │
│ │ [Large icon preview]  home                                │  │
│ │ Category: Navigation                                      │  │
│ │                                                           │  │
│ │ React:  <Icon name="home" />                    [Copy]   │  │
│ │ SVG:    [Download SVG]                                    │  │
│ │ PNG:    [Download 16px] [24px] [32px]                     │  │
│ └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 7. Technical Stack

### Portal Built With

| Technology | Purpose |
|------------|---------|
| **Next.js 15** | Framework (App Router, SSG, ISR) |
| **TypeScript** | Type safety |
| **MDX** | Component documentation authoring |
| **@nexus-ds/react** | Uses its own component library |
| **Shiki** | Syntax highlighting |
| **Algolia DocSearch** | Search |
| **Vercel** | Hosting + Edge network |
| **Chromatic** | Visual testing |
| **Plausible** | Privacy-first analytics |

### Performance Targets

| Metric | Target |
|--------|--------|
| Lighthouse Performance | 95+ |
| First Contentful Paint | < 1.5s |
| Largest Contentful Paint | < 2.5s |
| Cumulative Layout Shift | < 0.05 |
| Time to Interactive | < 3.5s |

### Accessibility Targets

| Standard | Target |
|----------|--------|
| WCAG 2.2 | AA (documentation portal itself) |
| Keyboard navigation | All pages fully navigable |
| Screen reader | Fully compatible |
| Color contrast | 4.5:1+ throughout |

---

## 8. Search Implementation

The portal uses **Algolia DocSearch** with custom indexing:

```typescript
// algolia-config.ts
export const algoliaConfig = {
  appId: process.env.ALGOLIA_APP_ID!,
  apiKey: process.env.ALGOLIA_SEARCH_KEY!,
  indexName: 'nexus-docs',
  contextualSearch: true,
  searchParameters: {
    facetFilters: ['version:latest'],
  },
  // Custom snippets
  insights: true,
};

// Search result ranking
// 1. Component name matches
// 2. Token name matches
// 3. Body text matches
// 4. Code example matches
```

---

## 9. AI Assistant Integration

The documentation portal includes an embedded AI assistant (see Section 17).

```tsx
// Embedded in every page
<AIAssistant
  context={{
    currentPage: pageMetadata,
    component: currentComponent,
    tokens: relevantTokens,
  }}
  suggestions={[
    'How do I use this component?',
    'What\'s the accessibility requirement?',
    'Show me a code example',
    'What token should I use for...?',
  ]}
  model="claude-haiku-4-5-20251001"  // Fast model for quick answers
  fallbackToSearch  // Falls back to Algolia search if AI is unavailable
/>
```

---

## 10. Content Governance

### Documentation Standards

| Requirement | Standard |
|-------------|----------|
| Code examples | All examples must be copy-paste ready and tested |
| Screenshots | Light mode screenshots; dark mode where relevant |
| Changelog | Must be updated for every release |
| Deprecation notices | Must be visible on deprecated component pages |
| Accessibility | Portal itself must maintain WCAG AA |

### Content Review Process

1. Any doc change goes through a PR review
2. Docs for new components require Core Team sign-off
3. Breaking changes require migration guide before announcement
4. Documentation writer reviews all user-facing copy for clarity

### Versioned Documentation

The portal maintains documentation for:
- **Latest** (default) — Current stable release
- **Previous major** — For teams on older versions
- **Next** (beta) — Pre-release preview

```
nexus.design/v1/components/button  → v1.x docs
nexus.design/components/button     → latest (v2.x)
nexus.design/next/components/button → pre-release
```

# Design-to-Code Strategy — Nexus Design System

---

## 1. Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    DESIGN LAYER (Figma)                         │
│                                                                 │
│  Variables → tokens.json → @nexus-ds/tokens                    │
│  Components → Code Connect → Dev Mode Snippets                  │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│               TOKEN PIPELINE (Style Dictionary)                 │
│                                                                 │
│  tokens.json → CSS Custom Properties                           │
│             → JavaScript/TypeScript Constants                  │
│             → iOS Swift (SwiftUI)                              │
│             → Android (XML Resources)                          │
│             → Tailwind config extension                        │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                  COMPONENT PACKAGES                             │
│                                                                 │
│  @nexus-ds/react    @nexus-ds/angular    @nexus-ds/vue          │
│  @nexus-ds/web-components  @nexus-ds/ios  @nexus-ds/android     │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    DOCUMENTATION                                │
│                                                                 │
│  Storybook → Auto-generated API docs + examples                │
│  nexus.design → Documentation portal                           │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. React Implementation

### Package Structure

```
@nexus-ds/react/
├── src/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.test.tsx
│   │   │   ├── Button.a11y.test.tsx
│   │   │   ├── Button.stories.tsx
│   │   │   └── index.ts
│   │   └── ...
│   ├── hooks/
│   │   ├── useReducedMotion.ts
│   │   ├── useFocusTrap.ts
│   │   ├── useAnnouncer.ts
│   │   └── ...
│   ├── utils/
│   │   ├── aria.ts
│   │   ├── keyboard.ts
│   │   └── ...
│   ├── types/
│   │   └── common.ts
│   ├── NexusProvider.tsx
│   └── index.ts
├── package.json
└── tsconfig.json
```

### NexusProvider

```tsx
// App root setup
import { NexusProvider } from '@nexus-ds/react';
import '@nexus-ds/tokens/css/nexus.css';

function App() {
  return (
    <NexusProvider
      theme="light"                  // 'light' | 'dark' | 'high-contrast' | 'auto'
      density="default"              // 'comfortable' | 'default' | 'compact'
      locale="en-US"                 // For date/number formatting
      dir="ltr"                      // 'ltr' | 'rtl'
      toastPosition="top-right"
      a11yAnnouncer                  // Enables ARIA live region announcer
    >
      <Router>
        <YourApplication />
      </Router>
    </NexusProvider>
  );
}
```

### Component Implementation Pattern

```tsx
// Button.tsx — reference implementation

import React, { forwardRef } from 'react';
import { Spinner } from '../Spinner';
import { cn } from '../../utils/cn';
import type { ButtonProps } from './Button.types';

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      type = 'button',
      disabled = false,
      loading = false,
      loadingText,
      fullWidth = false,
      leadingIcon,
      trailingIcon,
      href,
      target,
      rel,
      children,
      className,
      onClick,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    const classes = cn(
      'nx-btn',
      `nx-btn--${variant}`,
      `nx-btn--${size}`,
      { 'nx-btn--full-width': fullWidth },
      { 'nx-btn--loading': loading },
      { 'nx-btn--icon-only': !children },
      className
    );

    const content = (
      <>
        {loading ? (
          <Spinner size={size === 'sm' ? 'xs' : 'sm'} aria-hidden />
        ) : leadingIcon ? (
          <span className="nx-btn__leading-icon" aria-hidden>
            {leadingIcon}
          </span>
        ) : null}

        {children && (
          <span className="nx-btn__label">
            {loading && loadingText ? loadingText : children}
          </span>
        )}

        {!loading && trailingIcon && (
          <span className="nx-btn__trailing-icon" aria-hidden>
            {trailingIcon}
          </span>
        )}
      </>
    );

    if (href && !isDisabled) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          target={target}
          rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
          className={classes}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
          {target === '_blank' && (
            <span className="nx-visually-hidden"> (opens in new tab)</span>
          )}
        </a>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={loading}
        className={classes}
        onClick={isDisabled ? undefined : onClick}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = 'Button';
export { Button };
```

---

## 3. Angular Implementation

```typescript
// button.component.ts
import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
  HostBinding,
  HostListener,
} from '@angular/core';

@Component({
  selector: 'nx-button, a[nx-button]',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  @Input() variant: 'primary' | 'secondary' | 'tertiary' | 'danger' = 'primary';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() disabled = false;
  @Input() loading = false;
  @Input() loadingText?: string;
  @Input() fullWidth = false;
  @Input() type: 'button' | 'submit' | 'reset' = 'button';

  @Output() buttonClick = new EventEmitter<MouseEvent>();

  @HostBinding('class.nx-btn--full-width')
  get isFullWidth() { return this.fullWidth; }

  @HostBinding('attr.aria-busy')
  get ariaBusy() { return this.loading || null; }

  @HostBinding('attr.disabled')
  get isDisabled() { return (this.disabled || this.loading) || null; }

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent) {
    if (!this.disabled && !this.loading) {
      this.buttonClick.emit(event);
    }
  }
}
```

```html
<!-- button.component.html -->
<ng-container *ngIf="loading">
  <nx-spinner [size]="size === 'sm' ? 'xs' : 'sm'" aria-hidden="true"></nx-spinner>
</ng-container>

<ng-content select="[leadingIcon]" *ngIf="!loading"></ng-content>

<span class="nx-btn__label">
  <ng-container *ngIf="loading && loadingText; else defaultContent">
    {{ loadingText }}
  </ng-container>
  <ng-template #defaultContent>
    <ng-content></ng-content>
  </ng-template>
</span>

<ng-content select="[trailingIcon]" *ngIf="!loading"></ng-content>
```

---

## 4. Vue Implementation

```vue
<!-- NxButton.vue -->
<template>
  <component
    :is="href ? 'a' : 'button'"
    :type="href ? undefined : type"
    :href="href"
    :disabled="isDisabled || undefined"
    :aria-disabled="isDisabled"
    :aria-busy="loading"
    :class="buttonClasses"
    @click="handleClick"
  >
    <NxSpinner v-if="loading" :size="size === 'sm' ? 'xs' : 'sm'" aria-hidden="true" />
    <span v-else-if="$slots.leadingIcon" class="nx-btn__leading-icon" aria-hidden="true">
      <slot name="leadingIcon" />
    </span>

    <span class="nx-btn__label">
      <template v-if="loading && loadingText">{{ loadingText }}</template>
      <slot v-else />
    </span>

    <span v-if="!loading && $slots.trailingIcon" class="nx-btn__trailing-icon" aria-hidden="true">
      <slot name="trailingIcon" />
    </span>
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { ButtonVariant, ButtonSize } from './types';

interface Props {
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
  loadingText?: string;
  fullWidth?: boolean;
  href?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
  fullWidth: false,
});

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();

const isDisabled = computed(() => props.disabled || props.loading);

const buttonClasses = computed(() => [
  'nx-btn',
  `nx-btn--${props.variant}`,
  `nx-btn--${props.size}`,
  { 'nx-btn--full-width': props.fullWidth },
  { 'nx-btn--loading': props.loading },
]);

function handleClick(event: MouseEvent) {
  if (!isDisabled.value) {
    emit('click', event);
  }
}
</script>
```

---

## 5. Web Components

```typescript
// nx-button.ts — Framework-agnostic Web Component
import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

@customElement('nx-button')
export class NxButton extends LitElement {
  static styles = css`/* imported from nx-button.css */`;

  @property() variant: 'primary' | 'secondary' | 'danger' = 'primary';
  @property() size: 'sm' | 'md' | 'lg' = 'md';
  @property({ type: Boolean }) disabled = false;
  @property({ type: Boolean }) loading = false;
  @property({ attribute: 'loading-text' }) loadingText?: string;

  private handleClick(event: MouseEvent) {
    if (this.disabled || this.loading) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    this.dispatchEvent(new CustomEvent('nx-click', { detail: event, bubbles: true }));
  }

  render() {
    return html`
      <button
        type="button"
        ?disabled=${this.disabled || this.loading}
        aria-busy=${this.loading}
        class=${classMap({
          'nx-btn': true,
          [`nx-btn--${this.variant}`]: true,
          [`nx-btn--${this.size}`]: true,
          'nx-btn--loading': this.loading,
        })}
        @click=${this.handleClick}
      >
        ${this.loading ? html`<nx-spinner size="sm"></nx-spinner>` : ''}
        <span class="nx-btn__label">
          ${this.loading && this.loadingText ? this.loadingText : html`<slot></slot>`}
        </span>
      </button>
    `;
  }
}
```

---

## 6. Storybook Documentation

### Story Template

```tsx
// Button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@nexus-ds/react';
import { PlusIcon, TrashIcon } from '@nexus-ds/icons/react';

const meta: Meta<typeof Button> = {
  title: 'Components/Actions/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'The Button component triggers actions when clicked. It communicates what will happen and reflects the system\'s response.',
      },
    },
    a11y: {
      config: {
        rules: [
          { id: 'color-contrast', enabled: true },
          { id: 'button-name', enabled: true },
        ],
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary', 'danger'],
      description: 'Visual hierarchy level',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    children: 'Create project',
    variant: 'primary',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-3 flex-wrap">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="tertiary">Tertiary</Button>
      <Button variant="danger">Danger</Button>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div className="flex gap-3">
      <Button variant="primary" leadingIcon={<PlusIcon />}>Create</Button>
      <Button variant="danger" leadingIcon={<TrashIcon />}>Delete</Button>
    </div>
  ),
};

export const Loading: Story = {
  args: {
    children: 'Save changes',
    loading: true,
    loadingText: 'Saving...',
  },
};

export const Disabled: Story = {
  args: {
    children: 'Disabled button',
    disabled: true,
  },
};
```

---

## 7. Token Pipeline (Style Dictionary)

```javascript
// style-dictionary.config.js
module.exports = {
  source: ['tokens/**/*.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      prefix: 'nexus',
      buildPath: 'dist/css/',
      files: [
        {
          destination: 'nexus.css',
          format: 'css/variables',
          options: {
            outputReferences: true,
            selector: ':root',
          },
        },
        {
          destination: 'nexus-dark.css',
          format: 'css/variables',
          filter: token => token.attributes.theme === 'dark',
          options: {
            selector: '[data-theme="dark"]',
          },
        },
        {
          destination: 'nexus-high-contrast.css',
          format: 'css/variables',
          filter: token => token.attributes.theme === 'high-contrast',
          options: {
            selector: '[data-theme="high-contrast"]',
          },
        },
      ],
    },
    js: {
      transformGroup: 'js',
      buildPath: 'dist/js/',
      files: [
        {
          destination: 'tokens.cjs.js',
          format: 'javascript/module',
        },
        {
          destination: 'tokens.esm.js',
          format: 'javascript/es6',
        },
        {
          destination: 'tokens.d.ts',
          format: 'typescript/module-declarations',
        },
      ],
    },
    ios: {
      transformGroup: 'ios-swift',
      buildPath: 'dist/ios/',
      files: [
        {
          destination: 'NexusTokens.swift',
          format: 'ios-swift/class.swift',
        },
      ],
    },
    android: {
      transformGroup: 'android',
      buildPath: 'dist/android/',
      files: [
        {
          destination: 'colors.xml',
          format: 'android/colors',
        },
        {
          destination: 'dimens.xml',
          format: 'android/dimens',
        },
      ],
    },
  },
};
```

---

## 8. CI/CD Integration

```yaml
# .github/workflows/design-system-ci.yml
name: Nexus Design System CI

on:
  push:
    branches: [main, 'release/**']
  pull_request:
    branches: [main]

jobs:
  # 1. Build & Test
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run build:tokens
      - run: npm run build:core
      - run: npm run test --workspace=@nexus-ds/core
      - run: npm run test:a11y --workspace=@nexus-ds/core

  # 2. Visual Regression Testing
  visual-regression:
    runs-on: ubuntu-latest
    needs: build-and-test
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build:storybook
      - uses: chromaui/action@v1
        with:
          projectToken: ${{ secrets.CHROMATIC_PROJECT_TOKEN }}
          exitZeroOnChanges: true

  # 3. Accessibility Testing
  accessibility:
    runs-on: ubuntu-latest
    needs: build-and-test
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run test:a11y:integration
      - run: npx pa11y-ci --config .pa11yci.json

  # 4. Bundle Size Check
  bundle-size:
    runs-on: ubuntu-latest
    needs: build-and-test
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build
      - uses: preactjs/compressed-size-action@v2
        with:
          repo-token: ${{ secrets.GITHUB_TOKEN }}
          pattern: './packages/core/dist/**/*.{js,css}'

  # 5. Publish (on release)
  publish:
    if: github.ref == 'refs/heads/main'
    needs: [build-and-test, visual-regression, accessibility, bundle-size]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build
      - run: npm run changeset:publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

---

## 9. AI Code Generation Integration

Nexus is designed to work with AI code generators (GitHub Copilot, Cursor, Claude).

### `.cursorrules` / `.copilotinstructions`

```markdown
# Nexus Design System Rules

When writing React/TypeScript code for this project:

1. Always import components from @nexus-ds/react
2. Always import icons from @nexus-ds/icons/react
3. Never hardcode colors — use CSS custom properties or tokens
4. Use the NexusProvider at the app root
5. Use semantic tokens not primitive tokens in component styles
6. Every interactive element needs accessible labels
7. Follow the component API patterns in the Nexus Storybook

## Component imports
- Buttons: import { Button, IconButton, SplitButton } from '@nexus-ds/react'
- Inputs: import { TextField, TextArea, Select, Checkbox } from '@nexus-ds/react'
- Overlays: import { Modal, Drawer, Popover, Tooltip } from '@nexus-ds/react'
- Feedback: import { Alert, Toast, Banner, Progress } from '@nexus-ds/react'
- Data: import { Table, DataGrid, Card } from '@nexus-ds/react'

## Never use
- Tailwind classes for colors (use CSS tokens instead)
- Custom z-index values (use --nx-z-* tokens)
- Hardcoded pixel values (use spacing tokens)
- <div> for interactive elements (use correct semantic elements)
```

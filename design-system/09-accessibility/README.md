# Accessibility Framework — Nexus Design System

---

## 1. Accessibility Mission

> **"Nexus is built for every human — regardless of ability, disability, context, or circumstance."**

Accessibility is not a compliance checkbox. It is the **ethical foundation** of the Nexus design system. Building accessible products is the right thing to do — and it is also good business: the global disability market represents over 1 billion people with $6 trillion in annual disposable income.

**Our standard:** Every Nexus component ships meeting **WCAG 2.2 Level AA** at minimum. Critical workflows and paths target **Level AAA**.

---

## 2. WCAG 2.2 Compliance Matrix

### Perceivable

| Criterion | Level | Description | Nexus Implementation |
|-----------|-------|-------------|---------------------|
| 1.1.1 Non-text Content | A | Text alternatives for non-text content | All icons/images have `alt` or `aria-label` |
| 1.2.1 Audio-only/Video-only | A | Captions or transcripts | Documentation requirement for media content |
| 1.2.3 Audio Description | A | Description of video content | Documentation requirement |
| 1.3.1 Info and Relationships | A | Structure conveyed programmatically | Semantic HTML in all components |
| 1.3.2 Meaningful Sequence | A | Logical reading order | DOM order matches visual order |
| 1.3.3 Sensory Characteristics | A | Instructions not solely visual | Icons paired with text/ARIA |
| 1.3.4 Orientation | AA | Content not restricted to orientation | All layouts support portrait+landscape |
| 1.3.5 Identify Input Purpose | AA | Autocomplete attributes on form fields | `autocomplete` on all standard inputs |
| 1.4.1 Use of Color | A | Color not only means of conveying info | Paired with icon+text always |
| 1.4.2 Audio Control | A | Audio can be paused/stopped | N/A (no auto-play audio) |
| 1.4.3 Contrast (Minimum) | AA | 4.5:1 normal text, 3:1 large text | Enforced in token system |
| 1.4.4 Resize Text | AA | Text resizable to 200% | Fluid layouts, rem/em units |
| 1.4.5 Images of Text | AA | No text in images | No raster text in components |
| 1.4.10 Reflow | AA | No horizontal scroll at 320px width | All layouts tested at 320px |
| 1.4.11 Non-text Contrast | AA | UI components 3:1 contrast | Borders, icons tested |
| 1.4.12 Text Spacing | AA | Text spacing adjustable | Flexible line-height, letter-spacing |
| 1.4.13 Content on Hover or Focus | AA | Dismissible, hoverable, persistent | Tooltips/popovers follow spec |

### Operable

| Criterion | Level | Description | Nexus Implementation |
|-----------|-------|-------------|---------------------|
| 2.1.1 Keyboard | A | All functionality keyboard accessible | Full keyboard support in every component |
| 2.1.2 No Keyboard Trap | A | No keyboard traps | Focus trapping only in modals (correct) |
| 2.1.4 Character Key Shortcuts | A | Single-char shortcuts can be remapped | All shortcuts use modifier keys |
| 2.2.1 Timing Adjustable | A | Time limits adjustable | Session timeout warnings with extension |
| 2.2.2 Pause, Stop, Hide | A | Moving content controllable | Animations respect `prefers-reduced-motion` |
| 2.3.1 Three Flashes | A | No content flashes > 3 times/sec | No flashing content |
| 2.4.1 Bypass Blocks | A | Skip navigation links | Skip-to-content links in all layouts |
| 2.4.2 Page Titled | A | Pages have descriptive titles | Dynamic title management |
| 2.4.3 Focus Order | A | Logical focus order | DOM order = visual order |
| 2.4.4 Link Purpose | A | Link purpose from context | Descriptive link text required |
| 2.4.5 Multiple Ways | AA | Multiple ways to find pages | Navigation + search + sitemap |
| 2.4.6 Headings and Labels | AA | Descriptive headings/labels | Semantic heading hierarchy enforced |
| 2.4.7 Focus Visible | AA | Focus indicator visible | 2px focus ring on all focusable elements |
| 2.4.11 Focus Not Obscured | AA | Focus not completely hidden | Sticky headers account for focus |
| 2.4.12 Focus Not Obscured (Enhanced) | AAA | Focus fully visible | Target for critical paths |
| 2.5.1 Pointer Gestures | A | Multi-point gestures have alternatives | All gestures have single-pointer alternatives |
| 2.5.2 Pointer Cancellation | A | Accidental activation preventable | Click on up-event, not down |
| 2.5.3 Label in Name | A | Visible label in accessible name | Button text = `aria-label` |
| 2.5.4 Motion Actuation | A | Motion-activated functions have alternatives | No motion-only controls |
| 2.5.7 Dragging Movements | AA | Drag operations have alternatives | Drag + click alternative for reordering |
| 2.5.8 Target Size (Minimum) | AA | Touch targets ≥ 24×24px | All targets ≥ 44×44px (exceed requirement) |

### Understandable

| Criterion | Level | Description | Nexus Implementation |
|-----------|-------|-------------|---------------------|
| 3.1.1 Language of Page | A | Page language identified | `lang` attribute on `<html>` |
| 3.1.2 Language of Parts | AA | Language of parts identified | `lang` on non-default language sections |
| 3.2.1 On Focus | A | No context change on focus | Focus doesn't trigger navigation |
| 3.2.2 On Input | A | No context change on input | No auto-submit without warning |
| 3.2.3 Consistent Navigation | AA | Navigation consistent across pages | Side nav identical across all pages |
| 3.2.4 Consistent Identification | AA | Components identified consistently | Icon+label combinations consistent |
| 3.3.1 Error Identification | A | Errors described in text | Error messages below fields |
| 3.3.2 Labels or Instructions | A | Input labels/instructions provided | All inputs labeled |
| 3.3.3 Error Suggestion | AA | Error correction suggestions | Specific correction in error messages |
| 3.3.4 Error Prevention | AA | Legal/financial confirmations | Confirmation dialogs for irreversible actions |
| 3.3.7 Redundant Entry | A | Don't ask for same info twice | Form pre-population |
| 3.3.8 Accessible Authentication (Min) | AA | No cognitive tests for auth | CAPTCHA alternatives required |

### Robust

| Criterion | Level | Description | Nexus Implementation |
|-----------|-------|-------------|---------------------|
| 4.1.1 Parsing | A | Valid HTML | HTML validation in CI |
| 4.1.2 Name, Role, Value | A | ARIA states/properties correct | Full ARIA implementation |
| 4.1.3 Status Messages | AA | Status messages programmatically determined | ARIA live regions |

---

## 3. Keyboard Navigation

### Global Keyboard Patterns

| Key | Action |
|-----|--------|
| `Tab` | Move focus forward |
| `Shift+Tab` | Move focus backward |
| `Enter` | Activate focused element (button, link) |
| `Space` | Activate button; toggle checkbox/switch |
| `Escape` | Close modal/popover/dropdown; cancel action |
| `Arrow Keys` | Navigate within composite components |
| `Home` | Go to first item |
| `End` | Go to last item |
| `Page Up/Down` | Scroll page; jump by larger increments in lists |

### Component-Specific Keyboard Patterns

#### Dropdown / Select

```
Open:           Enter / Space / Arrow Down
Navigate:       Arrow Up / Arrow Down
Select:         Enter
Close:          Escape / Tab
Jump to letter: Type letter key
```

#### Modal / Dialog

```
Open:           (Triggering button Enter/Space)
Navigate:       Tab (trapped within modal)
Close:          Escape / Close button Enter
Focus on open:  First focusable element (or modal heading)
Focus on close: Returns to trigger element
```

#### Tabs

```
Focus tab:      Tab (to tab list)
Navigate tabs:  Arrow Left / Arrow Right
Activate tab:   Enter (or automatic on arrow if activation is automatic)
Focus panel:    Tab (from tab to tab panel)
```

#### Data Grid

```
Cell navigation:    Arrow Keys
Edit cell:          F2 or Enter
Commit edit:        Enter or Tab
Cancel edit:        Escape
Select row:         Space
Select all:         Ctrl+A
Sort column:        Enter on column header
Filter:             Type in filter row
```

#### Date Picker

```
Open calendar:      Enter / Space / Arrow Down
Navigate days:      Arrow Keys
Navigate months:    Page Up / Page Down
Navigate years:     Shift+Page Up / Shift+Page Down
Select date:        Enter / Space
Close:              Escape
Jump to today:      T (when calendar is open)
```

---

## 4. Focus Management

### Focus Ring Specification

```css
/* Default focus ring — all focusable elements */
:focus-visible {
  outline: 2px solid var(--nexus-color-action-border-focus);
  outline-offset: 2px;
  border-radius: var(--nexus-radius-sm);
}

/* Enhanced focus for high-stakes actions */
.nx-button-danger:focus-visible {
  outline-color: var(--nexus-color-feedback-border-danger);
  outline-width: 3px;
}

/* High contrast mode */
@media (forced-colors: active) {
  :focus-visible {
    outline: 3px solid Highlight;
    outline-offset: 2px;
  }
}
```

### Skip Navigation

```html
<!-- First element in every page layout -->
<a href="#main-content" class="nx-skip-link">
  Skip to main content
</a>

<!-- For complex navigation pages -->
<a href="#main-navigation" class="nx-skip-link">
  Skip to navigation
</a>
<a href="#main-content" class="nx-skip-link">
  Skip to main content
</a>
```

```css
.nx-skip-link {
  position: absolute;
  top: -100%;
  left: 16px;
  z-index: var(--nx-z-max);
  padding: 8px 16px;
  background: var(--nexus-color-action-background-primary);
  color: var(--nexus-color-action-foreground-primary);
  border-radius: 0 0 var(--nexus-radius-md) var(--nexus-radius-md);
  font-weight: 600;
  text-decoration: none;
}

.nx-skip-link:focus {
  top: 0;
}
```

### Focus Trap (Modals)

```typescript
// Nexus FocusTrap implementation
import { FocusTrap } from '@nexus-ds/core/utils';

function Modal({ isOpen, onClose, children }) {
  return (
    <FocusTrap active={isOpen} returnFocusOnDeactivate>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {children}
      </div>
    </FocusTrap>
  );
}
```

---

## 5. Screen Reader Support

### Tested Combinations

| Screen Reader | Browser | Platform | Support Level |
|---------------|---------|----------|---------------|
| NVDA 2024.x | Firefox, Chrome | Windows | Full support |
| JAWS 2024.x | Chrome, Edge | Windows | Full support |
| VoiceOver | Safari | macOS | Full support |
| VoiceOver | Safari | iOS | Full support |
| TalkBack | Chrome | Android | Full support |
| Narrator | Edge | Windows | Supported |

### ARIA Patterns

#### Button

```html
<!-- Basic button -->
<button type="button">Save changes</button>

<!-- Icon-only button -->
<button type="button" aria-label="Delete item">
  <svg aria-hidden="true">...</svg>
</button>

<!-- Loading button -->
<button type="button" aria-busy="true" aria-disabled="true">
  <svg class="nx-spinner" aria-hidden="true">...</svg>
  Saving...
</button>

<!-- Toggle button -->
<button type="button" aria-pressed="false">
  Bookmark
</button>
```

#### Form Fields

```html
<!-- Text input with label and description -->
<div class="nx-form-field">
  <label for="email" id="email-label">
    Email address
    <span aria-hidden="true"> *</span>
  </label>
  <input
    id="email"
    type="email"
    aria-required="true"
    aria-describedby="email-hint email-error"
    aria-invalid="false"
    autocomplete="email"
  />
  <p id="email-hint" class="nx-field-hint">
    We'll send your confirmation here
  </p>
  <!-- Error (when invalid) -->
  <p id="email-error" role="alert" class="nx-field-error" hidden>
    Enter a valid email address
  </p>
</div>
```

#### Live Regions

```html
<!-- Toast notifications -->
<div
  role="status"
  aria-live="polite"
  aria-atomic="true"
  class="nx-toast-region"
>
  <!-- Toasts injected here -->
</div>

<!-- Error alerts -->
<div
  role="alert"
  aria-live="assertive"
  aria-atomic="true"
  class="nx-alert-region"
>
  <!-- Critical alerts injected here -->
</div>

<!-- Loading states -->
<div
  role="status"
  aria-live="polite"
  aria-label="Loading content"
  class="nx-loading-region"
>
</div>
```

#### Data Tables

```html
<table aria-label="Project list" aria-describedby="table-summary">
  <caption id="table-summary" class="nx-visually-hidden">
    Projects sorted by creation date, newest first. 847 total projects.
  </caption>
  <thead>
    <tr>
      <th scope="col">
        <input type="checkbox" aria-label="Select all projects" />
      </th>
      <th scope="col" aria-sort="none">
        <button>Name <svg aria-hidden="true">...</svg></button>
      </th>
      <th scope="col">Status</th>
      <th scope="col" aria-sort="descending">
        <button>Created <svg aria-hidden="true">...</svg></button>
      </th>
      <th scope="col"><span class="nx-visually-hidden">Actions</span></th>
    </tr>
  </thead>
  <tbody>
    <tr aria-selected="false">
      <td>
        <input
          type="checkbox"
          aria-label="Select Project Alpha"
          aria-describedby="row-1-name"
        />
      </td>
      <td id="row-1-name">Project Alpha</td>
      <td>
        <span class="nx-status-badge nx-status-badge--success">
          <svg aria-hidden="true">...</svg>
          Active
        </span>
      </td>
      <td>
        <time datetime="2024-01-05">Jan 5, 2024</time>
      </td>
      <td>
        <button aria-label="Actions for Project Alpha" aria-haspopup="true">
          <svg aria-hidden="true">...</svg>
        </button>
      </td>
    </tr>
  </tbody>
</table>
```

---

## 6. Color Contrast

See [Color System — Section 8](../04-color/README.md#8-wcag-22-compliance-matrix) for the full contrast compliance matrix.

### Automated Enforcement

The token system prevents non-compliant combinations from entering the system:

```typescript
// Token build validation
import { checkContrast } from '@nexus-ds/a11y-utils';

const TOKEN_PAIRS = [
  { fg: 'color-text-primary', bg: 'color-surface-default', minRatio: 4.5 },
  { fg: 'color-text-secondary', bg: 'color-surface-default', minRatio: 4.5 },
  { fg: 'color-action-foreground-primary', bg: 'color-action-background-primary', minRatio: 4.5 },
  // ... all combinations
];

TOKEN_PAIRS.forEach(({ fg, bg, minRatio }) => {
  const ratio = checkContrast(tokens[fg], tokens[bg]);
  if (ratio < minRatio) {
    throw new Error(`CONTRAST FAIL: ${fg} on ${bg} = ${ratio}:1 (minimum: ${minRatio}:1)`);
  }
});
```

---

## 7. Cognitive Accessibility

### Plain Language

- Form labels use plain language (not "Email address" but never "Electronic mail identifier")
- Error messages suggest specific corrections
- Confirmation dialogs describe consequences clearly

### Reducing Cognitive Load

- One primary action per page/modal
- Progress indicators on multi-step processes
- Undo capability for destructive actions
- Consistent navigation and predictable patterns

### Dyslexia Considerations

- Line height ≥ 1.5 for body text (set in typography tokens)
- Letter spacing adjustable
- Sentences kept short in UI copy
- Avoid justified text (uneven word spacing)
- Never use italic for long passages

### ADHD/Focus Considerations

- Minimal auto-playing content
- Clear visual hierarchy prevents overwhelm
- Focus mode available (hides non-essential UI)
- Session state preserved across interruptions

---

## 8. Motor Accessibility

### Touch Target Sizes

All interactive elements must meet minimum touch target requirements:

| Standard | Minimum Size |
|----------|-------------|
| WCAG 2.5.8 (AA) | 24×24px |
| WCAG 2.5.5 (AAA) | 44×44px |
| **Nexus Standard** | **44×44px** (AAA target for all elements) |
| Apple HIG | 44×44px |
| Material Design | 48×48dp |

```css
/* Ensure minimum touch target with padding */
.nx-button-icon-sm {
  width: 32px;
  height: 32px;
  /* Visual size: 32px, but touch area: 44px */
  position: relative;
}

.nx-button-icon-sm::before {
  content: '';
  position: absolute;
  inset: -6px;
  /* Adds 6px on each side: 32 + 12 = 44px touch area */
}
```

### Pointer Event Requirements

- All click events fire on `pointerup` (not `pointerdown`) — allows cancellation by sliding off
- Drag operations have keyboard alternatives
- No motion-only interactions

### Switch Access Support

- All components navigable with switch access
- Focus order is logical and predictable
- Scan mode works correctly with all components

---

## 9. Accessibility Testing Framework

### Automated Testing

#### In Component Development (Unit Tests)

```typescript
// Using jest-axe
import { axe, toHaveNoViolations } from 'jest-axe';
import { render } from '@testing-library/react';
import { Button } from '@nexus-ds/core';

expect.extend(toHaveNoViolations);

describe('Button Accessibility', () => {
  it('should have no accessibility violations', async () => {
    const { container } = render(<Button>Click me</Button>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no violations when disabled', async () => {
    const { container } = render(<Button disabled>Click me</Button>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
```

#### In CI/CD Pipeline

```yaml
# .github/workflows/accessibility.yml
name: Accessibility Testing

on: [push, pull_request]

jobs:
  a11y-unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run test:a11y

  a11y-integration:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build:storybook
      - name: Run axe on Storybook
        run: npx @axe-core/cli http://localhost:6006 --exit

  a11y-pa11y:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build
      - run: npx pa11y-ci --config .pa11yci.json
```

### Manual Testing Checklist

For every new or modified component:

- [ ] Keyboard navigation works correctly (Tab, Shift+Tab, Enter, Space, Escape, Arrow keys)
- [ ] Focus ring is visible on all focusable elements
- [ ] Screen reader announces component role, name, and state correctly
- [ ] Screen reader announces state changes (open/closed, checked/unchecked)
- [ ] Color contrast meets 4.5:1 for normal text, 3:1 for large text and UI components
- [ ] Component works without color alone
- [ ] Touch targets are ≥ 44×44px on mobile
- [ ] Component works at 200% zoom without horizontal scrolling
- [ ] Component works with Windows High Contrast Mode
- [ ] Animated content respects `prefers-reduced-motion`
- [ ] Error states are communicated to screen readers
- [ ] All images/icons have appropriate alt text or `aria-hidden`

---

## 10. Accessibility Governance

### Accessibility Team Structure

| Role | Responsibility |
|------|---------------|
| **Accessibility Lead** | Strategy, standards, external audits, policy |
| **A11y Specialist (Design)** | Design review, Figma annotations, color compliance |
| **A11y Specialist (Engineering)** | Code implementation, automated testing, CI/CD |
| **A11y Champions (Product Teams)** | Embedded advocates, first-line review |

### Accessibility Review Process

Every component PR must pass:
1. Automated axe-core tests (zero violations)
2. Self-checklist completion (above)
3. Review by an A11y Champion
4. Screen reader testing on at least 2 platforms
5. Keyboard navigation testing

### Accessibility Audit Schedule

| Audit Type | Frequency | Who |
|------------|-----------|-----|
| Automated CI checks | Every PR | CI/CD |
| Component manual audit | Every release | A11y Specialists |
| Full product audit | Quarterly | A11y Team |
| Third-party VPAT audit | Annual | External auditor |
| Penetration/compliance audit | Annual | Legal + External |

### Conformance Documentation

Nexus maintains a **Voluntary Product Accessibility Template (VPAT)** documenting WCAG 2.2 Level AA conformance for each major release.

Publication format: WCAG 2.2 VPAT available at `nexus.design/accessibility/vpat`

### Reporting Accessibility Issues

1. Submit via `github.com/org/nexus/issues` with label `accessibility`
2. Critical issues (blocks a11y users) → SLA: 24-hour response, 72-hour fix
3. High issues (significant impairment) → SLA: 1 week response, 2 week fix
4. Medium/Low issues → Standard backlog, addressed in next sprint

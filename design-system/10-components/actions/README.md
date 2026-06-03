# Action Components — Nexus Design System

---

## Button

### Overview
The button is the primary mechanism for triggering actions. It communicates what will happen when activated and reflects the system's response.

### Anatomy
```
┌─────────────────────────────────┐
│  [Leading Icon]  Label  [Trailing Icon]  │
└─────────────────────────────────┘
```

**Parts:**
1. **Container** — Background, border, border-radius
2. **Leading icon** (optional) — 16px icon at left of label
3. **Label** — Required descriptive text
4. **Trailing icon** (optional) — 16px icon at right (e.g., arrow, chevron)
5. **Loading indicator** — Replaces label area when `loading`

### Variants (Hierarchy)

| Variant | Token Reference | Use Case |
|---------|----------------|----------|
| **Primary** | `button-primary-*` | One per page/modal. The main call to action. |
| **Secondary** | `button-secondary-*` | Supporting actions alongside primary. |
| **Tertiary / Ghost** | `button-tertiary-*` | Low-emphasis actions; navigation-style. |
| **Danger** | `button-danger-*` | Destructive actions (delete, revoke). |
| **Danger Subtle** | `button-danger-subtle-*` | Destructive but lower emphasis. |
| **Link** | `button-link-*` | Inline action that looks like a link. |

**Rule:** Only one Primary button per page section or modal. Use hierarchy to indicate relative importance.

### Sizes

| Size | Height | Font Size | Padding H | Icon Size |
|------|--------|-----------|-----------|-----------|
| `sm` | 28px | 12px | 8px | 14px |
| `md` | 36px | 14px | 12px | 16px |
| `lg` | 44px | 16px | 16px | 18px |
| `xl` | 52px | 18px | 20px | 20px |

### States

| State | Description |
|-------|-------------|
| **Default** | Base appearance |
| **Hover** | Darker background (primary), light background (secondary) |
| **Active/Pressed** | Slightly darker than hover, subtle scale(0.97) |
| **Focus** | 2px focus ring outside border |
| **Disabled** | Muted colors, `not-allowed` cursor |
| **Loading** | Spinner replaces icon, label fades, click disabled |
| **Success** (optional) | Momentary check + "Saved!" feedback |

### React API

```tsx
import { Button } from '@nexus-ds/core';

// Primary button (default variant)
<Button onClick={handleSave}>Save changes</Button>

// With icon
<Button variant="primary" leadingIcon={<PlusIcon />}>
  Create project
</Button>

// Danger
<Button variant="danger" onClick={handleDelete}>
  Delete project
</Button>

// Loading state
<Button
  variant="primary"
  loading={isSaving}
  loadingText="Saving..."
  onClick={handleSave}
>
  Save changes
</Button>

// Full width
<Button variant="primary" fullWidth onClick={handleSubmit}>
  Submit
</Button>

// Icon only (use IconButton instead for better a11y)
<Button variant="secondary" size="sm" aria-label="Refresh">
  <RefreshIcon />
</Button>

// Full Props Interface
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'danger' | 'danger-subtle' | 'link';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
  loadingText?: string;
  fullWidth?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  href?: string;               // Renders as <a> when provided
  target?: string;
  rel?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  'aria-label'?: string;
  'aria-describedby'?: string;
  'aria-controls'?: string;
  'aria-expanded'?: boolean;
  'aria-pressed'?: boolean;
  'aria-haspopup'?: boolean | 'menu' | 'listbox' | 'dialog';
}
```

### Accessibility

```html
<!-- Standard button -->
<button type="button" class="nx-btn nx-btn-primary">
  Save changes
</button>

<!-- With icon — icon is decorative -->
<button type="button" class="nx-btn nx-btn-primary">
  <svg aria-hidden="true" class="nx-icon">...</svg>
  Create project
</button>

<!-- Loading state -->
<button
  type="button"
  class="nx-btn nx-btn-primary nx-btn--loading"
  aria-disabled="true"
  aria-busy="true"
>
  <svg aria-hidden="true" class="nx-spinner">...</svg>
  <span>Saving...</span>
</button>

<!-- Destructive confirmation -->
<button
  type="button"
  class="nx-btn nx-btn-danger"
  aria-label="Delete project (this action cannot be undone)"
>
  Delete project
</button>
```

### Do's and Don'ts

| Do | Don't |
|----|-------|
| Use verbs: "Create", "Save", "Delete" | Use vague labels: "Submit", "OK", "Click here" |
| One primary button per context | Stack multiple primary buttons |
| Match button label to page heading action | Use inconsistent terminology |
| Show loading state for async actions | Leave users wondering if click registered |
| Confirm destructive actions with a dialog | Silently delete without warning |

---

## Icon Button

### Overview
A button that contains only an icon. Must always have an accessible label.

### Critical Rule
**Every icon button MUST have an `aria-label` or an associated visible tooltip.** Users navigating by keyboard or screen reader must understand what the button does.

```tsx
import { IconButton } from '@nexus-ds/core';

// With aria-label
<IconButton
  icon={<TrashIcon />}
  variant="danger-subtle"
  aria-label="Delete item"
  onClick={handleDelete}
/>

// With tooltip (tooltip text = accessible name)
<IconButton
  icon={<EditIcon />}
  tooltip="Edit project"
  onClick={handleEdit}
/>

// Icon button group
<ButtonGroup>
  <IconButton icon={<BoldIcon />} tooltip="Bold (Cmd+B)" aria-pressed={isBold} />
  <IconButton icon={<ItalicIcon />} tooltip="Italic (Cmd+I)" aria-pressed={isItalic} />
  <IconButton icon={<UnderlineIcon />} tooltip="Underline (Cmd+U)" aria-pressed={isUnderline} />
</ButtonGroup>

interface IconButtonProps {
  icon: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary' | 'danger' | 'danger-subtle' | 'ghost';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  'aria-label': string;   // Required
  tooltip?: string;
  'aria-pressed'?: boolean;
  disabled?: boolean;
  loading?: boolean;
  onClick?: React.MouseEventHandler;
}
```

### Sizes

| Size | Button Size | Icon Size | Touch Target |
|------|-------------|-----------|--------------|
| `xs` | 20×20px | 12px | 32×32px |
| `sm` | 28×28px | 14px | 40×40px |
| `md` | 36×36px | 16px | 44×44px |
| `lg` | 44×44px | 20px | 44×44px |

---

## Split Button

### Overview
A compound button combining a primary action with a dropdown of secondary actions.

```
┌────────────────────────┬───┐
│  Primary Action Label  │ ∨ │
└────────────────────────┴───┘
                           ↓ (when dropdown open)
                         ┌──────────────────────┐
                         │  Secondary Action 1  │
                         │  Secondary Action 2  │
                         │  Secondary Action 3  │
                         └──────────────────────┘
```

```tsx
import { SplitButton } from '@nexus-ds/core';

<SplitButton
  primaryLabel="Publish"
  onPrimaryClick={handlePublish}
  variant="primary"
  menuItems={[
    {
      label: 'Publish and notify',
      icon: <BellIcon />,
      onClick: handlePublishAndNotify,
    },
    {
      label: 'Schedule publish',
      icon: <CalendarIcon />,
      onClick: handleSchedule,
    },
    { separator: true },
    {
      label: 'Save as draft',
      icon: <SaveIcon />,
      onClick: handleSaveDraft,
    },
  ]}
/>
```

### Accessibility

```html
<!-- Split button pattern -->
<div class="nx-split-button" role="group" aria-label="Publish options">
  <!-- Primary action -->
  <button type="button" class="nx-btn nx-btn-primary" onclick="handlePublish()">
    Publish
  </button>

  <!-- Separator -->
  <span aria-hidden="true" class="nx-split-button__separator"></span>

  <!-- Dropdown trigger -->
  <button
    type="button"
    class="nx-btn nx-btn-primary nx-split-button__trigger"
    aria-haspopup="menu"
    aria-expanded="false"
    aria-label="More publish options"
  >
    <svg aria-hidden="true" class="nx-icon-chevron-down">...</svg>
  </button>

  <!-- Menu -->
  <ul role="menu" aria-label="Publish options" hidden>
    <li role="menuitem" tabindex="-1">Publish and notify</li>
    <li role="menuitem" tabindex="-1">Schedule publish</li>
    <li role="separator"></li>
    <li role="menuitem" tabindex="-1">Save as draft</li>
  </ul>
</div>
```

---

## Floating Action Button (FAB)

### Overview
A circular button that floats above the UI. Used for the single most important action on a screen — most common in mobile/touch contexts.

### Rules
- **One FAB per screen maximum**
- Only for the most critical, frequent action
- Must have visible label on desktop (icon + text) or clear tooltip
- Position: bottom-right (default), bottom-center, or custom

```tsx
import { FAB } from '@nexus-ds/core';

// With label (recommended for desktop)
<FAB
  icon={<PlusIcon />}
  label="Create project"
  position="bottom-right"
  onClick={handleCreate}
/>

// Icon only (mobile; must have aria-label)
<FAB
  icon={<PlusIcon />}
  aria-label="Create new project"
  position="bottom-right"
  onClick={handleCreate}
/>

// Mini FAB
<FAB
  icon={<EditIcon />}
  size="sm"
  aria-label="Edit"
  onClick={handleEdit}
/>
```

```css
.nx-fab {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: var(--nx-z-fixed);
  display: flex;
  align-items: center;
  gap: 8px;
  height: 56px;
  padding: 0 20px;
  background: var(--nexus-button-primary-background);
  color: var(--nexus-button-primary-foreground);
  border-radius: var(--nexus-radius-full);
  box-shadow: var(--nexus-shadow-lg);
  transition:
    box-shadow 200ms var(--nx-ease-standard),
    transform 200ms var(--nx-ease-standard);
}

.nx-fab:hover {
  box-shadow: var(--nexus-shadow-xl);
  transform: translateY(-2px);
}
```

---

## Button Group

### Overview
A group of related buttons displayed together. Used for segmented controls, toolbars, and action sets.

```tsx
import { ButtonGroup } from '@nexus-ds/core';

// Segmented control (radio-like)
<ButtonGroup variant="segmented" value={view} onChange={setView}>
  <ButtonGroup.Item value="grid">
    <GridIcon /> Grid
  </ButtonGroup.Item>
  <ButtonGroup.Item value="list">
    <ListIcon /> List
  </ButtonGroup.Item>
  <ButtonGroup.Item value="board">
    <KanbanIcon /> Board
  </ButtonGroup.Item>
</ButtonGroup>

// Action group
<ButtonGroup>
  <Button variant="secondary">Cancel</Button>
  <Button variant="primary">Save changes</Button>
</ButtonGroup>
```

### Keyboard Behavior (Segmented)

```
Navigate options:   Arrow Left / Arrow Right
Select option:      Enter / Space
Focus:              Tab enters group, then arrow keys move within
```

---

## Link

### Overview
Navigates the user to a new location (internal or external). Distinct from buttons — links navigate, buttons act.

```tsx
import { Link } from '@nexus-ds/core';

// Internal navigation
<Link href="/dashboard">Go to dashboard</Link>

// External link (auto-appends icon and aria attributes)
<Link href="https://external.com" external>
  View documentation
</Link>

// Inline link within text
<p>
  Read our <Link href="/privacy">privacy policy</Link> for more information.
</p>

interface LinkProps {
  href: string;
  external?: boolean;  // Adds target="_blank" rel="noopener noreferrer" + icon
  variant?: 'default' | 'subtle' | 'danger';
  underline?: 'always' | 'hover' | 'never';
  children: React.ReactNode;
}
```

```html
<!-- External link with screen reader context -->
<a
  href="https://external.com"
  target="_blank"
  rel="noopener noreferrer"
  class="nx-link nx-link--external"
>
  View documentation
  <svg aria-hidden="true" class="nx-icon-external">...</svg>
  <span class="nx-visually-hidden"> (opens in new tab)</span>
</a>
```

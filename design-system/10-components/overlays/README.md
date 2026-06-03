# Overlay Components — Nexus Design System

---

## Modal

### Overview
A dialog that overlays the current page and requires the user's attention before they can return to the page. Use for critical decisions, confirmations, or focused tasks.

### When to Use Modal
- Confirming irreversible actions (delete, revoke access)
- Collecting required information before proceeding
- Displaying detailed information about an item
- Completing a short, focused task

### When NOT to Use Modal
- Displaying complex workflows (use a page instead)
- Displaying non-critical information (use a popover or panel)
- Showing nested modals (avoid at all costs)
- On mobile for complex forms (use a full-screen page)

### Sizes

| Size | Width | Use |
|------|-------|-----|
| `sm` | 400px | Simple confirmations, alerts |
| `md` | 560px | Standard forms, detail views |
| `lg` | 720px | Complex forms, review panels |
| `xl` | 960px | Rich content, preview panels |
| `fullscreen` | 100% | Complex workflows, image galleries |

### Anatomy
```
┌─────────────────────────────────────────────────┐
│ Modal title                               [✕]   │  ← Header
├─────────────────────────────────────────────────┤
│                                                 │
│  Modal content — forms, data, descriptions      │  ← Body (scrollable)
│                                                 │
├─────────────────────────────────────────────────┤
│  [Cancel]                    [Confirm Action]   │  ← Footer
└─────────────────────────────────────────────────┘
```

```tsx
import { Modal, useModal } from '@nexus-ds/core';

function DeleteProjectModal({ projectName, onDelete, onClose }) {
  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      size="sm"
      title="Delete project?"
      description={`This will permanently delete "${projectName}" and all its data.`}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button variant="danger" onClick={onDelete}>Delete project</Button>
        </>
      }
    >
      <Alert
        variant="warning"
        title="This action cannot be undone"
        description="All files, settings, and team data will be permanently deleted."
      />
    </Modal>
  );
}

// Declarative usage
function ParentComponent() {
  const modal = useModal();

  return (
    <>
      <Button
        variant="danger"
        onClick={() => modal.open('delete-project', { projectId: '123' })}
      >
        Delete
      </Button>

      <Modal.Registry>
        <Modal.Item id="delete-project" component={DeleteProjectModal} />
      </Modal.Registry>
    </>
  );
}
```

### Accessibility

```html
<!-- Overlay backdrop -->
<div
  class="nx-modal-overlay"
  aria-hidden="true"
  onclick="closeModal()"
></div>

<!-- Modal dialog -->
<div
  role="dialog"
  aria-modal="true"
  aria-labelledby="modal-title"
  aria-describedby="modal-description"
  class="nx-modal"
  tabindex="-1"
>
  <div class="nx-modal__header">
    <h2 id="modal-title" class="nx-modal__title">Delete project?</h2>
    <button
      class="nx-modal__close"
      aria-label="Close dialog"
      onclick="closeModal()"
    >
      <svg aria-hidden="true">...</svg>
    </button>
  </div>

  <div class="nx-modal__body">
    <p id="modal-description">
      This will permanently delete "Project Alpha" and all its data.
    </p>
  </div>

  <div class="nx-modal__footer">
    <button class="nx-btn nx-btn-secondary" onclick="closeModal()">Cancel</button>
    <button class="nx-btn nx-btn-danger" onclick="handleDelete()">Delete project</button>
  </div>
</div>
```

### Focus Behavior
1. When opened: focus moves to modal (or first focusable element)
2. Tab key cycles through modal content only (trapped)
3. Escape key closes modal
4. When closed: focus returns to the trigger element

---

## Dialog (Confirmation)

### Overview
A specialized, simplified modal for binary decisions. Distinct from modal in that it's purely for yes/no confirmations — no forms, no complex content.

```tsx
import { Dialog } from '@nexus-ds/core';

// Confirmation dialog
<Dialog
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  variant="danger"
  title="Remove team member?"
  description="Jane Smith will lose access to all projects and data. They can be re-invited later."
  confirmLabel="Remove member"
  cancelLabel="Keep access"
  onConfirm={handleRemoveMember}
  loading={isRemoving}
/>

// Info dialog (single action)
<Dialog
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  variant="info"
  title="Verification email sent"
  description="Check your inbox at name@company.com and click the verification link."
  confirmLabel="Got it"
  onConfirm={() => setIsOpen(false)}
/>
```

---

## Drawer

### Overview
A panel that slides in from the edge of the screen. Used for secondary navigation, filters, details panels, and forms that don't require full modal focus.

### Placement

| Placement | Use Case |
|-----------|----------|
| `right` | Detail panels, form panels, settings (default) |
| `left` | Navigation on mobile |
| `bottom` | Mobile-friendly action sheets |
| `top` | Search panels, notifications |

### Sizes (Right/Left Drawer)

| Size | Width |
|------|-------|
| `sm` | 320px |
| `md` | 480px — **Default** |
| `lg` | 640px |
| `xl` | 800px |
| `full` | 100% |

```tsx
import { Drawer } from '@nexus-ds/core';

function ProjectDetailDrawer({ project, isOpen, onClose }) {
  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      placement="right"
      size="lg"
      title={project.name}
      subtitle="Project details"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Close</Button>
          <Button variant="primary" href={`/projects/${project.id}`}>
            Open project
          </Button>
        </>
      }
    >
      <ProjectDetailContent project={project} />
    </Drawer>
  );
}

// Filter drawer
<Drawer
  isOpen={filterOpen}
  onClose={() => setFilterOpen(false)}
  placement="right"
  size="sm"
  title="Filters"
  footer={
    <>
      <Button variant="tertiary" onClick={handleClearFilters}>Clear all</Button>
      <Button variant="primary" onClick={handleApplyFilters}>Apply filters</Button>
    </>
  }
>
  <FilterPanel />
</Drawer>
```

---

## Popover

### Overview
A floating panel anchored to a trigger element. Used for contextual information, additional settings, or mini-forms.

### When to Use vs Tooltip vs Dropdown
- **Tooltip:** One-line text only; no interactions
- **Popover:** Interactive content; mini forms, confirmations, rich content
- **Dropdown:** Selection of actions/options from a list

```tsx
import { Popover } from '@nexus-ds/core';

// With trigger
<Popover>
  <Popover.Trigger asChild>
    <Button variant="secondary" leadingIcon={<FilterIcon />}>
      Filters
      {filterCount > 0 && <Badge>{filterCount}</Badge>}
    </Button>
  </Popover.Trigger>

  <Popover.Content
    align="start"
    title="Filter projects"
    width={320}
  >
    <FilterOptions />
    <Popover.Footer>
      <Button variant="tertiary" size="sm" onClick={clearFilters}>Clear</Button>
      <Button variant="primary" size="sm" onClick={applyFilters}>Apply</Button>
    </Popover.Footer>
  </Popover.Content>
</Popover>

// Confirmation popover (inline delete confirmation)
<Popover>
  <Popover.Trigger asChild>
    <IconButton icon={<TrashIcon />} variant="danger-subtle" aria-label="Delete" />
  </Popover.Trigger>
  <Popover.Content width={240}>
    <p className="nx-body-sm">Delete this item? This cannot be undone.</p>
    <Popover.Footer>
      <Popover.Close asChild>
        <Button variant="secondary" size="sm">Cancel</Button>
      </Popover.Close>
      <Button variant="danger" size="sm" onClick={handleDelete}>Delete</Button>
    </Popover.Footer>
  </Popover.Content>
</Popover>
```

### Positioning

Popovers use a priority-based auto-placement system:
1. Preferred position (default: `bottom`)
2. Flips to opposite if no space
3. Adjusts alignment (start/center/end) to stay in viewport
4. Scrolls with the page (or uses fixed positioning)

---

## Tooltip

### Overview
A floating text label that appears when a user hovers over, focuses on, or touches a UI element. Provides supplementary, non-critical information.

### Critical Rules

1. **Tooltips are NEVER the only source of critical information**
2. Tooltip text must match the element's accessible name (WCAG 2.5.3)
3. Tooltips must appear on keyboard focus, not just mouse hover
4. Touch devices must have a long-press or tap alternative
5. Tooltips must not be cut off by container overflow

```tsx
import { Tooltip } from '@nexus-ds/core';

// Basic tooltip
<Tooltip content="Refresh data">
  <IconButton icon={<RefreshIcon />} aria-label="Refresh data" />
</Tooltip>

// Tooltip with keyboard shortcut
<Tooltip
  content={
    <span>Bold <kbd>⌘B</kbd></span>
  }
>
  <IconButton icon={<BoldIcon />} aria-label="Bold" />
</Tooltip>

// Rich tooltip
<Tooltip
  content={
    <div>
      <p className="font-semibold">API Rate Limit</p>
      <p>Current: 1,240 / 5,000 requests per hour</p>
    </div>
  }
  maxWidth={240}
>
  <StatusIndicator status="warning" />
</Tooltip>

// Placement control
<Tooltip content="Download CSV" placement="top">
  <IconButton icon={<DownloadIcon />} aria-label="Download as CSV" />
</Tooltip>
```

### Accessibility

```html
<!-- Tooltip trigger -->
<button
  type="button"
  aria-label="Refresh data"
  aria-describedby="tooltip-1"
  class="nx-icon-button"
>
  <svg aria-hidden="true">...</svg>
</button>

<!-- Tooltip (shown on hover/focus) -->
<div
  id="tooltip-1"
  role="tooltip"
  class="nx-tooltip"
>
  Refresh data
</div>
```

### Tooltip Timing

| Event | Delay |
|-------|-------|
| Mouse hover → show | 400ms delay |
| Mouse leave → hide | 100ms delay |
| Keyboard focus → show | Immediate (0ms) |
| Keyboard blur → hide | Immediate (0ms) |
| Touch long-press → show | 500ms |

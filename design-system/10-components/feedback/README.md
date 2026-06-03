# Feedback Components — Nexus Design System

---

## Alert

### Overview
Inline notifications that communicate important information within page content. Alerts are persistent and non-dismissible by default (unless the content is supplementary).

### Variants

| Variant | Icon | Background | Use Case |
|---------|------|------------|----------|
| `info` | ⓘ | Blue-50 | Informational, tips, guidance |
| `success` | ✓ | Green-50 | Confirmation, completion |
| `warning` | ⚠ | Amber-50 | Caution, potential issues |
| `danger` | ✕ | Red-50 | Errors, critical failures |
| `neutral` | — | Neutral-50 | Neutral announcements |

### Anatomy
```
┌──────────────────────────────────────────────────────────────┐
│ [Icon]  Alert title                                   [✕ ×] │
│         Alert description with more details and guidance.    │
│         [Primary Action]  [Secondary Action]                 │
└──────────────────────────────────────────────────────────────┘
```

```tsx
import { Alert } from '@nexus-ds/core';

<Alert
  variant="warning"
  title="Storage limit approaching"
  description="You're using 87% of your storage. Upgrade your plan or delete files to avoid service interruption."
  actions={
    <>
      <Alert.Action onClick={handleUpgrade}>Upgrade plan</Alert.Action>
      <Alert.Action variant="subtle" href="/storage">Manage storage</Alert.Action>
    </>
  }
  onDismiss={handleDismiss}  // Makes it dismissible
/>

// Simple alert
<Alert variant="danger" title="Failed to save changes">
  Check your connection and try again.
</Alert>
```

### Accessibility

```html
<div
  role="alert"
  aria-live="polite"
  class="nx-alert nx-alert--warning"
>
  <svg aria-hidden="true" class="nx-alert__icon">...</svg>
  <div class="nx-alert__content">
    <p class="nx-alert__title">Storage limit approaching</p>
    <p class="nx-alert__description">You're using 87% of your storage...</p>
    <div class="nx-alert__actions">
      <button class="nx-btn nx-btn-warning-sm">Upgrade plan</button>
      <a href="/storage" class="nx-btn nx-btn-subtle-sm">Manage storage</a>
    </div>
  </div>
  <button
    class="nx-alert__dismiss"
    aria-label="Dismiss storage warning"
  >
    <svg aria-hidden="true">...</svg>
  </button>
</div>
```

---

## Toast

### Overview
Brief, auto-dismissing notifications for confirming system events. Appear in a corner of the screen and disappear after a timeout.

### Variants
- `success` — Action completed
- `error` — Action failed
- `warning` — Warning about something
- `info` — Neutral information
- `loading` — Async operation in progress → resolves to success/error

### Behavior
- Appears in the **top-right** corner (default) or **bottom-right**
- Auto-dismisses after **5 seconds** (default); pauses on hover/focus
- Max 3 toasts visible simultaneously; extras queue
- Can be dismissed early by the user

```tsx
import { useToast } from '@nexus-ds/core';

function MyComponent() {
  const toast = useToast();

  const handleSave = async () => {
    // Loading toast
    const toastId = toast.loading('Saving your changes...');

    try {
      await saveData();
      toast.success('Changes saved', { id: toastId, description: 'All changes synced.' });
    } catch (error) {
      toast.error('Failed to save', {
        id: toastId,
        description: 'Check your connection and try again.',
        action: {
          label: 'Retry',
          onClick: handleSave,
        },
      });
    }
  };

  return <Button onClick={handleSave}>Save</Button>;
}

// Toast provider (wrap app root)
import { ToastProvider } from '@nexus-ds/core';

<ToastProvider
  position="top-right"   // top-right | top-center | bottom-right | bottom-center
  maxToasts={3}
  duration={5000}
  pauseOnHover
  pauseOnFocus
/>
```

### Accessibility

```html
<!-- Toast region — lives in document root, always present -->
<div
  role="region"
  aria-label="Notifications"
  aria-live="polite"
  aria-atomic="false"
  class="nx-toast-region nx-toast-region--top-right"
>
  <!-- Toasts injected/removed here -->
  <div
    role="status"
    class="nx-toast nx-toast--success"
    aria-atomic="true"
  >
    <svg aria-hidden="true" class="nx-toast__icon">...</svg>
    <div class="nx-toast__content">
      <p class="nx-toast__title">Changes saved</p>
      <p class="nx-toast__description">All changes synced.</p>
    </div>
    <button class="nx-toast__dismiss" aria-label="Dismiss notification">
      <svg aria-hidden="true">...</svg>
    </button>
  </div>
</div>
```

---

## Banner

### Overview
Full-width notification bar that spans the top of a page or application. Used for high-priority announcements that require immediate attention.

### When to Use
- System maintenance announcements
- New feature announcements
- Required actions (verify email, complete profile)
- Organizational announcements
- Trial expiration warnings

```tsx
import { Banner } from '@nexus-ds/core';

// System announcement
<Banner
  variant="warning"
  icon={<AlertIcon />}
  message="Scheduled maintenance on Saturday Jan 11 from 2–4 AM UTC. Save your work."
  actions={
    <Banner.Action href="/status">System status</Banner.Action>
  }
  onDismiss={handleDismiss}
  persistent // Don't auto-dismiss; user must act or close
/>

// Feature announcement
<Banner
  variant="info"
  message="New: AI-powered search is now available."
  actions={
    <Banner.Action onClick={handleTryFeature}>Try it now</Banner.Action>
  }
  onDismiss={handleDismiss}
/>
```

---

## Progress Indicator

### Overview
Communicates the progress and status of an operation that takes time to complete.

### Variants

| Variant | Use Case |
|---------|----------|
| `linear` | Download, upload, form submission |
| `circular` | Loading single items, buttons |
| `steps` | Multi-step processes (see Stepper) |

### Linear Progress

```tsx
import { Progress } from '@nexus-ds/core';

// Determinate (known progress)
<Progress
  variant="linear"
  value={uploadProgress}    // 0-100
  label="Uploading files"
  showValue
  helperText={`${uploadProgress}% complete`}
/>

// Indeterminate (unknown duration)
<Progress
  variant="linear"
  indeterminate
  label="Loading data"
/>
```

### Circular Progress

```tsx
// Determinate
<Progress
  variant="circular"
  value={75}
  size="md"
  label="Storage used"
  showValue
/>

// Indeterminate (spinner)
<Progress
  variant="circular"
  indeterminate
  size="sm"
  aria-label="Loading"
/>
```

### Accessibility

```html
<!-- Linear determinate -->
<div class="nx-progress-linear" role="progressbar"
     aria-valuenow="75" aria-valuemin="0" aria-valuemax="100"
     aria-label="Upload progress: 75%">
  <div class="nx-progress-track">
    <div class="nx-progress-fill" style="width: 75%"></div>
  </div>
</div>

<!-- Linear indeterminate -->
<div class="nx-progress-linear nx-progress-linear--indeterminate"
     role="progressbar"
     aria-valuetext="Loading"
     aria-label="Loading content">
  <!-- Animated fill -->
</div>
```

---

## Skeleton Loader

### Overview
Placeholder that mimics the shape of loading content. Reduces perceived load time and prevents layout shift.

### Usage Rules
- Always match the shape of the real content
- Use for initial page loads and content-heavy operations
- After 10 seconds of loading, show a fallback message + retry
- Prefer shimmer over pulse animation (less disruptive)

```tsx
import { Skeleton } from '@nexus-ds/core';

// Individual elements
<Skeleton width={200} height={20} />
<Skeleton circle size={40} />

// Text skeleton (multiple lines)
<Skeleton.Text lines={3} lastLineWidth="60%" />

// Preset layouts
<Skeleton.Card />  // Full card skeleton
<Skeleton.Table rows={5} columns={4} />  // Table skeleton
<Skeleton.List items={8} />  // List skeleton

// Custom composition
function ProjectCardSkeleton() {
  return (
    <div className="nx-card">
      <div className="flex items-center gap-3 mb-4">
        <Skeleton circle size={40} />
        <div>
          <Skeleton width={120} height={16} className="mb-2" />
          <Skeleton width={80} height={12} />
        </div>
      </div>
      <Skeleton.Text lines={2} className="mb-4" />
      <Skeleton width="100%" height={32} />
    </div>
  );
}
```

### Accessibility

```html
<!-- Screen reader should know content is loading, not broken -->
<div
  aria-busy="true"
  aria-label="Loading project information"
  role="region"
>
  <!-- Skeleton elements are aria-hidden -->
  <div class="nx-skeleton" aria-hidden="true">...</div>
</div>
```

---

## Notification Center

### Overview
A panel (typically in a drawer or popover) displaying a feed of historical and real-time notifications.

```tsx
import { NotificationCenter } from '@nexus-ds/core';

<NotificationCenter
  notifications={notifications}
  unreadCount={unreadCount}
  onMarkRead={handleMarkRead}
  onMarkAllRead={handleMarkAllRead}
  onClearAll={handleClearAll}
  onNotificationClick={handleNotificationClick}
  groupByDate
  categories={['All', 'Mentions', 'Assignments', 'System']}
/>
```

### Notification Item Anatomy

```
┌─────────────────────────────────────────────────────┐
│ ●  [Avatar]  User Name                    2m ago    │  ← Unread dot, avatar, time
│             commented on Project Alpha              │  ← Action description
│             "Great work on this feature!"           │  ← Content preview
│            [View comment]                           │  ← CTA
└─────────────────────────────────────────────────────┘
```

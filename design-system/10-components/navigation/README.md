# Navigation Components — Nexus Design System

---

## Top Navigation

### Overview
The primary navigation bar at the top of every page. Contains the product logo, global navigation links, search, notifications, and user account.

### Anatomy
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Logo] │ Products  Solutions  Docs  Pricing │    [🔍] [🔔] [Avatar] │
└─────────────────────────────────────────────────────────────────────┘
  Brand    Primary Navigation                    Utility Actions
```

**Zones:**
1. **Brand zone** (left) — Logo + product name
2. **Navigation zone** (center) — Primary navigation links (up to 7)
3. **Utility zone** (right) — Search, notifications, user menu

### Responsive Behavior

| Breakpoint | Behavior |
|------------|----------|
| Desktop (1024px+) | Full nav visible |
| Tablet (768–1023px) | Condensed nav; overflow to "More" |
| Mobile (< 768px) | Hamburger menu; full nav in drawer |

```tsx
import { TopNav } from '@nexus-ds/core';

<TopNav
  logo={<NexusLogo />}
  logoHref="/"
  logoLabel="Nexus Home"
  items={[
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Projects', href: '/projects', active: true },
    {
      label: 'Reports',
      children: [
        { label: 'Analytics', href: '/reports/analytics' },
        { label: 'Exports', href: '/reports/exports' },
      ]
    },
    { label: 'Settings', href: '/settings' },
  ]}
  actions={
    <>
      <SearchButton />
      <NotificationBell count={3} />
      <UserMenu
        user={currentUser}
        items={[
          { label: 'Profile', href: '/profile' },
          { label: 'Sign out', onClick: handleSignOut },
        ]}
      />
    </>
  }
/>
```

### Accessibility

```html
<header class="nx-topnav" role="banner">
  <a href="/" class="nx-topnav__logo" aria-label="Nexus - Go to home">
    <!-- Logo SVG -->
  </a>

  <nav class="nx-topnav__nav" aria-label="Main navigation">
    <ul role="list">
      <li>
        <a href="/dashboard" class="nx-topnav__link">Dashboard</a>
      </li>
      <li>
        <a href="/projects" class="nx-topnav__link nx-topnav__link--active"
           aria-current="page">Projects</a>
      </li>
      <li>
        <button
          class="nx-topnav__link nx-topnav__dropdown-trigger"
          aria-haspopup="menu"
          aria-expanded="false"
        >
          Reports
          <svg aria-hidden="true">...</svg>
        </button>
        <ul role="menu" aria-label="Reports menu" hidden>
          <li role="menuitem"><a href="/reports/analytics">Analytics</a></li>
          <li role="menuitem"><a href="/reports/exports">Exports</a></li>
        </ul>
      </li>
    </ul>
  </nav>

  <div class="nx-topnav__actions" role="group" aria-label="Account actions">
    <!-- Search, notifications, user menu -->
  </div>
</header>
```

---

## Side Navigation

### Overview
Vertical navigation panel for applications with multiple top-level sections. The backbone of enterprise dashboard layouts.

### Anatomy
```
┌─────────────────────────────┐
│ [Logo] Nexus           [≡] │  ← Header + collapse toggle
├─────────────────────────────┤
│ MAIN                        │  ← Section label
│ ⌂  Dashboard                │  ← Nav item
│ □  Projects          •12   │  ← Nav item + badge
│ 📊 Analytics                │
│ 📋 Reports                  │
│                             │
│ MANAGE                      │  ← Section label
│ 👥 Team                     │
│ ⚙️  Settings                 │
│                             │
├─────────────────────────────┤
│ [Avatar] John Doe      [↗] │  ← User profile footer
└─────────────────────────────┘
```

### Collapsed State (Icon-only)
```
┌────┐
│[≡] │
├────┤
│ ⌂  │
│ □  │ •
│ 📊 │
│ 📋 │
├────┤
│ 👥 │
│ ⚙️  │
├────┤
│ 👤 │
└────┘
```

### Props

```tsx
import { SideNav } from '@nexus-ds/core';

<SideNav
  logo={<NexusLogo />}
  collapsed={isCollapsed}
  onCollapsedChange={setIsCollapsed}
  sections={[
    {
      label: 'Main',
      items: [
        {
          icon: <HomeIcon />,
          label: 'Dashboard',
          href: '/dashboard',
        },
        {
          icon: <FolderIcon />,
          label: 'Projects',
          href: '/projects',
          badge: 12,
          active: true,
          children: [
            { label: 'All Projects', href: '/projects' },
            { label: 'My Projects', href: '/projects/mine' },
            { label: 'Shared', href: '/projects/shared' },
          ]
        },
        {
          icon: <ChartIcon />,
          label: 'Analytics',
          href: '/analytics',
        },
      ]
    },
    {
      label: 'Manage',
      items: [
        { icon: <UsersIcon />, label: 'Team', href: '/team' },
        { icon: <SettingsIcon />, label: 'Settings', href: '/settings' },
      ]
    }
  ]}
  footer={
    <SideNav.UserProfile
      user={currentUser}
      onProfileClick={() => navigate('/profile')}
      onSignOut={handleSignOut}
    />
  }
/>
```

### Keyboard Behavior

```
Navigate items:         Tab / Shift+Tab
Open/close section:     Enter / Space (on expandable items)
Navigate subitems:      Arrow Up / Down when expanded
Focus first subitem:    Arrow Right / Down
Close subitem group:    Escape / Arrow Left
Collapse nav:           Ctrl+[ (keyboard shortcut)
```

---

## Breadcrumb

### Overview
Shows the user's current location within the application hierarchy. Provides navigation back to parent levels.

### Anatomy
```
Home  /  Projects  /  Project Alpha  /  Settings
 ↑            ↑              ↑              ↑
Link         Link           Link        Current (not linked)
```

### Behavior
- Last item represents current page — not a link
- Truncates in the middle when path is too long
- Shows full path in tooltip on truncated segment

```tsx
import { Breadcrumb } from '@nexus-ds/core';

<Breadcrumb
  items={[
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'Project Alpha', href: '/projects/alpha' },
    { label: 'Settings' }, // No href = current page
  ]}
  maxItems={4}        // Truncates when > 4 items
  expandOnClick       // Shows full path when truncated item clicked
/>
```

```html
<nav aria-label="Breadcrumb">
  <ol class="nx-breadcrumb" role="list">
    <li>
      <a href="/" class="nx-breadcrumb__link">Home</a>
    </li>
    <li aria-hidden="true" class="nx-breadcrumb__separator">
      <svg>...</svg>
    </li>
    <li>
      <a href="/projects" class="nx-breadcrumb__link">Projects</a>
    </li>
    <li aria-hidden="true" class="nx-breadcrumb__separator">
      <svg>...</svg>
    </li>
    <li>
      <a href="/projects/alpha" class="nx-breadcrumb__link">Project Alpha</a>
    </li>
    <li aria-hidden="true" class="nx-breadcrumb__separator">
      <svg>...</svg>
    </li>
    <li>
      <span aria-current="page" class="nx-breadcrumb__current">
        Settings
      </span>
    </li>
  </ol>
</nav>
```

---

## Tabs

### Overview
Organizes related content into labeled sections within a single view. Only one panel visible at a time.

### Variants

| Variant | Description |
|---------|-------------|
| `line` | Underline indicator (default; most common) |
| `filled` | Background fill on active tab |
| `enclosed` | Border around tab group (card-like) |
| `segment` | Pill/chip style (for compact contexts) |

### Anatomy
```
[Tab 1]  [Tab 2]  [Tab 3]  [Tab 4]
─────────────────────────────────── ← Track
 ═══════                            ← Indicator (under Tab 1)

┌────────────────────────────────────────┐
│                                        │
│           Tab 1 Panel Content          │
│                                        │
└────────────────────────────────────────┘
```

```tsx
import { Tabs } from '@nexus-ds/core';

// Controlled
<Tabs value={activeTab} onChange={setActiveTab}>
  <Tabs.List aria-label="Project sections">
    <Tabs.Tab value="overview">Overview</Tabs.Tab>
    <Tabs.Tab value="activity">Activity <Tabs.Badge>14</Tabs.Badge></Tabs.Tab>
    <Tabs.Tab value="settings">Settings</Tabs.Tab>
    <Tabs.Tab value="billing" disabled>Billing</Tabs.Tab>
  </Tabs.List>

  <Tabs.Panel value="overview">
    <OverviewContent />
  </Tabs.Panel>
  <Tabs.Panel value="activity">
    <ActivityFeed />
  </Tabs.Panel>
  <Tabs.Panel value="settings">
    <ProjectSettings />
  </Tabs.Panel>
</Tabs>
```

### Accessibility

```html
<div class="nx-tabs">
  <div role="tablist" aria-label="Project sections" class="nx-tabs__list">
    <button
      role="tab"
      aria-selected="true"
      aria-controls="panel-overview"
      id="tab-overview"
      tabindex="0"
    >
      Overview
    </button>
    <button
      role="tab"
      aria-selected="false"
      aria-controls="panel-activity"
      id="tab-activity"
      tabindex="-1"
    >
      Activity
      <span class="nx-badge" aria-label="14 unread">14</span>
    </button>
    <button
      role="tab"
      aria-selected="false"
      aria-controls="panel-settings"
      id="tab-settings"
      tabindex="-1"
    >
      Settings
    </button>
  </div>

  <div
    role="tabpanel"
    id="panel-overview"
    aria-labelledby="tab-overview"
    tabindex="0"
  >
    <!-- Tab 1 content -->
  </div>

  <div role="tabpanel" id="panel-activity" aria-labelledby="tab-activity" hidden>
    <!-- Tab 2 content -->
  </div>
</div>
```

---

## Pagination

### Overview
Navigates through pages of content. Used below tables and lists.

### Variants
- `default` — Full pagination with page numbers
- `simple` — Previous/Next only (for unknown total)
- `mini` — Compact version for dense layouts

```tsx
import { Pagination } from '@nexus-ds/core';

<Pagination
  currentPage={currentPage}
  totalPages={43}
  totalItems={847}
  pageSize={20}
  onPageChange={setCurrentPage}
  onPageSizeChange={setPageSize}
  pageSizeOptions={[10, 20, 50, 100]}
  showPageSize
  showItemCount
/>
```

```html
<nav aria-label="Pagination" class="nx-pagination">
  <button
    class="nx-pagination__prev"
    aria-label="Previous page"
    disabled
  >
    <svg aria-hidden="true">...</svg>
    Previous
  </button>

  <ol role="list" class="nx-pagination__pages">
    <li>
      <button aria-label="Page 1" aria-current="page" class="nx-pagination__page--active">
        1
      </button>
    </li>
    <li><button aria-label="Page 2">2</button></li>
    <li><button aria-label="Page 3">3</button></li>
    <li aria-hidden="true"><span>…</span></li>
    <li><button aria-label="Page 43">43</button></li>
  </ol>

  <button class="nx-pagination__next" aria-label="Next page">
    Next
    <svg aria-hidden="true">...</svg>
  </button>
</nav>
```

---

## Stepper

### Overview
Guides users through multi-step processes. Shows progress, validates steps, and prevents skipping.

### Variants
- `horizontal` — Steps displayed in a row (default for 3–5 steps)
- `vertical` — Steps displayed vertically (for 5+ steps or complex steps)

```
Step 1      Step 2      Step 3      Step 4
  ●    ────    ○    ────    ○    ────    ○
Details    Review     Confirm    Complete
(Active)  (Upcoming) (Upcoming) (Upcoming)
```

```tsx
import { Stepper } from '@nexus-ds/core';

<Stepper
  currentStep={currentStep}
  steps={[
    {
      label: 'Project details',
      description: 'Name and description',
      status: 'complete',
    },
    {
      label: 'Team members',
      description: 'Invite collaborators',
      status: 'active',
    },
    {
      label: 'Permissions',
      description: 'Set access levels',
      status: 'upcoming',
    },
    {
      label: 'Review',
      description: 'Confirm setup',
      status: 'upcoming',
    },
  ]}
  onStepClick={handleStepClick} // Optional — allow clicking completed steps
/>
```

### Step States

| State | Icon | Description |
|-------|------|-------------|
| `upcoming` | Number | Not yet reached |
| `active` | Filled number | Currently on this step |
| `complete` | Checkmark | Successfully completed |
| `error` | X mark | Has validation errors; user must fix |
| `disabled` | Muted number | Cannot be accessed yet |

### Accessibility

```html
<nav aria-label="Project setup progress" class="nx-stepper">
  <ol role="list">
    <li class="nx-step nx-step--complete" aria-current="false">
      <span class="nx-step__icon" aria-hidden="true">✓</span>
      <span class="nx-step__label">
        Project details
        <span class="nx-visually-hidden"> - Completed</span>
      </span>
    </li>
    <li class="nx-step nx-step--active" aria-current="step">
      <span class="nx-step__icon" aria-hidden="true">2</span>
      <span class="nx-step__label">
        Team members
        <span class="nx-visually-hidden"> - Current step</span>
      </span>
    </li>
    <li class="nx-step nx-step--upcoming" aria-current="false">
      <span class="nx-step__icon" aria-hidden="true">3</span>
      <span class="nx-step__label">
        Permissions
        <span class="nx-visually-hidden"> - Not started</span>
      </span>
    </li>
  </ol>
</nav>
```

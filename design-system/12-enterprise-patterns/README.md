# Enterprise Patterns — Nexus Design System

---

## 1. Authentication Pattern

### Overview
Consistent authentication experience across all products: login, registration, password reset, MFA.

### Login Screen

```
┌─────────────────────────────────────────────────────────────────┐
│                    [Company Logo]                               │
│                                                                 │
│              Sign in to Nexus                                   │
│         ─────────────────────────────                          │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  [SSO Button: Continue with Google]                     │   │
│  │  [SSO Button: Continue with Microsoft]                  │   │
│  │  ─────────────────── or ──────────────────              │   │
│  │  Email                                                  │   │
│  │  ┌──────────────────────────────────────┐               │   │
│  │  │ name@company.com                     │               │   │
│  │  └──────────────────────────────────────┘               │   │
│  │  Password                              Forgot password? │   │
│  │  ┌──────────────────────────────────────┐               │   │
│  │  │ ••••••••••••••                    👁 │               │   │
│  │  └──────────────────────────────────────┘               │   │
│  │  [Sign in]                                              │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│           Don't have an account? Sign up                        │
└─────────────────────────────────────────────────────────────────┘
```

### MFA Challenge Screen

```tsx
import { AuthPattern } from '@nexus-ds/patterns';

<AuthPattern.MFAChallenge
  method="totp"  // 'totp' | 'sms' | 'email' | 'push'
  maskedTarget="***-***-7890"  // For SMS/email
  onSubmit={handleMFASubmit}
  onResend={handleResend}
  onSwitchMethod={() => setMFAMethod('sms')}
  remainingAttempts={3}
/>
```

### Auth Pattern Rules

1. **SSO first** — Show SSO options above email/password when available
2. **Show/hide password** — Always provide toggle on password fields
3. **Inline validation** — Validate on blur, not on submit
4. **Clear error messages** — Never expose security details in errors
5. **Remember me** — 30-day persistent login (default checked for enterprise)
6. **Rate limiting** — Communicate lockout state clearly

---

## 2. User Management Pattern

### User List Page

```
┌─────────────────────────────────────────────────────────────────┐
│ Team Members                          [Invite member] [Export]  │
├─────────────────────────────────────────────────────────────────┤
│ [Search members...]    [Role ▼] [Status ▼] [Department ▼]       │
├─────────────────────────────────────────────────────────────────┤
│ ☐ │ Member          │ Role          │ Status    │ Joined   │ ⋯  │
├─────────────────────────────────────────────────────────────────┤
│ ☐ │ [Avatar] Jane S │ Admin         │ ● Active  │ Jan 2023 │ ⋯  │
│ ☐ │ [Avatar] John D │ Member        │ ● Active  │ Mar 2023 │ ⋯  │
│ ☐ │ [Avatar] Mike R │ Viewer        │ ○ Invited │ —        │ ⋯  │
└─────────────────────────────────────────────────────────────────┘
```

### Invite Flow

1. Click "Invite member"
2. Enter email addresses (comma-separated or one-by-one)
3. Select role
4. Optional: Customize invitation message
5. Preview invitation email
6. Send invitations
7. Toast: "Invitations sent to 3 people"
8. User appears in list with "Invited" status

### Role Management

```tsx
import { RoleSelector } from '@nexus-ds/patterns';

<RoleSelector
  roles={[
    {
      value: 'admin',
      label: 'Admin',
      description: 'Full access to all features and settings',
      permissions: ['read', 'write', 'delete', 'admin'],
    },
    {
      value: 'member',
      label: 'Member',
      description: 'Can view and edit most content',
      permissions: ['read', 'write'],
    },
    {
      value: 'viewer',
      label: 'Viewer',
      description: 'Read-only access',
      permissions: ['read'],
    },
  ]}
  value={selectedRole}
  onChange={setSelectedRole}
  showPermissions
/>
```

---

## 3. Administration Pattern

### Settings Page Layout

```
┌────────────────────────────────────────────────────────────────┐
│ Settings                                                       │
├───────────────────────┬────────────────────────────────────────┤
│ ORGANIZATION          │  General                               │
│ › General             │  ─────────────────────────────────     │
│   Members             │  Organization name                     │
│   Security            │  ┌────────────────────┐               │
│   Billing             │  │ Nexus Corp         │               │
│   Integrations        │  └────────────────────┘               │
│                       │  [Save changes]                        │
│ PRODUCT               │                                        │
│   Projects            │  ─────────────────────────────────     │
│   Notifications       │  Danger Zone                           │
│   API Keys            │  ┌──────────────────────────────────┐  │
│                       │  │ Delete organization              │  │
│ MY ACCOUNT            │  │ This cannot be undone. All data  │  │
│   Profile             │  │ will be permanently deleted.     │  │
│   Preferences         │  │ [Delete organization]            │  │
│   Security            │  └──────────────────────────────────┘  │
└───────────────────────┴────────────────────────────────────────┘
```

### Settings Pattern Rules

1. **Save/Cancel at bottom** of each section — not sticky header
2. **Danger Zone** at the bottom, visually separated
3. **Inline confirmation** for destructive settings changes
4. **Unsaved changes indicator** — warn before navigation
5. **API keys** — show only once; copy-to-clipboard; mask after creation

---

## 4. Search Experience Pattern

### Global Search

Triggered by `Cmd+K` / `Ctrl+K` from anywhere in the application.

```
╔══════════════════════════════════════════════════════════════╗
║ 🔍  Search projects, people, files...            [Esc]       ║
╠══════════════════════════════════════════════════════════════╣
║ RECENT                                                       ║
║  📁  Project Alpha                                  Project  ║
║  📊  Q4 Revenue Report                              Report   ║
║  👤  Jane Smith                                     Person   ║
╠══════════════════════════════════════════════════════════════╣
║ RESULTS FOR "analytics"                                      ║
║  📊  Analytics Dashboard                            Page     ║
║  📁  Analytics Widget Component                     File     ║
║  🔖  Analytics Report Template                      Template ║
║  👤  Analytics Team                                 Group    ║
╠══════════════════════════════════════════════════════════════╣
║ [↑↓] Navigate  [Enter] Open  [→] Preview  [Esc] Close        ║
╚══════════════════════════════════════════════════════════════╝
```

### Search Implementation

```tsx
import { GlobalSearch } from '@nexus-ds/patterns';

<GlobalSearch
  placeholder="Search everything..."
  searchFn={searchAPI}
  recentItems={recentItems}
  categories={[
    { id: 'projects', label: 'Projects', icon: <FolderIcon /> },
    { id: 'reports', label: 'Reports', icon: <ChartIcon /> },
    { id: 'people', label: 'People', icon: <UsersIcon /> },
    { id: 'files', label: 'Files', icon: <FileIcon /> },
  ]}
  keyboard="cmd+k"
  onSelect={handleSelect}
  onOpen={trackSearchOpen}
  maxResults={10}
  debounce={200}
/>
```

---

## 5. Notification Pattern

### Notification Architecture

```
Real-time Events (WebSocket)
           ↓
    Notification Service
           ↓
    ┌──────────────────────┐
    │  Toast (immediate)   │  ← For user-triggered events
    │  Bell counter update │  ← For background events
    │  Email (async)       │  ← For important off-session events
    │  Push notification   │  ← For mobile/desktop apps
    └──────────────────────┘
```

### Notification Preferences UI

```tsx
<NotificationPreferences
  categories={[
    {
      id: 'mentions',
      label: 'Mentions & Comments',
      description: 'When someone mentions you or comments on your work',
      channels: {
        inApp: { enabled: true, editable: false },
        email: { enabled: true, editable: true },
        push: { enabled: true, editable: true },
      }
    },
    {
      id: 'assignments',
      label: 'Task Assignments',
      description: 'When tasks are assigned to or from you',
      channels: {
        inApp: { enabled: true, editable: false },
        email: { enabled: true, editable: true },
        push: { enabled: false, editable: true },
      }
    },
  ]}
  digestOptions={[
    { value: 'instant', label: 'Instant' },
    { value: 'hourly', label: 'Hourly digest' },
    { value: 'daily', label: 'Daily digest at 8am' },
  ]}
  onChange={savePreferences}
/>
```

---

## 6. Workflow Automation Pattern

### Workflow List

```
┌─────────────────────────────────────────────────────────────────┐
│ Workflows                             [+ New workflow] [Import] │
├─────────────────────────────────────────────────────────────────┤
│ [Active (12)] [Draft (4)] [All]                   [Search...]   │
├────────────────────────────────────────────────────────────────┤
│ Name                   │ Trigger      │ Status   │ Last run     │
├────────────────────────────────────────────────────────────────┤
│ New user onboarding    │ User signup  │ ● Active │ 2 mins ago   │
│ Weekly digest email    │ Schedule     │ ● Active │ 3 days ago   │
│ Overdue task alert     │ Date trigger │ ● Active │ 1 hour ago   │
│ Data export to S3      │ Webhook      │ ○ Draft  │ Never        │
└────────────────────────────────────────────────────────────────┘
```

### Workflow States

| State | Description |
|-------|-------------|
| `active` | Running and enabled |
| `paused` | Manually paused; will not trigger |
| `draft` | Not yet activated |
| `error` | Last execution failed |
| `disabled` | Administratively disabled |

---

## 7. Data Entry Pattern

### Form Design Rules

1. **One column for most forms** — easier to scan than multi-column
2. **Group related fields** with visual sections
3. **Smart defaults** — pre-fill with sensible values
4. **Autosave for long forms** — with indicator "Draft saved 30s ago"
5. **Inline validation** — on blur, not on keystroke
6. **Progress bar for multi-step** — always show where user is
7. **Error summary at top** — for forms with multiple errors on submit

```tsx
import { Form } from '@nexus-ds/patterns';

<Form onSubmit={handleSubmit} autoSave>
  <Form.Section title="Basic information">
    <TextField label="Project name" required />
    <TextArea label="Description" rows={3} />
    <Select label="Category" options={categories} required />
  </Form.Section>

  <Form.Section title="Team">
    <MultiSelect label="Assign members" options={teamMembers} />
    <Select label="Project lead" options={teamMembers} />
  </Form.Section>

  <Form.Section title="Timeline">
    <DateRangePicker label="Project dates" />
    <Select label="Priority" options={priorities} />
  </Form.Section>

  <Form.Footer>
    <Button variant="secondary" onClick={handleCancel}>Cancel</Button>
    <Button variant="primary" type="submit" loading={isSubmitting}>
      Create project
    </Button>
  </Form.Footer>
</Form>
```

---

## 8. Reporting Pattern

### Report Builder

```tsx
import { ReportBuilder } from '@nexus-ds/patterns';

<ReportBuilder
  availableMetrics={metrics}
  availableDimensions={dimensions}
  availableFilters={filterDefs}
  onBuild={handleBuildReport}
  onSave={handleSaveReport}
  onExport={handleExport}
  visualizations={['table', 'bar', 'line', 'pie']}
  defaultVisualization="table"
  maxColumns={20}
/>
```

---

## 9. AI-Assisted Workflow Pattern

### AI-Assisted Data Entry

AI fills in form fields based on context. User reviews and edits before submitting.

```tsx
import { AIAssistedForm } from '@nexus-ds/patterns';

<AIAssistedForm
  onAIFill={async (formContext) => {
    return await aiAPI.fillForm(formContext);
  }}
  fillIndicator // Shows which fields were AI-filled
  editableAfterFill // User can edit AI suggestions
  confidenceThreshold={0.7} // Only fill fields with confidence > 70%
>
  <TextField label="Title" />
  <TextArea label="Description" />
  <Select label="Category" />
  <MultiSelect label="Tags" />
</AIAssistedForm>
```

---

## 10. Dashboard Experience Pattern

### Dashboard Anatomy

```
┌─────────────────────────────────────────────────────────────────┐
│ Good morning, Jane 👋     Overview Dashboard  [Edit] [Share]    │
│ Monday, January 10 · 847 active projects                        │
├─────────────────────────────────────────────────────────────────┤
│                        AI INSIGHT PANEL                         │
│  ✦ 3 projects are at risk of missing their Q1 deadline         │
│  [Review at-risk projects →]                                    │
├─────────────────────────────────────────────────────────────────┤
│ [KPI] Revenue │ [KPI] Active Users │ [KPI] Completion Rate      │
├─────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────┐ ┌─────────────────────────────┐   │
│ │  Revenue Trend (Line)    │ │  User Activity (Bar)        │   │
│ │                          │ │                             │   │
│ │  ∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿         │ │  ████ ████ ████ ████        │   │
│ └──────────────────────────┘ └─────────────────────────────┘   │
├─────────────────────────────────────────────────────────────────┤
│                   Recent Activity                               │
│  • Jane created Project Alpha · 2 mins ago                     │
│  • Deploy Bot deployed v2.4.0 to production · 1 hour ago       │
└─────────────────────────────────────────────────────────────────┘
```

### Personalization

```tsx
<Dashboard
  userId={currentUser.id}
  defaultLayout={defaultLayout}
  onLayoutSave={saveLayout}
  editable
  addableWidgets={availableWidgets}
  refreshInterval={30000}
  greeting
  aiInsights
/>
```

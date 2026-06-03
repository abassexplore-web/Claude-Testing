# Input Components — Nexus Design System

---

## Text Field

### Overview
The text field is the most fundamental input component. It accepts single-line text, numbers, email addresses, passwords, and other short-form input.

### Anatomy
```
┌─────────────────────────────────────────────────────────────┐
│ Label *                                              [?]     │  ← Label + Required + Tooltip
├─────────────────────────────────────────────────────────────┤
│ [Icon]  Placeholder text                        [Clear] [↑]│  ← Prefix icon, value, suffix actions
└─────────────────────────────────────────────────────────────┘
  Helper text or error message                               ← Description
```

**Parts:**
1. **Label** — Required by default; describes the expected input
2. **Required indicator** — `*` paired with screen reader text "required"
3. **Input container** — Bordered area with background
4. **Leading icon** (optional) — Provides visual context (e.g., search, email, lock)
5. **Placeholder** — Disappears on input; not a substitute for label
6. **Value** — The entered text
7. **Clear button** (optional) — Appears when field has value
8. **Trailing element** (optional) — Icon button, unit label, or action
9. **Helper text** — Persistent guidance below the field
10. **Error message** — Replaces helper text on validation failure
11. **Character count** (optional) — Shows current/max characters

### Variants

| Variant | Use Case |
|---------|----------|
| `default` | Standard text input |
| `search` | Search with magnifier icon |
| `password` | Masked input with show/hide toggle |
| `number` | Numeric input with step controls |
| `email` | Email with envelope icon |
| `url` | URL with link icon |
| `phone` | Phone with dial icon |
| `currency` | Currency with symbol prefix |
| `unit` | Value with unit suffix (km, lbs, etc.) |

### Sizes

| Size | Height | Font | Padding (H) | Use |
|------|--------|------|------------|-----|
| `sm` | 28px | 12px | 8px | Dense tables, compact forms |
| `md` | 36px | 14px | 12px | **Default** |
| `lg` | 44px | 16px | 16px | Primary forms, accessibility-critical |

### States

| State | Visual | Accessibility |
|-------|--------|---------------|
| Default | Border: `--nexus-color-border-strong` | — |
| Hover | Border: `--nexus-color-border-stronger` | — |
| Focus | Border: `--nexus-color-border-focus` + 2px ring | `aria-describedby` active |
| Filled | Value text visible | — |
| Disabled | Background: sunken, text: muted, no interaction | `disabled` attr; `aria-disabled="true"` |
| Read-only | No border change; cursor: default | `readonly` attr; `aria-readonly="true"` |
| Error | Border: danger, error icon | `aria-invalid="true"`, error via `aria-describedby` |
| Success | Border: success, check icon | — |
| Loading | Trailing spinner | `aria-busy="true"` |

### React API

```tsx
import { TextField } from '@nexus-ds/core';

// Basic usage
<TextField
  label="Email address"
  placeholder="Enter your email"
  type="email"
  required
/>

// With validation
<TextField
  label="Email address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={emailError}
  helperText="We'll send your confirmation here"
  required
/>

// All props
interface TextFieldProps {
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  type?: 'text' | 'email' | 'password' | 'number' | 'search' | 'url' | 'tel';
  placeholder?: string;
  helperText?: string;
  error?: string | boolean;
  success?: boolean;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
  leadingIcon?: React.ReactNode;
  trailingElement?: React.ReactNode;
  clearable?: boolean;
  maxLength?: number;
  showCharCount?: boolean;
  autoComplete?: string;
  id?: string;
  name?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
}
```

### Accessibility

```html
<div class="nx-field">
  <label for="field-1" class="nx-field-label">
    Email address
    <span aria-hidden="true"> *</span>
    <span class="nx-visually-hidden"> (required)</span>
  </label>
  <input
    id="field-1"
    type="email"
    class="nx-input"
    required
    aria-required="true"
    aria-describedby="field-1-hint field-1-error"
    aria-invalid="false"
    autocomplete="email"
    placeholder="name@company.com"
  />
  <p id="field-1-hint" class="nx-field-hint">
    We'll send your confirmation here
  </p>
  <p id="field-1-error" class="nx-field-error" role="alert" hidden>
    Please enter a valid email address
  </p>
</div>
```

---

## Text Area

### Overview
Multi-line text input for longer content: descriptions, comments, notes, messages.

### Anatomy
```
┌──────────────────────────────────────────────────────────┐
│ Label *                                                   │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  Placeholder text...                                     │
│                                                          │
│                                                          │
│                                                       ↘  │  ← Resize handle
└──────────────────────────────────────────────────────────┘
  Helper text                              0 / 500 chars
```

### Props (additions to TextField)

```tsx
interface TextAreaProps extends Omit<TextFieldProps, 'type' | 'leadingIcon'> {
  rows?: number;            // Default: 3
  minRows?: number;         // For auto-resize
  maxRows?: number;         // For auto-resize cap
  resize?: 'none' | 'vertical' | 'horizontal' | 'both'; // Default: 'vertical'
  autoResize?: boolean;     // Grows with content
}
```

---

## Search

### Overview
Specialized input for search queries with search icon, clear button, optional typeahead/autocomplete.

### Behavior
1. User types → debounced `onSearch` fires (300ms default)
2. Results appear in a dropdown panel below
3. User can navigate results with arrow keys
4. Enter selects highlighted result
5. Escape clears query and closes results
6. Empty state shown when no results found

```tsx
import { Search } from '@nexus-ds/core';

<Search
  placeholder="Search projects, people, files..."
  onSearch={async (query) => {
    const results = await searchAPI(query);
    return results;
  }}
  onSelect={(result) => navigate(result.url)}
  renderResult={(result) => (
    <Search.Result
      icon={result.type === 'project' ? <ProjectIcon /> : <PersonIcon />}
      title={result.name}
      description={result.description}
    />
  )}
  emptyState={
    <Search.Empty
      title="No results found"
      description="Try different keywords"
    />
  }
/>
```

---

## Select

### Overview
Single-selection dropdown for choosing one option from a list. Use when 5+ options exist; use Radio buttons for ≤ 4 options.

### Anatomy
```
Label
┌───────────────────────────────────────────────┐
│  [Icon?]  Selected option / Placeholder     [∨] │
└───────────────────────────────────────────────┘

When open:
┌───────────────────────────────────────────────┐
│  [Icon?]  Selected option                   [∧] │
├───────────────────────────────────────────────┤
│  Option 1                                     │
│  Option 2                               ✓     │
│  Option 3                                     │
│  ─────────────────                            │
│  Option Group Header                          │
│    Grouped Option A                           │
│    Grouped Option B                           │
└───────────────────────────────────────────────┘
```

### React API

```tsx
import { Select } from '@nexus-ds/core';

<Select
  label="Country"
  placeholder="Select a country"
  value={country}
  onChange={setCountry}
  required
>
  <Select.Group label="North America">
    <Select.Option value="us">United States</Select.Option>
    <Select.Option value="ca">Canada</Select.Option>
  </Select.Group>
  <Select.Group label="Europe">
    <Select.Option value="gb">United Kingdom</Select.Option>
    <Select.Option value="de">Germany</Select.Option>
  </Select.Group>
</Select>

// Data-driven
<Select
  label="Status"
  options={[
    { value: 'active', label: 'Active', icon: <CheckIcon /> },
    { value: 'draft', label: 'Draft' },
    { value: 'archived', label: 'Archived', disabled: true },
  ]}
  value={status}
  onChange={setStatus}
/>
```

### Keyboard Behavior

```
Closed → Open:    Enter / Space / Arrow Down / Arrow Up
Navigate:         Arrow Up / Arrow Down
Select:           Enter / Space
Search:           Type (filters options)
Close:            Escape / Tab
```

---

## Multi-Select

### Overview
Selection of multiple options from a list. Selected items appear as chips/tags below or within the input.

```tsx
<MultiSelect
  label="Assignees"
  options={teamMembers}
  value={selectedAssignees}
  onChange={setSelectedAssignees}
  renderOption={(member) => (
    <div className="flex items-center gap-2">
      <Avatar src={member.avatar} size="sm" />
      {member.name}
    </div>
  )}
  renderTag={(member) => (
    <Tag
      label={member.name}
      avatar={member.avatar}
      onRemove={() => removeAssignee(member.id)}
    />
  )}
  maxSelected={5}
  searchable
  placeholder="Add assignees..."
/>
```

---

## Checkbox

### Overview
Binary input for yes/no, true/false, or for selecting multiple items from a visible list.

### States

| State | Visual | ARIA |
|-------|--------|------|
| Unchecked | Empty box | `aria-checked="false"` |
| Checked | Box with checkmark | `aria-checked="true"` |
| Indeterminate | Box with dash | `aria-checked="mixed"` |
| Hover | Elevated border | — |
| Focus | Focus ring | — |
| Disabled | Muted colors | `disabled`; `aria-disabled="true"` |
| Error | Red border | `aria-invalid="true"` |

```tsx
import { Checkbox, CheckboxGroup } from '@nexus-ds/core';

// Single checkbox
<Checkbox
  label="I agree to the terms and conditions"
  description="By checking this box you agree to our Terms of Service and Privacy Policy"
  required
  checked={agreed}
  onChange={(e) => setAgreed(e.target.checked)}
/>

// Checkbox group
<CheckboxGroup
  label="Permissions"
  value={permissions}
  onChange={setPermissions}
  error={permissionsError}
>
  <Checkbox value="read" label="Read" />
  <Checkbox value="write" label="Write" />
  <Checkbox value="delete" label="Delete" description="Cannot be undone" />
  <Checkbox value="admin" label="Admin" disabled />
</CheckboxGroup>

// Indeterminate (parent checkbox)
<Checkbox
  label="Select all"
  checked={allSelected}
  indeterminate={someSelected && !allSelected}
  onChange={handleSelectAll}
/>
```

---

## Radio

### Overview
Single-selection from a visible list of mutually exclusive options. Use for ≤ 6 options; use Select for more.

```tsx
import { Radio, RadioGroup } from '@nexus-ds/core';

<RadioGroup
  label="Notification frequency"
  value={frequency}
  onChange={setFrequency}
  description="How often would you like to receive notifications?"
>
  <Radio value="realtime" label="Real-time" description="As events happen" />
  <Radio value="hourly" label="Hourly digest" description="Once per hour" />
  <Radio value="daily" label="Daily digest" description="Once per day at 8am" />
  <Radio value="never" label="Never" />
</RadioGroup>
```

---

## Toggle (Switch)

### Overview
Binary control for enabling/disabling a setting. The preferred alternative to a checkbox when the action has an immediate effect.

### Do/Don't

| Do | Don't |
|----|-------|
| Use for settings that take effect immediately | Use for form values requiring submission |
| Label what is being toggled | Use when a checkbox is more appropriate |
| Describe the ON state in the label | Use ambiguous labels ("Toggle this") |

```tsx
import { Toggle } from '@nexus-ds/core';

<Toggle
  label="Email notifications"
  description="Receive email updates about your projects"
  checked={emailNotifications}
  onChange={(checked) => {
    setEmailNotifications(checked);
    savePreference('email-notifications', checked);
  }}
/>

// With loading state (while saving)
<Toggle
  label="Dark mode"
  checked={darkMode}
  onChange={handleDarkModeToggle}
  loading={isSaving}
/>
```

---

## Date Picker

### Overview
Input for selecting a single date, date range, or date-time. Uses a calendar popover.

### Variants
- `date` — Calendar date selection
- `dateRange` — Start + end date selection
- `dateTime` — Date + time selection
- `time` — Time-only selection (see Time Picker)
- `month` — Month + year selection
- `year` — Year-only selection

```tsx
import { DatePicker, DateRangePicker } from '@nexus-ds/core';

// Single date
<DatePicker
  label="Start date"
  value={startDate}
  onChange={setStartDate}
  minDate={today}
  maxDate={oneYearFromNow}
  disabledDates={holidays}
  format="MMM D, YYYY"
  required
/>

// Date range
<DateRangePicker
  label="Project timeline"
  startLabel="Start date"
  endLabel="End date"
  value={dateRange}
  onChange={setDateRange}
  minDate={today}
  presets={[
    { label: 'Next 7 days', getValue: () => [today, addDays(today, 7)] },
    { label: 'Next 30 days', getValue: () => [today, addDays(today, 30)] },
    { label: 'This quarter', getValue: () => thisQuarterRange() },
  ]}
/>
```

### Accessibility

- Calendar navigable entirely with keyboard
- Dates announced as "Day Month Year, Day of week"
- Selected date announced as "selected"
- Today's date announced as "today"
- Disabled dates announced as "unavailable"

---

## File Upload

### Overview
Allows users to upload one or more files via click-to-browse or drag-and-drop.

### Variants
- `button` — Simple "Choose file" button
- `dropzone` — Large drag-and-drop area
- `inline` — Compact inline version

```tsx
import { FileUpload } from '@nexus-ds/core';

<FileUpload
  label="Upload documents"
  accept=".pdf,.docx,.xlsx"
  maxSize={10 * 1024 * 1024} // 10MB
  maxFiles={5}
  multiple
  onUpload={async (files) => {
    const results = await uploadFiles(files);
    return results;
  }}
  onError={(errors) => {
    errors.forEach(error => showToast({ type: 'error', message: error.message }));
  }}
  helperText="PDF, DOCX, XLSX up to 10MB each"
  dropzoneLabel="Drag files here or click to browse"
/>
```

### File Upload States

1. **Empty** — Dropzone with instructions
2. **Drag Active** — Highlighted border, "Drop to upload" message
3. **Uploading** — Progress bar per file
4. **Complete** — File list with checkmarks
5. **Error** — Error message per failed file, retry option
6. **Mixed** — Some success, some error (shows both)

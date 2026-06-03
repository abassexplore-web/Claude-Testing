# Data Display Components — Nexus Design System

---

## Table / Data Grid

### Overview
The table and data grid are the most complex components in Nexus. They handle large volumes of structured data with sorting, filtering, pagination, selection, inline editing, and more.

**Table** — Simpler, read-only or limited interactivity. Best for < 100 rows, basic sorting.  
**Data Grid** — Full-featured, enterprise-grade. Virtualized for thousands of rows. Supports editing, column management, row grouping, aggregation.

---

### Data Grid Features Matrix

| Feature | Table | Data Grid |
|---------|-------|-----------|
| Sorting | ✓ | ✓ |
| Filtering | Basic | Advanced |
| Pagination | ✓ | ✓ + Virtual scroll |
| Row selection | ✓ | ✓ |
| Column resize | — | ✓ |
| Column reorder | — | ✓ |
| Column hide/show | — | ✓ |
| Row grouping | — | ✓ |
| Row expansion | ✓ | ✓ |
| Inline editing | — | ✓ |
| Aggregation | — | ✓ |
| Frozen columns | — | ✓ |
| Frozen rows | — | ✓ |
| Virtual scrolling | — | ✓ |
| Row actions | ✓ | ✓ |
| Bulk actions | ✓ | ✓ |
| Export | — | ✓ |
| Density control | ✓ | ✓ |

---

### Table API

```tsx
import { Table } from '@nexus-ds/core';

<Table
  data={projects}
  aria-label="Projects"
  columns={[
    {
      key: 'select',
      type: 'select',
      width: 40,
    },
    {
      key: 'name',
      header: 'Project name',
      sortable: true,
      render: (row) => (
        <Link href={`/projects/${row.id}`}>{row.name}</Link>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (row) => (
        <StatusBadge status={row.status} />
      ),
    },
    {
      key: 'owner',
      header: 'Owner',
      render: (row) => (
        <div className="flex items-center gap-2">
          <Avatar src={row.owner.avatar} size="xs" />
          {row.owner.name}
        </div>
      ),
    },
    {
      key: 'createdAt',
      header: 'Created',
      sortable: true,
      render: (row) => (
        <time dateTime={row.createdAt}>
          {formatDate(row.createdAt)}
        </time>
      ),
    },
    {
      key: 'actions',
      type: 'actions',
      actions: (row) => [
        { label: 'Edit', icon: <EditIcon />, onClick: () => handleEdit(row) },
        { label: 'Duplicate', icon: <CopyIcon />, onClick: () => handleDuplicate(row) },
        { separator: true },
        { label: 'Delete', icon: <TrashIcon />, variant: 'danger', onClick: () => handleDelete(row) },
      ],
    },
  ]}
  sortState={sortState}
  onSortChange={setSortState}
  selectedRows={selectedRows}
  onSelectionChange={setSelectedRows}
  loading={isLoading}
  emptyState={
    <Table.Empty
      title="No projects found"
      description="Create your first project to get started"
      action={<Button onClick={handleCreate}>Create project</Button>}
    />
  }
/>
```

---

### Data Grid API

```tsx
import { DataGrid } from '@nexus-ds/core';

<DataGrid
  rows={rows}
  columns={columns}
  rowKeyGetter={(row) => row.id}

  // Sorting
  sortModel={sortModel}
  onSortModelChange={setSortModel}

  // Filtering
  filterModel={filterModel}
  onFilterModelChange={setFilterModel}

  // Pagination
  paginationModel={paginationModel}
  onPaginationModelChange={setPaginationModel}
  rowCount={totalRows}
  paginationMode="server" // 'client' | 'server'

  // Selection
  checkboxSelection
  selectionModel={selectionModel}
  onSelectionModelChange={setSelectionModel}

  // Features
  columnVisibilityModel={columnVisibility}
  onColumnVisibilityModelChange={setColumnVisibility}
  density="compact"
  disableVirtualization={false}
  editMode="row" // 'cell' | 'row'
  processRowUpdate={handleRowUpdate}

  // Slots
  slots={{
    toolbar: CustomToolbar,
    noRowsOverlay: EmptyState,
    loadingOverlay: LoadingOverlay,
  }}
/>
```

---

### Data Grid Column Types

| Type | Behavior |
|------|----------|
| `string` | Default text display |
| `number` | Right-aligned, numeric formatting |
| `date` | Formatted date display + date filter |
| `dateTime` | Date + time display |
| `boolean` | Checkmark / cross icon |
| `singleSelect` | Dropdown edit + filter |
| `actions` | Row action buttons |
| `custom` | Custom renderer |

---

## Card

### Overview
A contained surface that groups related content and actions. Cards are the building block of dashboard layouts.

### Variants

| Variant | Use Case |
|---------|----------|
| `default` | Standard content grouping |
| `outlined` | Lighter emphasis, no shadow |
| `elevated` | Higher emphasis, stronger shadow |
| `interactive` | Clickable card (hover states) |
| `selected` | Selected state for selectable cards |
| `flat` | No border, no shadow (for nested contexts) |

### Anatomy

```
┌─────────────────────────────────────────────────┐
│ Card header                           [Actions]  │  ← Header
│ Optional subtitle                               │
├─────────────────────────────────────────────────┤
│                                                 │
│  Card content area                              │  ← Body
│                                                 │
├─────────────────────────────────────────────────┤
│ [Secondary Action]              [Primary Action] │  ← Footer
└─────────────────────────────────────────────────┘
```

```tsx
import { Card } from '@nexus-ds/core';

<Card>
  <Card.Header
    title="Project Alpha"
    subtitle="Last updated 2 hours ago"
    actions={
      <IconButton icon={<MoreIcon />} aria-label="Project options" />
    }
  />
  <Card.Body>
    <p>Project description and content here.</p>
  </Card.Body>
  <Card.Footer>
    <Button variant="secondary">View details</Button>
    <Button variant="primary">Edit project</Button>
  </Card.Footer>
</Card>

// Interactive card
<Card
  as="a"
  href="/projects/alpha"
  variant="interactive"
  aria-label="Project Alpha - View project details"
>
  <Card.Body>
    <h3>Project Alpha</h3>
    <p>Team: Engineering</p>
  </Card.Body>
</Card>
```

---

## Accordion

### Overview
Vertically stacked list of headers that expand/collapse to show/hide content. Reduces cognitive load by hiding secondary content.

### Variants
- `default` — Standard bordered accordion
- `flush` — No border, flush with container
- `separated` — Cards with gap between items

### Behavior Modes
- `single` — Only one item open at a time (default)
- `multiple` — Multiple items can be open simultaneously

```tsx
import { Accordion } from '@nexus-ds/core';

<Accordion type="single" defaultValue="item-1" collapsible>
  <Accordion.Item value="item-1">
    <Accordion.Trigger>
      What is the Nexus Design System?
    </Accordion.Trigger>
    <Accordion.Content>
      <p>Nexus is an enterprise-grade design system...</p>
    </Accordion.Content>
  </Accordion.Item>

  <Accordion.Item value="item-2">
    <Accordion.Trigger>
      How do I install it?
    </Accordion.Trigger>
    <Accordion.Content>
      <p>Run <code>npm install @nexus-ds/core</code></p>
    </Accordion.Content>
  </Accordion.Item>
</Accordion>
```

```html
<!-- Accessibility pattern -->
<div class="nx-accordion">
  <h3 class="nx-accordion__heading">
    <button
      class="nx-accordion__trigger"
      aria-expanded="true"
      aria-controls="section-1"
      id="trigger-1"
    >
      <span>What is Nexus?</span>
      <svg aria-hidden="true" class="nx-accordion__icon">...</svg>
    </button>
  </h3>
  <div
    id="section-1"
    role="region"
    aria-labelledby="trigger-1"
    class="nx-accordion__content"
  >
    <p>Nexus is an enterprise-grade design system...</p>
  </div>
</div>
```

---

## Tree View

### Overview
Hierarchical navigation component for nested data structures — file systems, org charts, category trees.

```tsx
import { TreeView } from '@nexus-ds/core';

<TreeView
  data={fileTree}
  defaultExpanded={['src', 'src/components']}
  selected={selectedFile}
  onSelect={setSelectedFile}
  renderNode={(node) => (
    <TreeView.Node
      icon={node.type === 'folder' ? <FolderIcon /> : <FileIcon />}
      label={node.name}
      badge={node.type === 'folder' ? node.children?.length : undefined}
    />
  )}
  multiSelect={false}
  checkboxes={false}
/>
```

### Keyboard Behavior (Tree)
```
Arrow Right:  Expand node OR move to first child
Arrow Left:   Collapse node OR move to parent
Arrow Up:     Move to previous visible node
Arrow Down:   Move to next visible node
Enter/Space:  Select focused node
Home:         Move to root
End:          Move to last visible node
*:            Expand all siblings
Type letter:  Jump to matching node
```

---

## Timeline

### Overview
Chronological display of events, activities, or history.

```tsx
import { Timeline } from '@nexus-ds/core';

<Timeline>
  <Timeline.Item
    timestamp="2024-01-10T14:30:00Z"
    icon={<CheckCircleIcon />}
    iconColor="success"
    title="Deployment complete"
    description="Version 2.4.0 successfully deployed to production"
    actor={{ name: 'Deploy Bot', avatar: '/bots/deploy.svg' }}
  />

  <Timeline.Item
    timestamp="2024-01-10T13:45:00Z"
    icon={<CodeIcon />}
    title="Pull request merged"
    description="PR #1234: Add dark mode support"
    actor={{ name: 'Jane Smith', avatar: '/users/jane.jpg' }}
    actions={
      <Link href="/pr/1234">View PR</Link>
    }
  />

  <Timeline.Item
    timestamp="2024-01-10T11:00:00Z"
    icon={<AlertTriangleIcon />}
    iconColor="warning"
    title="Test failure detected"
    description="3 tests failing in CI/CD pipeline"
  />
</Timeline>
```

---

## List

### Overview
Displays items in a vertical stack. Used for simple data display, navigation lists, and option menus.

```tsx
import { List } from '@nexus-ds/core';

// Basic list
<List>
  <List.Item
    leadingElement={<Avatar src={user.avatar} />}
    title="Jane Smith"
    description="Product Designer · San Francisco"
    trailingElement={
      <Button variant="tertiary" size="sm">Follow</Button>
    }
    onClick={() => navigate(`/users/${user.id}`)}
  />
  {/* More items */}
</List>

// Ordered list
<List ordered>
  <List.Item title="First item" />
  <List.Item title="Second item" />
  <List.Item title="Third item" />
</List>
```

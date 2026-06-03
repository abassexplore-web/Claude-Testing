# Enterprise Components — Nexus Design System

---

## KPI Card

### Overview
Displays a single key performance indicator with its value, trend, and context. The atomic unit of executive dashboards and analytics surfaces.

### Anatomy
```
┌─────────────────────────────────────────────────┐
│ [Icon]  Metric Label                  [⋯ More] │  ← Header
├─────────────────────────────────────────────────┤
│                                                 │
│  $2.4M                                          │  ← Primary Value
│  ↑ 12.4%  vs last month                        │  ← Trend + Comparison
│                                                 │
│  ████████████████░░░░  80%  of $3M target      │  ← Progress (optional)
│                                                 │
│  Updated 5 mins ago                            │  ← Freshness
└─────────────────────────────────────────────────┘
```

### Trend Indicators

| Trend | Icon | Color | Meaning |
|-------|------|-------|---------|
| `up-positive` | ↑ | Green | Value increased, that's good |
| `up-negative` | ↑ | Red | Value increased, that's bad (e.g., error rate) |
| `down-positive` | ↓ | Green | Value decreased, that's good (e.g., load time) |
| `down-negative` | ↓ | Red | Value decreased, that's bad |
| `neutral` | → | Neutral | No significant change |

```tsx
import { KPICard } from '@nexus-ds/core';

<KPICard
  icon={<RevenueIcon />}
  label="Monthly Revenue"
  value="$2.4M"
  rawValue={2400000}
  trend={{
    direction: 'up',
    sentiment: 'positive',
    value: '12.4%',
    comparison: 'vs last month',
  }}
  progress={{
    value: 80,
    target: 'of $3M target',
  }}
  updatedAt={new Date('2024-01-10T14:30:00Z')}
  onClick={() => navigate('/reports/revenue')}
  loading={isLoading}
/>
```

### KPI Card Grid

```tsx
<KPICard.Grid columns={{ sm: 2, lg: 4 }}>
  <KPICard label="Revenue" value="$2.4M" trend={{ direction: 'up', value: '12%', sentiment: 'positive' }} />
  <KPICard label="Active Users" value="24,891" trend={{ direction: 'up', value: '8%', sentiment: 'positive' }} />
  <KPICard label="Churn Rate" value="2.3%" trend={{ direction: 'down', value: '0.4%', sentiment: 'positive' }} />
  <KPICard label="Avg. Response" value="1.2s" trend={{ direction: 'up', value: '0.3s', sentiment: 'negative' }} />
</KPICard.Grid>
```

---

## Analytics Widget

### Overview
A chart-within-a-card component for embedding visualizations in dashboards. Handles loading, empty, and error states.

```tsx
import { AnalyticsWidget } from '@nexus-ds/core';

<AnalyticsWidget
  title="User Signups"
  subtitle="Last 30 days"
  value="4,832"
  trend={{ direction: 'up', value: '23%', sentiment: 'positive', comparison: 'vs prev 30d' }}
  actions={
    <>
      <IconButton icon={<FilterIcon />} tooltip="Filter" aria-label="Filter data" />
      <IconButton icon={<ExpandIcon />} tooltip="Expand" aria-label="Expand chart" />
    </>
  }
  loading={isLoading}
  error={error}
  onRetry={refetch}
>
  <LineChart
    data={signupData}
    height={200}
    minimal // Stripped-down chart style for widget context
  />
</AnalyticsWidget>
```

---

## Dashboard Widget

### Overview
A flexible container for any dashboard content. Handles drag-and-drop positioning, resize, loading, and empty states within a dashboard grid.

```tsx
import { DashboardWidget, DashboardGrid } from '@nexus-ds/core';

<DashboardGrid
  layout={layout}
  onLayoutChange={saveLayout}
  editable={isEditMode}
  cols={{ lg: 12, md: 8, sm: 4 }}
>
  <DashboardWidget
    id="revenue-chart"
    title="Revenue Over Time"
    defaultSize={{ w: 6, h: 4 }}
    minSize={{ w: 3, h: 3 }}
    removable
    onRemove={() => removeWidget('revenue-chart')}
  >
    <RevenueChart />
  </DashboardWidget>

  <DashboardWidget
    id="top-products"
    title="Top Products"
    defaultSize={{ w: 4, h: 4 }}
  >
    <TopProductsTable />
  </DashboardWidget>
</DashboardGrid>
```

---

## Monitoring Panel

### Overview
Real-time system health monitoring component. Displays service status, metrics, and alerts.

### Anatomy
```
┌─────────────────────────────────────────────────────────────────┐
│ System Health                      ● All systems operational    │
├──────────────────────────┬──────────────────────────────────────┤
│ API Gateway              │  ●  Operational     99.98% uptime    │
│ Database Cluster         │  ●  Operational     99.99% uptime    │
│ Authentication Service   │  ⚠  Degraded        Response ↑ 340ms │
│ File Storage             │  ●  Operational     99.95% uptime    │
│ Email Service            │  ✕  Outage          Investigating     │
├──────────────────────────┴──────────────────────────────────────┤
│ Recent Incidents                                                │
│ • Email service outage started 14 mins ago — team investigating │
│ • Auth service degradation started 2 hours ago — monitoring     │
└─────────────────────────────────────────────────────────────────┘
```

```tsx
import { MonitoringPanel } from '@nexus-ds/core';

<MonitoringPanel
  title="System Health"
  overallStatus="degraded"
  services={[
    { id: 'api', name: 'API Gateway', status: 'operational', uptime: 99.98 },
    { id: 'db', name: 'Database Cluster', status: 'operational', uptime: 99.99 },
    {
      id: 'auth',
      name: 'Authentication',
      status: 'degraded',
      uptime: 99.91,
      metric: { label: 'Response time', value: '340ms', trend: 'up-negative' }
    },
    { id: 'email', name: 'Email Service', status: 'outage', incident: 'Investigating' },
  ]}
  incidents={recentIncidents}
  autoRefresh={30000}
  statusPageUrl="https://status.company.com"
/>
```

### Status Types

| Status | Color | Icon | Meaning |
|--------|-------|------|---------|
| `operational` | Green | ● | All good |
| `degraded` | Amber | ⚠ | Reduced performance |
| `outage` | Red | ✕ | Service unavailable |
| `maintenance` | Blue | 🔧 | Planned downtime |
| `unknown` | Neutral | ? | Status cannot be determined |

---

## Status Indicator

### Overview
A small visual indicator of a status, state, or health value. Used inline with other components.

### Variants

| Variant | Color | Use |
|---------|-------|-----|
| `operational` / `success` | Green | Working, active, complete |
| `warning` / `degraded` | Amber | Caution, at-risk |
| `danger` / `outage` | Red | Error, failed, unavailable |
| `info` / `maintenance` | Blue | Informational, planned |
| `neutral` / `unknown` | Neutral | Unknown, loading |
| `inactive` / `disabled` | Light neutral | Inactive, paused |

### Sizes

```tsx
import { StatusIndicator } from '@nexus-ds/core';

// Dot only
<StatusIndicator status="operational" />

// With label
<StatusIndicator status="degraded" label="Degraded" />

// Animated (pulsing dot for live status)
<StatusIndicator status="operational" animated label="Live" />

// Inline with text
<span>
  <StatusIndicator status="success" size="sm" />
  All systems operational
</span>
```

---

## Audit Trail

### Overview
Immutable chronological log of user actions and system events. Critical for compliance, security, and debugging.

```tsx
import { AuditTrail } from '@nexus-ds/core';

<AuditTrail
  events={auditEvents}
  loading={isLoading}
  filters={{
    users: true,
    actions: true,
    dateRange: true,
    search: true,
  }}
  onFilterChange={handleFilterChange}
  totalEvents={totalCount}
  onLoadMore={loadMoreEvents}
  exportable
  onExport={handleExport}
/>
```

### Audit Event Schema

```typescript
interface AuditEvent {
  id: string;
  timestamp: string;         // ISO 8601
  actor: {
    id: string;
    name: string;
    avatar?: string;
    email: string;
    type: 'user' | 'system' | 'api' | 'integration';
  };
  action: {
    verb: string;            // 'created', 'updated', 'deleted', etc.
    resource: string;        // 'project', 'user', 'report', etc.
    resourceId: string;
    resourceName: string;
  };
  changes?: {
    field: string;
    oldValue: string;
    newValue: string;
  }[];
  metadata: {
    ipAddress: string;
    userAgent: string;
    location?: string;
    sessionId: string;
  };
  severity: 'low' | 'medium' | 'high' | 'critical';
}
```

---

## Activity Feed

### Overview
A real-time or paginated feed of activity across a project, team, or organization.

```tsx
import { ActivityFeed } from '@nexus-ds/core';

<ActivityFeed
  items={activities}
  loading={isLoading}
  filters={['All', 'Comments', 'Changes', 'System']}
  activeFilter={activeFilter}
  onFilterChange={setActiveFilter}
  onLoadMore={loadMore}
  realtime // WebSocket-powered real-time updates
  onNewActivity={(activity) => {
    playNotificationSound();
    addToFeed(activity);
  }}
/>
```

### Activity Item Types

| Type | Description |
|------|-------------|
| `comment` | User posted a comment |
| `create` | Resource created |
| `update` | Resource updated |
| `delete` | Resource deleted |
| `share` | Resource shared |
| `assignment` | Assigned to user |
| `status-change` | Status changed |
| `milestone` | Milestone reached |
| `system` | Automated system event |
| `integration` | Third-party integration event |

### Activity Feed Item Anatomy

```tsx
<ActivityFeed.Item
  type="comment"
  actor={{ name: 'Jane Smith', avatar: '/users/jane.jpg' }}
  timestamp={new Date()}
  content={
    <>
      commented on <Link href="/projects/alpha">Project Alpha</Link>
      <ActivityFeed.Preview>
        "The new dashboard looks great! Can we add a filter by..."
      </ActivityFeed.Preview>
    </>
  }
  actions={
    <>
      <Button variant="ghost" size="sm">Reply</Button>
      <Button variant="ghost" size="sm">Like</Button>
    </>
  }
/>
```

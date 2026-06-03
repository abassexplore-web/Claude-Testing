# Data Visualization System — Nexus Design System

---

## 1. Philosophy

Data visualization in Nexus follows one principle: **clarity of communication over visual complexity**. A chart's job is to make data easier to understand — not to impress with 3D effects or decorative gradients.

### Core Rules

1. **Choose the right chart type for the data** — not for aesthetics
2. **Label everything clearly** — no legend-only identification for critical data
3. **Show the zero baseline** — unless clearly justified
4. **Never use 3D charts** — they distort perception
5. **Test with CVD users** — use shape/pattern differentiation alongside color
6. **Always provide a data table alternative** — for accessibility and export
7. **Handle empty and loading states explicitly** — never show a broken chart

---

## 2. Color Usage in Charts

All data visualization uses the **Nexus Data Viz Palette** — a 12-color system optimized for colorblind accessibility.

```css
:root {
  --nx-chart-series-1:  #2563EB;  /* Blue */
  --nx-chart-series-2:  #0891B2;  /* Cyan */
  --nx-chart-series-3:  #16A34A;  /* Green */
  --nx-chart-series-4:  #B45309;  /* Amber (text-safe) */
  --nx-chart-series-5:  #DC2626;  /* Red */
  --nx-chart-series-6:  #9333EA;  /* Purple */
  --nx-chart-series-7:  #EA580C;  /* Orange */
  --nx-chart-series-8:  #0F766E;  /* Teal */
  --nx-chart-series-9:  #BE185D;  /* Pink */
  --nx-chart-series-10: #1E40AF;  /* Navy */
  --nx-chart-series-11: #4D7C0F;  /* Olive */
  --nx-chart-series-12: #6B21A8;  /* Violet */
}
```

### Sequential Scales (Single Series, Magnitude)

```css
/* Blue sequential (default for single-series) */
--nx-chart-sequential-1: #EFF6FF;
--nx-chart-sequential-2: #BFDBFE;
--nx-chart-sequential-3: #60A5FA;
--nx-chart-sequential-4: #2563EB;
--nx-chart-sequential-5: #1E3A8A;

/* Green sequential (positive values) */
--nx-chart-sequential-green-1: #F0FDF4;
--nx-chart-sequential-green-2: #86EFAC;
--nx-chart-sequential-green-3: #22C55E;
--nx-chart-sequential-green-4: #16A34A;
--nx-chart-sequential-green-5: #14532D;
```

### Diverging Scale (Negative to Positive)

```css
/* Red → Neutral → Green diverging */
--nx-chart-diverging-negative-2: #DC2626;
--nx-chart-diverging-negative-1: #FCA5A5;
--nx-chart-diverging-neutral:    #E2E8F0;
--nx-chart-diverging-positive-1: #86EFAC;
--nx-chart-diverging-positive-2: #16A34A;
```

---

## 3. Chart Type Reference

### When to Use Which Chart

| Data Relationship | Chart Type |
|------------------|-----------|
| Change over time (1–2 series) | Line Chart |
| Change over time (areas, composition) | Area Chart |
| Comparison (categorical) | Bar / Column Chart |
| Part-to-whole (≤ 5 parts) | Pie / Donut Chart |
| Distribution, correlation | Scatter Plot |
| Concentration, correlation (grid data) | Heatmap |
| Flow between nodes | Sankey Diagram |
| Network relationships | Network Graph |
| Geographic distribution | Map / Choropleth |
| Hierarchical proportion | Treemap |
| Progress to goal | Progress / Bullet Chart |
| Single KPI with trend | Spark Line |

---

## 4. Line Chart

### Purpose
Displays continuous data over time or ordered categories. Best for showing trends.

### When to Use
- Time series data (1–5 series)
- Continuous trends
- Comparing multiple measures over time

### Specification

```tsx
import { LineChart } from '@nexus-ds/charts';

<LineChart
  data={[
    {
      id: 'revenue',
      name: 'Revenue',
      data: [
        { x: '2024-01', y: 125000 },
        { x: '2024-02', y: 138000 },
        // ...
      ],
    },
    {
      id: 'forecast',
      name: 'Forecast',
      data: [...],
      style: 'dashed',
    }
  ]}
  xAxis={{
    type: 'time',
    format: 'MMM YYYY',
    label: 'Month',
  }}
  yAxis={{
    type: 'number',
    format: '$,0',
    label: 'Revenue (USD)',
  }}
  height={300}
  interactive
  tooltip={{
    format: (value) => `$${value.toLocaleString()}`,
    shared: true,  // Show all series in one tooltip
  }}
  legend="bottom"
  annotations={[
    { x: '2024-06', label: 'Product launch', style: 'event' }
  ]}
  accessible={{
    description: 'Monthly revenue trend from January to December 2024',
    dataTable: true,  // Renders accessible table below chart
  }}
/>
```

### Accessibility
- Chart has `role="img"` with descriptive `aria-label`
- Interactive points have focus support and keyboard navigation
- Data table toggle available (WCAG 1.1.1)
- Legend items act as toggles with keyboard support

---

## 5. Area Chart

### Purpose
Filled line chart showing volume over time. Stacked variant shows composition.

### Variants
- `area` — Single series area
- `stacked-area` — Multiple series stacked (composition over time)
- `normalized-area` — 100% stacked (proportional composition)

```tsx
<AreaChart
  data={seriesData}
  variant="stacked-area"
  opacity={0.7}
  xAxis={{ type: 'time' }}
  yAxis={{ type: 'number', format: '0,0' }}
  interactive
  legend="right"
/>
```

---

## 6. Bar / Column Chart

### Purpose
Compares values across discrete categories. Bar (horizontal) is better for long category names. Column (vertical) is better for time-ordered data.

### Variants
- `column` — Vertical bars (default for time series categories)
- `bar` — Horizontal bars (better for labeled comparisons)
- `grouped-column` — Multiple series side-by-side
- `stacked-column` — Composition within categories
- `normalized-column` — 100% stacked (proportional)

```tsx
<BarChart
  data={[
    { category: 'North America', revenue: 1200000, users: 24000 },
    { category: 'Europe', revenue: 980000, users: 19500 },
    { category: 'Asia Pacific', revenue: 760000, users: 31000 },
    { category: 'Latin America', revenue: 240000, users: 8200 },
  ]}
  orientation="horizontal"
  series={[
    { key: 'revenue', name: 'Revenue', format: '$,0' },
  ]}
  yAxis={{ type: 'category' }}
  xAxis={{ type: 'number', format: '$,0a' }}
  sorted="desc"
  interactive
  valueLabels
/>
```

---

## 7. Pie / Donut Chart

### Purpose
Shows part-to-whole relationships. **Use sparingly** — bar charts are usually better for comparison.

### Rules
- **Maximum 6 segments** — more becomes unreadable
- Always pair with labels/percentages — never legend-only
- Use Donut over Pie when center space can show a summary metric
- Never use 3D or exploded styles

```tsx
<PieChart
  variant="donut"
  data={[
    { id: 'enterprise', name: 'Enterprise', value: 45, color: 'series-1' },
    { id: 'professional', name: 'Professional', value: 32, color: 'series-2' },
    { id: 'starter', name: 'Starter', value: 23, color: 'series-3' },
  ]}
  centerLabel={{
    title: '100%',
    subtitle: 'of plans',
  }}
  labelFormat="percentage"
  interactive
  legend="right"
/>
```

---

## 8. Scatter Plot

### Purpose
Explores correlation between two continuous variables. Optionally encode a third variable with bubble size.

```tsx
<ScatterPlot
  data={performanceData}
  xAxis={{
    key: 'responseTime',
    label: 'Response Time (ms)',
    format: '0,0ms',
  }}
  yAxis={{
    key: 'errorRate',
    label: 'Error Rate (%)',
    format: '0.0%',
  }}
  sizeKey="requestVolume"      // Bubble chart
  colorKey="region"            // Color encode by category
  interactive
  tooltip={{
    keys: ['service', 'responseTime', 'errorRate', 'requestVolume']
  }}
  quadrants={{                 // Reference lines for quadrant analysis
    x: 200,
    y: 1,
    labels: {
      topRight: 'High risk',
      topLeft: 'Slow but stable',
      bottomRight: 'Fast but fragile',
      bottomLeft: 'Healthy',
    }
  }}
/>
```

---

## 9. Heatmap

### Purpose
Visualizes concentration, density, or correlation across a grid of two categorical dimensions.

```tsx
<Heatmap
  data={hourlyActivityData}
  xAxis={{ key: 'hour', label: 'Hour of Day', format: 'Ha' }}
  yAxis={{ key: 'day', label: 'Day of Week' }}
  valueKey="activity"
  colorScale="sequential-blue"
  interactive
  tooltip={{ format: (v) => `${v} events` }}
  legend={{ position: 'right', format: '0,0' }}
/>
```

---

## 10. Sankey Diagram

### Purpose
Visualizes flows, transfers, and proportional relationships between nodes in a system.

```tsx
<SankeyDiagram
  nodes={[
    { id: 'homepage', name: 'Homepage', layer: 0 },
    { id: 'pricing', name: 'Pricing', layer: 1 },
    { id: 'signup', name: 'Sign Up', layer: 2 },
    { id: 'trial', name: 'Free Trial', layer: 3 },
    { id: 'paid', name: 'Paid', layer: 4 },
    { id: 'churned', name: 'Churned', layer: 4 },
  ]}
  links={[
    { source: 'homepage', target: 'pricing', value: 8400 },
    { source: 'pricing', target: 'signup', value: 3200 },
    { source: 'signup', target: 'trial', value: 2800 },
    { source: 'trial', target: 'paid', value: 1200 },
    { source: 'trial', target: 'churned', value: 1600 },
  ]}
  height={400}
  interactive
  tooltip
/>
```

---

## 11. Network Graph

### Purpose
Visualizes relationships and connections between entities.

```tsx
<NetworkGraph
  nodes={[
    { id: '1', label: 'Service A', group: 'frontend', size: 30 },
    { id: '2', label: 'Service B', group: 'backend', size: 20 },
    { id: '3', label: 'Database', group: 'data', size: 25 },
  ]}
  edges={[
    { source: '1', target: '2', label: '1.2k req/s', weight: 3 },
    { source: '2', target: '3', label: '800 queries/s', weight: 2 },
  ]}
  layout="force"  // 'force' | 'hierarchical' | 'circular' | 'grid'
  interactive
  zoomable
  pannable
  clustering={false}
/>
```

---

## 12. Maps

### Purpose
Geographic distribution of data across regions, countries, or custom boundaries.

```tsx
<ChoroplethMap
  data={regionData}
  geography="world-countries"  // 'world-countries' | 'us-states' | 'custom'
  valueKey="revenue"
  colorScale="sequential-blue"
  projectionType="mercator"
  interactive
  tooltip={{ keys: ['name', 'revenue', 'users'] }}
  legend={{ position: 'bottom-left' }}
/>
```

---

## 13. Chart Interaction Patterns

### Tooltip Standard

```tsx
// Standard tooltip configuration
const tooltipConfig = {
  trigger: 'hover',           // 'hover' | 'click' | 'hover-snap'
  shared: true,               // Show all series values
  format: {
    title: (x) => formatDate(x),
    value: (v, series) => `${series.format(v)}`,
  },
  anchor: 'mouse',            // 'mouse' | 'top' | 'bottom'
  offset: [0, 16],
};
```

### Zoom and Pan

```tsx
<LineChart
  zoom={{
    enabled: true,
    type: 'x',     // 'x' | 'y' | 'xy'
    resetButton: true,
  }}
  pan={{
    enabled: true,
    type: 'x',
  }}
/>
```

---

## 14. Empty States

Every chart must handle empty data gracefully:

```tsx
<LineChart
  data={data}
  emptyState={
    <Chart.Empty
      title="No data for this period"
      description="Try adjusting your date range or filters"
      action={<Button onClick={clearFilters}>Clear filters</Button>}
    />
  }
  errorState={
    <Chart.Error
      title="Failed to load chart data"
      description="An error occurred while fetching data"
      action={<Button onClick={retry}>Retry</Button>}
    />
  }
  loadingState={<Chart.Loading height={300} />}
/>
```

---

## 15. Accessibility Implementation

```html
<!-- Chart wrapper -->
<figure class="nx-chart-figure">
  <!-- The chart -->
  <div
    class="nx-chart"
    role="img"
    aria-label="Monthly revenue trend: Revenue grew from $125K in January to $284K in December 2024, with a notable acceleration in Q3."
  >
    <!-- SVG/Canvas chart -->
  </div>

  <!-- Accessible data table (toggle) -->
  <details class="nx-chart-data-table">
    <summary>View data as table</summary>
    <table>
      <caption>Monthly revenue data, Jan–Dec 2024</caption>
      <thead>
        <tr><th>Month</th><th>Revenue</th><th>Change</th></tr>
      </thead>
      <tbody>
        <tr><td>January</td><td>$125,000</td><td>—</td></tr>
        <!-- ... -->
      </tbody>
    </table>
  </details>

  <!-- Optional caption -->
  <figcaption class="nx-chart-caption">
    Monthly revenue, January–December 2024. Source: Finance dashboard.
  </figcaption>
</figure>
```

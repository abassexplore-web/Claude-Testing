# Iconography System — Nexus Design System

---

## 1. Icon Principles

### Clarity First
Icons must communicate at a glance. If an icon requires a label to be understood, the label is not optional.

### Optical Consistency
All icons share the same visual weight, grid, corner radius, and stroke width. They feel like they belong to the same family.

### Semantic Meaning
Icons carry consistent meaning across the entire system. A trash icon always means delete. A lock icon always means security. Never repurpose an icon for an unrelated meaning.

### Accessible by Design
Icons are never the sole means of communication. Always pair with text labels, tooltips, or ARIA attributes.

---

## 2. Icon Grid & Construction

### Construction Grid

```
┌───────────────────────────────┐
│  2px   safe zone              │
│  ┌─────────────────────────┐  │
│  │  2px  padding           │  │
│  │  ┌───────────────────┐  │  │
│  │  │                   │  │  │
│  │  │   LIVE AREA       │  │  │
│  │  │   (20px × 20px)   │  │  │
│  │  │                   │  │  │
│  │  └───────────────────┘  │  │
│  │                         │  │
│  └─────────────────────────┘  │
│                               │
└───────────────────────────────┘
  24px × 24px total canvas
```

- **Canvas:** 24×24px (default)
- **Live area:** 20×20px
- **Padding:** 2px each side
- **Stroke width:** 1.5px (default), 2px (bold)
- **Corner radius:** 2px (rounded corners)
- **Line caps:** Round
- **Line joins:** Round

### Size Variants

| Size | Canvas | Use Case |
|------|--------|----------|
| `xs` (12px) | 12×12px | Inline text decorations, badges |
| `sm` (16px) | 16×16px | Compact UI, dense tables |
| `md` (20px) | 20×20px | Default — buttons, inputs, navigation |
| `lg` (24px) | 24×24px | Navigation items, feature icons |
| `xl` (32px) | 32×32px | Section headings, empty states |
| `2xl` (40px) | 40×40px | Feature illustrations, hero icons |
| `3xl` (48px) | 48×48px | Large empty states, onboarding |
| `4xl` (64px) | 64×64px | Spot illustrations |

---

## 3. Icon Library Categories (1,200+ Icons)

### Navigation (80 icons)

| Icon | Name | Description |
|------|------|-------------|
| → | `arrow-right` | Navigate forward |
| ← | `arrow-left` | Navigate back |
| ↑ | `arrow-up` | Navigate up |
| ↓ | `arrow-down` | Navigate down |
| ⌂ | `home` | Home / Dashboard |
| ☰ | `menu` | Hamburger menu |
| ✕ | `close` | Close / Dismiss |
| ⊞ | `grid` | Grid view |
| ≡ | `list` | List view |
| ⊕ | `expand` | Expand / Show more |
| ⊖ | `collapse` | Collapse / Show less |
| ‹ | `chevron-left` | Previous |
| › | `chevron-right` | Next |
| ∨ | `chevron-down` | Dropdown indicator |
| ∧ | `chevron-up` | Collapse indicator |
| ⊳ | `sidebar-open` | Open sidebar |
| ⊲ | `sidebar-close` | Close sidebar |
| ↰ | `breadcrumb-separator` | Path separator |

### Actions (120 icons)

| Name | Description |
|------|-------------|
| `plus` / `add` | Add item |
| `minus` / `remove` | Remove item |
| `edit` / `pencil` | Edit / Modify |
| `delete` / `trash` | Delete / Remove |
| `copy` | Copy to clipboard |
| `paste` | Paste from clipboard |
| `cut` | Cut |
| `save` | Save |
| `download` | Download file |
| `upload` | Upload file |
| `share` | Share |
| `print` | Print |
| `search` | Search |
| `filter` | Filter |
| `sort-asc` | Sort ascending |
| `sort-desc` | Sort descending |
| `refresh` | Refresh / Reload |
| `sync` | Synchronize |
| `undo` | Undo |
| `redo` | Redo |
| `zoom-in` | Zoom in |
| `zoom-out` | Zoom out |
| `fullscreen` | Enter fullscreen |
| `fullscreen-exit` | Exit fullscreen |
| `link` | External link |
| `unlink` | Remove link |
| `drag` | Drag handle |
| `move` | Move item |
| `resize` | Resize handle |
| `pin` | Pin item |
| `bookmark` | Bookmark |
| `star` | Favorite |
| `tag` | Tag / Label |
| `archive` | Archive |
| `restore` | Restore from archive |
| `export` | Export data |
| `import` | Import data |
| `merge` | Merge items |
| `split` | Split item |
| `duplicate` | Duplicate |

### Status & Feedback (60 icons)

| Name | Description | Color |
|------|-------------|-------|
| `check-circle` | Success / Complete | Green |
| `check` | Checkmark | Green |
| `x-circle` | Error / Failed | Red |
| `alert-triangle` | Warning | Amber |
| `info-circle` | Information | Blue |
| `help-circle` | Help / Question | Neutral |
| `clock` | Pending / Time | Neutral |
| `loader` | Loading | Blue |
| `pause-circle` | Paused | Amber |
| `ban` | Blocked / Forbidden | Red |
| `eye` | Visible / Active | Neutral |
| `eye-off` | Hidden / Inactive | Neutral |
| `lock` | Locked / Secure | Neutral |
| `unlock` | Unlocked | Neutral |
| `shield` | Protected | Green |
| `shield-alert` | Security Warning | Red |
| `wifi` | Connected | Green |
| `wifi-off` | Disconnected | Red |
| `battery-full` | Full | Green |
| `battery-low` | Low | Red |

### Data & Files (80 icons)

| Name | Description |
|------|-------------|
| `file` | Generic file |
| `file-text` | Text document |
| `file-code` | Code file |
| `file-image` | Image file |
| `file-video` | Video file |
| `file-audio` | Audio file |
| `file-pdf` | PDF document |
| `file-excel` | Spreadsheet |
| `file-archive` | Archive/ZIP |
| `folder` | Folder |
| `folder-open` | Open folder |
| `folder-plus` | New folder |
| `database` | Database |
| `table` | Data table |
| `chart-bar` | Bar chart |
| `chart-line` | Line chart |
| `chart-pie` | Pie chart |
| `chart-area` | Area chart |
| `chart-scatter` | Scatter plot |
| `trending-up` | Upward trend |
| `trending-down` | Downward trend |

### Users & Identity (50 icons)

| Name | Description |
|------|-------------|
| `user` | Single user |
| `users` | Multiple users |
| `user-plus` | Add user |
| `user-minus` | Remove user |
| `user-check` | Verified user |
| `user-x` | Blocked user |
| `user-circle` | User avatar |
| `team` | Team/Group |
| `org` | Organization |
| `role` | Role/Permission |
| `badge` | User badge |
| `id-card` | Identity card |
| `key` | API key / Password |
| `fingerprint` | Biometric |
| `face-id` | Face recognition |

### Communication (60 icons)

| Name | Description |
|------|-------------|
| `mail` | Email |
| `mail-open` | Read email |
| `send` | Send message |
| `inbox` | Inbox |
| `bell` | Notifications |
| `bell-off` | Mute notifications |
| `bell-ring` | Active notification |
| `chat` | Chat / Message |
| `chat-bubble` | Comment |
| `phone` | Phone call |
| `video` | Video call |
| `announcement` | Announcement |
| `megaphone` | Broadcast |
| `rss` | RSS feed |
| `at-sign` | Mention |

### Enterprise (80 icons)

| Name | Description |
|------|-------------|
| `building` | Company/Org |
| `briefcase` | Work/Business |
| `clipboard` | Report/Document |
| `clipboard-check` | Completed task |
| `calendar` | Calendar event |
| `clock-history` | Audit trail |
| `workflow` | Process flow |
| `approval` | Approval workflow |
| `compliance` | Compliance check |
| `audit` | Audit log |
| `contract` | Contract/Agreement |
| `invoice` | Invoice |
| `budget` | Budget |
| `revenue` | Revenue |
| `cost` | Cost |
| `profit` | Profit |
| `forecast` | Forecast |
| `target` | Business target |
| `milestone` | Project milestone |
| `roadmap` | Product roadmap |

### Security (50 icons)

| Name | Description |
|------|-------------|
| `shield` | Security |
| `shield-check` | Secure/Verified |
| `shield-alert` | Security warning |
| `lock` | Locked |
| `unlock` | Unlocked |
| `key` | Key/Credential |
| `password` | Password |
| `two-factor` | 2FA |
| `sso` | Single Sign-On |
| `vpn` | VPN |
| `firewall` | Firewall |
| `scan` | Security scan |
| `vulnerability` | Vulnerability |
| `patch` | Security patch |
| `compliance` | Security compliance |
| `gdpr` | Data privacy |
| `encryption` | Encrypted |
| `certificate` | SSL/Certificate |

### AI (40 icons)

| Name | Description |
|------|-------------|
| `ai-sparkle` | AI feature |
| `ai-generate` | AI generation |
| `ai-suggest` | AI suggestion |
| `ai-chat` | AI conversation |
| `ai-model` | AI model |
| `ai-brain` | Machine learning |
| `ai-pipeline` | AI pipeline |
| `ai-confidence` | Confidence score |
| `ai-review` | AI review |
| `ai-assist` | AI assistant |
| `magic-wand` | AI magic action |
| `neural-network` | Neural network |
| `prompt` | Prompt input |
| `token` | AI token |
| `context` | Context window |

---

## 4. Implementation Guidelines

### React Usage

```tsx
import { Icon } from '@nexus-ds/icons';

// Default size (md = 20px)
<Icon name="check-circle" />

// With size
<Icon name="check-circle" size="lg" />

// With color (uses semantic token)
<Icon name="check-circle" color="success" />

// With custom color
<Icon name="check-circle" style={{ color: 'var(--nexus-color-feedback-icon-success)' }} />

// With aria-label (when standalone)
<Icon name="delete" aria-label="Delete item" />

// Hidden from screen readers (when label is present)
<button>
  <Icon name="delete" aria-hidden="true" />
  Delete
</button>
```

### SVG Sprite Usage

```html
<!-- Include sprite once in the document -->
<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
  <symbol id="nx-icon-check-circle" viewBox="0 0 24 24">
    <!-- SVG path data -->
  </symbol>
</svg>

<!-- Use anywhere -->
<svg class="nx-icon nx-icon-md" aria-hidden="true">
  <use href="#nx-icon-check-circle" />
</svg>
```

### CSS Classes

```css
.nx-icon {
  display: inline-block;
  flex-shrink: 0;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.nx-icon-xs  { width: 12px; height: 12px; }
.nx-icon-sm  { width: 16px; height: 16px; }
.nx-icon-md  { width: 20px; height: 20px; }
.nx-icon-lg  { width: 24px; height: 24px; }
.nx-icon-xl  { width: 32px; height: 32px; }
.nx-icon-2xl { width: 40px; height: 40px; }
.nx-icon-3xl { width: 48px; height: 48px; }
.nx-icon-4xl { width: 64px; height: 64px; }
```

---

## 5. Accessibility Requirements

1. **Never use icons alone for critical actions** — always pair with visible text or tooltip
2. **Decorative icons must have `aria-hidden="true"`**
3. **Standalone icons (no label) must have `aria-label`**
4. **Icon buttons must have `aria-label` on the button element**
5. **Status icons must not rely on color alone** — pair with text
6. **Icon size minimum in interactive elements:** 20px (md) for all targets
7. **Touch target minimum:** 44×44px (WCAG 2.5.5) even if icon is smaller — add padding

---

## 6. Custom Icon Guidelines

When creating custom icons not in the standard library:

1. Use the 24×24 construction grid
2. Maintain 1.5px stroke width (match system weight)
3. Use round caps and joins
4. Avoid fills — use strokes exclusively
5. Submit to the design system team for review before use in production
6. Custom icons may be accepted into the standard library after review
7. Never modify an existing icon — create a new named variant instead

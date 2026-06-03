# Motion System — Nexus Design System

---

## 1. Motion Philosophy

Motion in Nexus is a **communication tool**, not decoration. Every animation answers a question:
- *What just happened?* (feedback)
- *Where did that element go?* (spatial orientation)
- *What will happen next?* (affordance)
- *How long will this take?* (loading state)

### Three Laws of Nexus Motion

1. **Purposeful:** Motion must have a clear communicative reason. If you can remove an animation without losing information or context, remove it.
2. **Natural:** Motion should feel physical — responsive to gravity, momentum, and friction.
3. **Respectful:** All motion must have a `prefers-reduced-motion` alternative. For users with vestibular disorders, excessive motion is a health risk.

---

## 2. Motion Principles

### Principle 1: Responsive
Motion should feel instantaneous to user input. Input feedback (button press, hover) happens in < 150ms. The interface responds before it processes.

### Principle 2: Connected
Shared element transitions show the relationship between states. An element that expands into a modal communicates its origin. A drawer slides in from the side it will return to.

### Principle 3: Grounded
Motion respects physics. Elements don't teleport — they travel. Acceleration and deceleration curves match physical objects. Nothing moves at constant velocity.

### Principle 4: Subtle
Less is more. The best animation is one the user doesn't consciously notice — they simply feel that the interface is smooth and responsive. Reserve emphasis animations for truly important moments.

### Principle 5: Informative
Loading states, progress, and AI generation use motion to communicate system status. Users should always know if the system is working, waiting, or complete.

---

## 3. Duration Scale

| Token | Duration | Use Case |
|-------|----------|----------|
| `motion-duration-instant` | 0ms | When no animation is preferred (`prefers-reduced-motion`) |
| `motion-duration-fast` | 100ms | Hover states, micro-feedback, focus rings |
| `motion-duration-normal` | 200ms | Standard transitions, toggles, checkboxes |
| `motion-duration-moderate` | 300ms | Dropdowns, tooltips, accordions |
| `motion-duration-slow` | 400ms | Modals, sidebars, page-level transitions |
| `motion-duration-slower` | 500ms | Complex layout transitions |
| `motion-duration-slowest` | 700ms | Onboarding animations, celebration moments |

### Duration Rules

- **< 100ms:** Imperceptible — only use for color/opacity micro-transitions
- **100–300ms:** Sweet spot for UI interactions
- **300–500ms:** Suitable for complex element transitions
- **> 500ms:** Use sparingly; only for high-emphasis moments (onboarding, celebration)
- **> 1000ms:** Never in standard UI; only in explicit animated sequences

---

## 4. Easing Functions

```css
:root {
  /* Standard ease — most UI transitions */
  --nx-ease-standard:    cubic-bezier(0.4, 0, 0.2, 1);

  /* Decelerate — elements entering the screen */
  --nx-ease-decelerate:  cubic-bezier(0, 0, 0.2, 1);

  /* Accelerate — elements leaving the screen */
  --nx-ease-accelerate:  cubic-bezier(0.4, 0, 1, 1);

  /* Sharp — utility drawers, quick snaps */
  --nx-ease-sharp:       cubic-bezier(0.4, 0, 0.6, 1);

  /* Spring — playful, bouncy interactions */
  --nx-ease-spring:      cubic-bezier(0.34, 1.56, 0.64, 1);

  /* Linear — progress bars, loading spinners */
  --nx-ease-linear:      cubic-bezier(0, 0, 1, 1);
}
```

### When to Use Each Easing

| Easing | Scenario |
|--------|----------|
| `standard` | Most UI interactions — dropdowns, modals, toggles |
| `decelerate` | Elements entering viewport (slide in, fade in) |
| `accelerate` | Elements exiting viewport (slide out, fade out) |
| `sharp` | Quick utility panels, snapping interactions |
| `spring` | Celebratory moments, gamification, delight interactions |
| `linear` | Progress bars, loading bars, continuous animations |

---

## 5. Loading States

### Skeleton Loading

Used when content shape is known before data loads.

```css
@keyframes nx-skeleton-pulse {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.4; }
}

@keyframes nx-skeleton-shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.nx-skeleton {
  background: linear-gradient(
    90deg,
    var(--nexus-neutral-200) 25%,
    var(--nexus-neutral-100) 50%,
    var(--nexus-neutral-200) 75%
  );
  background-size: 200% 100%;
  animation: nx-skeleton-shimmer 1.5s ease-in-out infinite;
  border-radius: var(--nexus-radius-sm);
}

[data-theme="dark"] .nx-skeleton {
  background: linear-gradient(
    90deg,
    var(--nexus-neutral-800) 25%,
    var(--nexus-neutral-700) 50%,
    var(--nexus-neutral-800) 75%
  );
}
```

### Spinner

Used for indeterminate loading of unknown duration.

```css
@keyframes nx-spin {
  to { transform: rotate(360deg); }
}

.nx-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid var(--nexus-color-border-default);
  border-top-color: var(--nexus-color-action-background-primary);
  border-radius: 50%;
  animation: nx-spin 600ms linear infinite;
}
```

### Progress Bar

Used for determinate loading with known completion percentage.

```css
@keyframes nx-progress-indeterminate {
  0%   { transform: translateX(-100%); }
  100% { transform: translateX(400%); }
}

.nx-progress-bar {
  height: 4px;
  background: var(--nexus-color-border-default);
  border-radius: var(--nexus-radius-full);
  overflow: hidden;
}

.nx-progress-fill {
  height: 100%;
  background: var(--nexus-color-action-background-primary);
  border-radius: var(--nexus-radius-full);
  transition: width 300ms var(--nx-ease-standard);
}

.nx-progress-fill--indeterminate {
  width: 40%;
  animation: nx-progress-indeterminate 1.5s var(--nx-ease-standard) infinite;
}
```

### AI Thinking Animation

A distinctive animation for AI processing states — communicates "thinking" without implying specific duration.

```css
@keyframes nx-ai-pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 0.7;
  }
  50% {
    transform: scale(1.15);
    opacity: 1;
  }
}

@keyframes nx-ai-wave {
  0%, 60%, 100% { transform: translateY(0); }
  30%            { transform: translateY(-6px); }
}

.nx-ai-thinking {
  display: flex;
  gap: 4px;
  align-items: center;
}

.nx-ai-thinking__dot {
  width: 6px;
  height: 6px;
  background: var(--nexus-color-action-background-primary);
  border-radius: 50%;
  animation: nx-ai-wave 1.2s ease-in-out infinite;
}

.nx-ai-thinking__dot:nth-child(2) { animation-delay: 0.15s; }
.nx-ai-thinking__dot:nth-child(3) { animation-delay: 0.3s; }
```

---

## 6. Page Transitions

### Fade Transition (Default)

```css
.nx-page-enter {
  opacity: 0;
}
.nx-page-enter-active {
  opacity: 1;
  transition: opacity 200ms var(--nx-ease-decelerate);
}
.nx-page-exit {
  opacity: 1;
}
.nx-page-exit-active {
  opacity: 0;
  transition: opacity 150ms var(--nx-ease-accelerate);
}
```

### Slide Transition (Hierarchical Navigation)

```css
/* Forward navigation — new page slides in from right */
.nx-page-slide-forward-enter {
  transform: translateX(24px);
  opacity: 0;
}
.nx-page-slide-forward-enter-active {
  transform: translateX(0);
  opacity: 1;
  transition:
    transform 300ms var(--nx-ease-decelerate),
    opacity 300ms var(--nx-ease-decelerate);
}

/* Back navigation — new page slides in from left */
.nx-page-slide-back-enter {
  transform: translateX(-24px);
  opacity: 0;
}
```

---

## 7. Component Animations

### Modal

```css
.nx-modal-overlay {
  transition: opacity 200ms var(--nx-ease-standard);
}

.nx-modal-content {
  transform-origin: center;
  transition:
    transform 250ms var(--nx-ease-decelerate),
    opacity 250ms var(--nx-ease-decelerate);
}

/* Entering */
.nx-modal-overlay--enter { opacity: 0; }
.nx-modal-content--enter {
  transform: scale(0.95) translateY(-8px);
  opacity: 0;
}

/* Active */
.nx-modal-overlay--active { opacity: 1; }
.nx-modal-content--active {
  transform: scale(1) translateY(0);
  opacity: 1;
}
```

### Drawer

```css
.nx-drawer--right {
  transform: translateX(100%);
  transition: transform 300ms var(--nx-ease-decelerate);
}

.nx-drawer--right.nx-drawer--open {
  transform: translateX(0);
}

.nx-drawer--left {
  transform: translateX(-100%);
  transition: transform 300ms var(--nx-ease-decelerate);
}

.nx-drawer--bottom {
  transform: translateY(100%);
  transition: transform 300ms var(--nx-ease-decelerate);
}
```

### Dropdown / Select

```css
.nx-dropdown-panel {
  transform-origin: top center;
  transition:
    transform 200ms var(--nx-ease-decelerate),
    opacity 200ms var(--nx-ease-decelerate);
}

.nx-dropdown-panel--enter {
  transform: scaleY(0.9) translateY(-4px);
  opacity: 0;
}

.nx-dropdown-panel--open {
  transform: scaleY(1) translateY(0);
  opacity: 1;
}
```

### Toast / Notification

```css
.nx-toast {
  transition:
    transform 300ms var(--nx-ease-spring),
    opacity 300ms var(--nx-ease-decelerate);
}

.nx-toast--enter {
  transform: translateX(110%);
  opacity: 0;
}

.nx-toast--visible {
  transform: translateX(0);
  opacity: 1;
}

.nx-toast--exit {
  transform: translateX(110%);
  opacity: 0;
  transition:
    transform 200ms var(--nx-ease-accelerate),
    opacity 200ms var(--nx-ease-accelerate);
}
```

### Accordion

```css
.nx-accordion-body {
  overflow: hidden;
  transition: height 250ms var(--nx-ease-standard);
}
```

### Tooltip

```css
.nx-tooltip {
  transition:
    opacity 150ms var(--nx-ease-standard),
    transform 150ms var(--nx-ease-standard);
}

.nx-tooltip--enter {
  opacity: 0;
  transform: scale(0.9);
}

.nx-tooltip--visible {
  opacity: 1;
  transform: scale(1);
}
```

---

## 8. Micro-Interactions

### Button Press Feedback

```css
.nx-button:active {
  transform: scale(0.97);
  transition: transform 100ms var(--nx-ease-standard);
}
```

### Toggle Switch

```css
.nx-toggle__thumb {
  transition:
    transform 250ms var(--nx-ease-spring),
    background-color 200ms var(--nx-ease-standard);
}

.nx-toggle--checked .nx-toggle__thumb {
  transform: translateX(20px);
}
```

### Checkbox Check Animation

```css
@keyframes nx-checkbox-check {
  0%   { stroke-dashoffset: 20; }
  100% { stroke-dashoffset: 0; }
}

.nx-checkbox__check {
  stroke-dasharray: 20;
  stroke-dashoffset: 20;
}

.nx-checkbox--checked .nx-checkbox__check {
  animation: nx-checkbox-check 200ms var(--nx-ease-decelerate) forwards;
}
```

### Focus Ring

```css
.nx-focusable:focus-visible {
  outline: 2px solid var(--nexus-color-action-border-focus);
  outline-offset: 2px;
  transition: outline-offset 100ms var(--nx-ease-standard);
}
```

---

## 9. AI Interaction Animations

### AI Generation / Streaming Text

```css
@keyframes nx-cursor-blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
}

.nx-ai-cursor {
  display: inline-block;
  width: 2px;
  height: 1.1em;
  background: var(--nexus-color-action-background-primary);
  margin-left: 2px;
  animation: nx-cursor-blink 800ms ease-in-out infinite;
}
```

### AI Sparkle Animation

```css
@keyframes nx-sparkle {
  0%, 100% { transform: scale(1) rotate(0deg); opacity: 1; }
  25%       { transform: scale(1.2) rotate(15deg); opacity: 0.8; }
  75%       { transform: scale(0.9) rotate(-10deg); opacity: 0.9; }
}

.nx-ai-icon--active {
  animation: nx-sparkle 2s ease-in-out infinite;
}
```

### AI Recommendation Reveal

```css
.nx-ai-recommendation {
  transition:
    opacity 400ms var(--nx-ease-decelerate),
    transform 400ms var(--nx-ease-decelerate);
}

.nx-ai-recommendation--enter {
  opacity: 0;
  transform: translateY(8px);
}

.nx-ai-recommendation--visible {
  opacity: 1;
  transform: translateY(0);
}
```

---

## 10. Reduced Motion

All animations must degrade gracefully when `prefers-reduced-motion: reduce` is set.

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  /* Keep opacity transitions — these are safe */
  .nx-modal-content,
  .nx-toast,
  .nx-tooltip {
    transition: opacity 150ms var(--nx-ease-standard) !important;
    transform: none !important;
  }

  /* Stop infinite animations entirely */
  .nx-spinner,
  .nx-skeleton,
  .nx-ai-thinking__dot,
  .nx-ai-cursor {
    animation: none !important;
  }

  /* Replace with static indicator */
  .nx-spinner::after {
    content: '...';
    display: block;
  }
}
```

### React Implementation

```tsx
import { useReducedMotion } from '@nexus-ds/core/hooks';

function AnimatedComponent() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.3,
        ease: [0, 0, 0.2, 1]
      }}
    />
  );
}
```

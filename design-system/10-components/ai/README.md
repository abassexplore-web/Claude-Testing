# AI Components — Nexus Design System

---

## Overview

Nexus AI components are purpose-built for the AI-augmented enterprise. They handle the unique interaction patterns, trust signals, and uncertainty communication required when humans work alongside AI systems.

### AI Design Principles

1. **Transparent:** Always show that AI is involved. Never pass off AI output as human-authored without disclosure.
2. **Controllable:** Users can always edit, reject, or override AI suggestions.
3. **Explainable:** Show why the AI made a suggestion when possible.
4. **Humble:** Communicate confidence levels honestly. AI can be wrong.
5. **Efficient:** AI components reduce work, not add complexity.

---

## AI Chat

### Overview
A full conversational chat interface between users and an AI assistant. Supports streaming responses, file attachments, code rendering, and multi-turn conversations.

### Anatomy
```
┌─────────────────────────────────────────────────────────────────┐
│  ✦ Nexus AI Assistant              [Clear conversation] [⚙️]   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ╭─────────────────────────────────────────────────────────╮   │
│  │  Hello! How can I help you today?                       │   │  ← AI message
│  ╰─────────────────────────────────────────────────────────╯   │
│                                                                 │
│                    ╭──────────────────────────────────────╮    │
│                    │ How do I create a new project?       │    │  ← User message
│                    ╰──────────────────────────────────────╯    │
│                                                                 │
│  ╭─────────────────────────────────────────────────────────╮   │
│  │  ✦  To create a new project:                           │   │  ← Streaming AI
│  │                                                        │   │
│  │  1. Navigate to the Dashboard                          │   │
│  │  2. Click **Create project** in the top-right         │   │
│  │  3. Fill in the project details...   ▋                │   │
│  ╰─────────────────────────────────────────────────────────╯   │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│ 📎  │  Ask anything...                      [↑ Send]  [⏹ Stop] │
└─────────────────────────────────────────────────────────────────┘
```

```tsx
import { AIChat } from '@nexus-ds/core/ai';

<AIChat
  messages={messages}
  onSendMessage={handleSend}
  onStopGeneration={handleStop}
  isGenerating={isStreaming}
  placeholder="Ask Nexus AI anything..."
  systemContext="You are a helpful assistant for the Nexus platform."
  welcomeMessage="Hello! I'm your Nexus AI assistant. I can help with project management, reporting, and more."
  suggestedPrompts={[
    'Show me projects overdue this week',
    'Generate a status report for Q4',
    'Who has the most open assignments?',
  ]}
  attachments
  maxAttachmentSize={10 * 1024 * 1024}
  allowedAttachmentTypes={['image/*', 'application/pdf', '.csv', '.xlsx']}
  messageActions={['copy', 'thumbs-up', 'thumbs-down', 'regenerate']}
  onFeedback={handleMessageFeedback}
/>
```

### Message Schema

```typescript
interface AIMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string | ContentPart[];
  timestamp: Date;
  status?: 'sending' | 'sent' | 'generating' | 'complete' | 'error';
  metadata?: {
    model?: string;
    tokens?: { input: number; output: number };
    duration?: number;
    sources?: Source[];
    confidence?: number;
  };
  feedback?: 'positive' | 'negative' | null;
}
```

---

## AI Assistant (Inline)

### Overview
A compact, contextual AI assistant embedded within specific workflows. Not a full chat; provides targeted suggestions and actions relevant to the current context.

### Contexts

| Context | Example |
|---------|---------|
| Text editor | "Improve this paragraph", "Make more concise" |
| Form field | "Generate a project description", "Suggest tags" |
| Data grid | "Identify anomalies", "Summarize this data" |
| Code editor | "Explain this code", "Find bugs" |
| Dashboard | "What's notable this week?", "Create a report" |

```tsx
import { AIAssistant } from '@nexus-ds/core/ai';

// Inline text assistant
<AIAssistant
  trigger="selection" // Shows when text is selected
  actions={[
    { id: 'improve', label: 'Improve writing', icon: <SparkleIcon /> },
    { id: 'concise', label: 'Make concise', icon: <CompressIcon /> },
    { id: 'formal', label: 'More formal', icon: <TieIcon /> },
    { id: 'translate', label: 'Translate', icon: <GlobeIcon />, submenu: languages },
  ]}
  onAction={handleAIAction}
/>

// Contextual assistant for form field
function ProjectDescriptionField() {
  return (
    <TextArea
      label="Project description"
      value={description}
      onChange={setDescription}
      trailingElement={
        <AIAssistant.FieldButton
          onGenerate={() => generateDescription(projectName)}
          isGenerating={isGenerating}
          tooltip="Generate description with AI"
        />
      }
    />
  );
}
```

---

## Prompt Input

### Overview
A specialized text input optimized for AI prompt entry. Supports multi-line input, file attachments, context indicators, and streaming submission.

```tsx
import { PromptInput } from '@nexus-ds/core/ai';

<PromptInput
  value={prompt}
  onChange={setPrompt}
  onSubmit={handleSubmit}
  onStop={handleStop}
  isGenerating={isGenerating}
  placeholder="Describe what you need..."
  maxLength={4000}
  showCharCount
  attachments={attachments}
  onAttach={handleAttach}
  onRemoveAttachment={handleRemoveAttachment}
  contextPills={[
    { label: 'Project Alpha', type: 'project', onRemove: () => removeContext('project') },
    { label: 'Q4 Data', type: 'data', onRemove: () => removeContext('data') },
  ]}
  suggestions={autocompleteSuggestions}
  keyboardShortcuts={{
    submit: 'Enter',        // or 'Cmd+Enter'
    newLine: 'Shift+Enter',
  }}
/>
```

### Prompt Input States

```
Empty state:          Placeholder text, submit disabled
Typing:               Character count, submit enabled
Generating:           Stop button shown, input disabled
Streaming response:   Stop button, progress indicator
Error:                Error message, retry option
```

---

## AI Recommendation Card

### Overview
Displays a single AI-generated recommendation with confidence indicator, explanation, and accept/reject actions.

### Anatomy
```
┌─────────────────────────────────────────────────────────────────┐
│ ✦ AI Suggestion                         Confidence: ████░  82% │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Assign this task to Sarah Chen                                  │
│                                                                 │
│ Based on her expertise in frontend development and current      │
│ capacity (2 of 5 tasks active), she's the best match for       │
│ this React performance optimization task.                       │
│                                                                 │
│ ↳ Skills match: React, Performance, TypeScript                  │
│ ↳ Availability: High (3 days until next deadline)              │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│ [✕ Dismiss]  [🔄 Get another]              [✓ Accept]           │
└─────────────────────────────────────────────────────────────────┘
```

```tsx
import { AIRecommendationCard } from '@nexus-ds/core/ai';

<AIRecommendationCard
  title="Assign this task to Sarah Chen"
  explanation="Based on her expertise in frontend development and current capacity..."
  confidence={0.82}
  sources={[
    'Skills match: React, Performance, TypeScript',
    'Availability: High (3 days until next deadline)',
  ]}
  actions={{
    accept: { label: 'Accept', onClick: handleAccept },
    dismiss: { label: 'Dismiss', onClick: handleDismiss },
    alternative: { label: 'Get another', onClick: handleGetAlternative },
  }}
  loading={isLoading}
/>
```

---

## AI Confidence Indicator

### Overview
Communicates the confidence level of an AI prediction or suggestion. Critical for building appropriate user trust.

### Design Philosophy
- **Never hide low confidence** — Users must know when AI is uncertain
- **Don't use precise numbers alone** — "87.3%" implies false precision; use ranges and qualitative labels
- **Explain what confidence means** — Not all users understand ML confidence scores

### Confidence Levels

| Level | Range | Label | Color | Use |
|-------|-------|-------|-------|-----|
| Very High | 90–100% | Very likely | Green | AI is highly certain |
| High | 75–89% | Likely | Blue | Good confidence |
| Medium | 55–74% | Possible | Amber | Some uncertainty |
| Low | 40–54% | Uncertain | Orange | Significant uncertainty |
| Very Low | < 40% | Speculative | Red | AI is guessing |

```tsx
import { AIConfidenceIndicator } from '@nexus-ds/core/ai';

// Inline indicator
<AIConfidenceIndicator
  confidence={0.82}
  variant="inline"  // Shows: "Confidence: High (82%)"
/>

// Bar indicator
<AIConfidenceIndicator
  confidence={0.55}
  variant="bar"
  showLabel
  tooltip="Based on limited historical data. Review before applying."
/>

// Icon indicator
<AIConfidenceIndicator
  confidence={0.3}
  variant="icon"
  tooltip="Low confidence — limited data available"
/>
```

---

## AI Insight Panel

### Overview
A panel that surfaces AI-generated insights about a dataset, page, or workflow. Provides proactive intelligence without being asked.

```tsx
import { AIInsightPanel } from '@nexus-ds/core/ai';

<AIInsightPanel
  title="AI Insights"
  insights={[
    {
      id: '1',
      type: 'anomaly',
      severity: 'warning',
      title: 'Revenue dip detected',
      description: 'Revenue is 23% below forecast for the last 3 days.',
      confidence: 0.91,
      action: { label: 'Investigate', onClick: handleInvestigate },
    },
    {
      id: '2',
      type: 'opportunity',
      severity: 'info',
      title: 'Top 3 customers at risk of churn',
      description: 'Based on engagement patterns, these customers show churn signals.',
      confidence: 0.76,
      action: { label: 'View customers', onClick: handleViewCustomers },
    },
    {
      id: '3',
      type: 'trend',
      severity: 'success',
      title: 'User activation improving',
      description: 'Day-7 activation improved 18% after onboarding changes.',
      confidence: 0.94,
    },
  ]}
  loading={isLoading}
  refreshedAt={lastRefresh}
  onRefresh={handleRefresh}
  onDismissInsight={handleDismiss}
  onFeedback={handleFeedback}
/>
```

---

## AI Workflow Builder

### Overview
A visual drag-and-drop interface for building AI-powered automation workflows without code.

```tsx
import { AIWorkflowBuilder } from '@nexus-ds/core/ai';

<AIWorkflowBuilder
  workflow={workflow}
  onChange={setWorkflow}
  availableNodes={[
    // Triggers
    { type: 'trigger', subtype: 'schedule', label: 'Schedule', icon: <ClockIcon /> },
    { type: 'trigger', subtype: 'webhook', label: 'Webhook', icon: <WebhookIcon /> },
    { type: 'trigger', subtype: 'data-change', label: 'Data Change', icon: <DatabaseIcon /> },

    // Actions
    { type: 'action', subtype: 'send-email', label: 'Send Email', icon: <MailIcon /> },
    { type: 'action', subtype: 'create-task', label: 'Create Task', icon: <PlusIcon /> },
    { type: 'action', subtype: 'update-record', label: 'Update Record', icon: <EditIcon /> },

    // AI Nodes
    { type: 'ai', subtype: 'classify', label: 'AI Classify', icon: <AIIcon /> },
    { type: 'ai', subtype: 'extract', label: 'AI Extract', icon: <AIIcon /> },
    { type: 'ai', subtype: 'generate', label: 'AI Generate', icon: <AIIcon /> },
    { type: 'ai', subtype: 'analyze', label: 'AI Analyze', icon: <AIIcon /> },

    // Logic
    { type: 'logic', subtype: 'condition', label: 'Condition', icon: <BranchIcon /> },
    { type: 'logic', subtype: 'loop', label: 'Loop', icon: <LoopIcon /> },
    { type: 'logic', subtype: 'delay', label: 'Delay', icon: <ClockIcon /> },
  ]}
  onTest={handleTestWorkflow}
  onSave={handleSave}
  onDeploy={handleDeploy}
  readOnly={!canEdit}
/>
```

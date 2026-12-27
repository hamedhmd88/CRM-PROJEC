# Component contracts

## API conventions

Use explicit named Props types, bounded unions and native HTML attributes where appropriate. Required values have no implicit fallback. Document defaults for size and visual emphasis. Use semantic status values independently of visual variants. Prefer children and named slots for composition. Render functions serve typed row or chart data. Introduce polymorphism only when the rendered element and its accessibility contract remain clear.

A controlled value requires its change callback. An uncontrolled value may use a default value. Do not switch ownership after mount. Events communicate intent and typed values. Disabled controls cannot activate. Read-only values remain perceivable and selectable where appropriate. Pending actions prevent duplicate submissions and retain an accessible name. Forward refs in a manner compatible with the approved React baseline. Review native prop collisions and avoid public any.

Class customization is limited to documented slots and approved semantic styles. Consumers cannot override focus, contrast or required interaction behavior. Prefer specific components over universal interfaces.

## Illustrative TypeScript

These declarations describe contracts only. They are documentation and have no runtime implementation.

```ts
type ButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'size'> & {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link'
  size?: 'sm' | 'md' | 'lg'
  pending?: boolean
}
type FieldProps = {
  id: string
  label: string
  description?: string
  error?: string
  required?: boolean
  children: React.ReactNode
}
type InputProps = React.InputHTMLAttributes<HTMLInputElement>
type SelectProps<T extends string> = {
  value: T | null
  options: ReadonlyArray<{ value: T; label: string; disabled?: boolean }>
  onValueChange: (value: T | null) => void
  labelId: string
}
type DialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  children: React.ReactNode
}
type FeedbackKind = 'success' | 'error' | 'warning' | 'info' | 'neutral' |
  'pending' | 'progress' | 'partial' | 'action-required'
type ToastProps = {
  id: string
  kind: FeedbackKind
  message: string
  dismissible: boolean
  action?: { label: string; onAction: () => void }
}
type Column<T> = {
  id: string
  header: string
  cell: (row: T) => React.ReactNode
  sortable?: boolean
}
type DataTableProps<T> = {
  rows: ReadonlyArray<T>
  columns: ReadonlyArray<Column<T>>
  getRowId: (row: T) => string
  state: TableState
  onStateChange: (state: TableState) => void
}
type ProgressProps =
  | { mode: 'known'; value: number; max: number; label: string }
  | { mode: 'unknown'; label: string }
type MetricCardProps = {
  label: string
  formattedValue: string
  comparison?: { label: string; direction: 'up' | 'down' | 'flat' }
}
type ChartContainerProps<T> = {
  title: string
  data: ReadonlyArray<T>
  alternative: React.ReactNode
  state: 'ready' | 'loading' | 'empty' | 'error'
}
type DashboardWidgetProps = {
  id: string
  title: string
  children: React.ReactNode
  onConfigure?: () => void
}
type FileUploadProps = {
  accept: ReadonlyArray<string>
  onFilesSelected: (files: ReadonlyArray<File>) => void
  disabled?: boolean
}
type KanbanCardProps = {
  id: string
  title: string
  onMoveRequested?: (id: string, destinationId: string) => void
}
```

TableState is a feature-owned serializable view state defined in the table contract. The file selection contract belongs inside a client island. Implementations must add accessible labels, focus management and native semantics appropriate to each element.

## Variants, sizes and tokens

Use primary, secondary, outline, ghost, destructive and link for actions where meaningful. Neutral, success, warning, error and information communicate status. Default size is md. Compact density requires adequate target size and focus visibility. Avoid size variants on components with no useful size distinction.

The canonical [token registry](../design-system/tokens-and-themes.md) retains 290 tokens. Resolve semantic roles per theme. Component aliases require a distinct ownership need and review. No new tokens are proposed in this phase. Use existing motion and material roles. Operational surfaces remain solid, Premium Glass is selective and Expressive Glass is restricted to justified visual moments.

| Family | Interaction | Semantic and application states |
|---|---|---|
| Actions | hover, pressed, focus-visible | disabled, pending, destructive |
| Fields | focus, selected, checked, expanded | read-only, invalid, valid, disabled |
| Navigation | current, focus, expanded | restricted, loading |
| Overlays | opening, closing, focus containment | pending confirmation, error |
| Collections | selected, sorted, expanded, dragging | empty, loading, offline, restricted |
| Feedback | dismiss, action focus | success, warning, error, partial, progress |
| Visualization | focused series, selected range | empty, missing data, loading, error |
| Workflow | drag target, keyboard move | pending, conflict, unavailable |

State transitions must remain perceptible without color or animation. Use visible text and icons with accessible names. Disabled and read-only have distinct meanings. Indeterminate progress has no fabricated value.
## Table state contract

The state is serializable and owned by the table adapter. Feature filters use allowlisted identifiers and values. Persisted state is versioned and validated.

```ts
type TableState = {
  sort: ReadonlyArray<{ id: string; direction: 'asc' | 'desc' }>
  filters: ReadonlyArray<{ id: string; value: string }>
  page: { index: number; size: number }
  selectedIds: ReadonlyArray<string>
  visibleColumns: ReadonlyArray<string>
}
```

The illustrative filter shape covers scalar text. Complex filters require a feature-owned discriminated contract. Column order, sizing and selection scope require explicit extensions when enabled.

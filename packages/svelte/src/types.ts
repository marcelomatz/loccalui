import type { Snippet } from "svelte"
import type { ButtonLabels, ButtonSize, ButtonVariant, DialogLabels, Locale, SelectLabels, SelectOption, StatusBarLabels, StatusItem, TabsActivation, TabsLabels, TabsOrientation, TerminalTab, TerminalTabsLabels } from "@loccal/core"

export interface ButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  type?: "button" | "submit" | "reset"
  loading?: boolean
  disabled?: boolean
  pressed?: boolean
  labels?: Partial<ButtonLabels>
  locale?: Locale
  onclick?: (e: MouseEvent) => void
  children?: Snippet
}
export interface DialogProps {
  variant?: "dialog" | "sheet" | "drawer" | "alert"
  side?: "top" | "right" | "bottom" | "left"
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  title: string
  description?: string
  /** Receba `props` e espalhe no botao: `{#snippet trigger(props)}<button {...props}>...`. */
  trigger?: Snippet<[Record<string, unknown>]>
  footer?: Snippet
  modal?: boolean
  closeOnEscape?: boolean
  closeOnOutside?: boolean
  labels?: Partial<DialogLabels>
  locale?: Locale
  children?: Snippet
}
export interface SelectProps {
  options: SelectOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onOpenChange?: (open: boolean) => void
  placeholder?: string
  name?: string
  disabled?: boolean
  labels?: Partial<SelectLabels>
  locale?: Locale
}
export interface TabsProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  orientation?: TabsOrientation
  activation?: TabsActivation
  labels?: Partial<TabsLabels>
  locale?: Locale
  children?: Snippet
}
export interface TabsListProps { children?: Snippet }
export interface TabsTriggerProps { value: string; disabled?: boolean; children?: Snippet }
export interface TabsContentProps { value: string; children?: Snippet }
export interface TerminalTabsProps {
  tabs: TerminalTab[]
  activeId?: string
  onselect?: (id: string) => void
  onclose?: (id: string) => void
  onnew?: () => void
  onrename?: (id: string, title: string) => void
  onreorder?: (tabs: TerminalTab[]) => void
  trailing?: Snippet
  labels?: Partial<TerminalTabsLabels>
  locale?: Locale
}
export interface StatusBarProps {
  items: StatusItem[]
  labels?: Partial<StatusBarLabels>
  locale?: Locale
  onitemclick?: (id: string) => void
}

export interface StaticProps {
  variant?: string
  size?: string
  orientation?: "horizontal" | "vertical"
  decorative?: boolean
  value?: number | null
  max?: number
  labels?: { loading?: string }
  locale?: Locale
  htmlFor?: string
  class?: string
  style?: string
  children?: Snippet
  [attr: string]: unknown
}
export interface CheckableProps {
  checked?: boolean | "indeterminate"
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
  required?: boolean
  name?: string
  value?: string
  size?: string
  children?: Snippet
}
export interface ToggleProps {
  pressed?: boolean
  defaultPressed?: boolean
  onPressedChange?: (pressed: boolean) => void
  variant?: "default" | "outline"
  size?: "default" | "sm" | "lg"
  disabled?: boolean
  children?: Snippet
}

export interface AccordionProps {
  type?: "single" | "multiple"
  collapsible?: boolean
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  disabled?: boolean
  children?: Snippet
}
export interface CollapsibleProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
  children?: Snippet
}

export interface ChoiceItemProps {
  value: string
  disabled?: boolean
  children?: Snippet
}
export interface RadioGroupProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
  orientation?: "horizontal" | "vertical"
  children?: Snippet
}
export interface ToggleGroupProps {
  type?: "single" | "multiple"
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  disabled?: boolean
  orientation?: "horizontal" | "vertical"
  children?: Snippet
}
export interface FloatingProps {
  /** Menus: itens (`separator: true` desenha uma linha). */
  items?: { label: string; value?: string; disabled?: boolean; destructive?: boolean; separator?: boolean }[]
  /** Menus: item ativado. */
  onSelect?: (value: string) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Receba `props` e espalhe no gatilho: `{#snippet trigger(props)}<button {...props}>...`. */
  trigger?: Snippet<[Record<string, unknown>]>
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
  offset?: number
  disabled?: boolean
  openDelay?: number
  closeDelay?: number
  closeOnEscape?: boolean
  closeOnOutside?: boolean
  children?: Snippet
}
export interface TreeItem {
  id: string
  label: string
  meta?: string
  children?: TreeItem[]
}
export interface TreeViewProps {
  items: TreeItem[]
  defaultExpanded?: string[]
  expanded?: string[]
  selectedId?: string
  defaultSelectedId?: string
  onSelect?: (item: TreeItem) => void
  "aria-label"?: string
}
export interface ToasterProps {
  position?: "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"
  labels?: { region?: string; dismiss?: string }
  locale?: Locale
}
export interface NumberFieldProps {
  value?: number | null
  defaultValue?: number | null
  onValueChange?: (value: number | null) => void
  min?: number
  max?: number
  step?: number
  fractionDigits?: number
  unit?: string
  disabled?: boolean
  invalid?: boolean
  id?: string
  "aria-label"?: string
  labels?: { increase?: string; decrease?: string }
  locale?: Locale
}
export interface InputOtpProps {
  length?: number
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onComplete?: (value: string) => void
  pattern?: "digits" | "alphanumeric" | "any"
  groups?: number[]
  disabled?: boolean
  invalid?: boolean
  "aria-label"?: string
}
export interface ResizableProps {
  orientation?: "horizontal" | "vertical"
  /** Um snippet por painel, em ordem. */
  panels: Snippet[]
  sizes?: number[]
  defaultSizes?: number[]
  onSizesChange?: (sizes: number[]) => void
  min?: number
  step?: number
}
export interface LocaleSwitchProps {
  label?: string
  locale?: Locale
}
export interface ShellPickerProps {
  shells: string[]
  value?: string
  onValueChange?: (shell: string) => void
  autoLabel?: string
  placeholder?: string
  disabled?: boolean
}
export interface MenubarProps {
  menus: { label: string; items: { label: string; value?: string; disabled?: boolean; destructive?: boolean; separator?: boolean }[] }[]
  onSelect?: (menu: string, value: string) => void
}
export interface DropzoneProps {
  accept?: string
  multiple?: boolean
  maxSizeMb?: number
  onFilesChange?: (files: File[]) => void
  hint?: string
  disabled?: boolean
  labels?: { prompt?: string; browse?: string; hint?: string; remove?: string; rejected?: string }
  locale?: Locale
}
export interface CommandProps {
  items: { id: string; label: string; group?: string; meta?: string; mono?: boolean; keywords?: string[]; disabled?: boolean }[]
  query?: string
  onQueryChange?: (query: string) => void
  onSelect?: (item: { id: string; label: string }, o: { run: boolean }) => void
  filter?: boolean
  placeholder?: string
  "aria-label"?: string
  labels?: { placeholder?: string; empty?: string; label?: string }
  locale?: Locale
}
export interface HistoryPaletteProps {
  open?: boolean
  query?: string
  onQueryChange?: (query: string) => void
  items: { id: string; command: string; execCount?: number; executedMs?: number }[]
  onInsert: (item: { id: string; command: string }) => void
  onRun?: (item: { id: string; command: string }) => void
  now?: number
  labels?: { title?: string; description?: string; placeholder?: string; empty?: string; insert?: string; run?: string }
  locale?: Locale
}
export interface DataTableProps {
  rows: readonly any[]
  columns: readonly { key: string; header: string; value?: (row: any) => unknown; cell?: (row: any) => string; sortable?: boolean; align?: "left" | "right" | "center"; width?: string; mono?: boolean }[]
  rowId?: string | ((row: any) => string)
  selectable?: boolean
  selected?: ReadonlySet<string>
  onSelectedChange?: (selected: Set<string>) => void
  sort?: { key: string; dir: "asc" | "desc" } | null
  onSortChange?: (sort: { key: string; dir: "asc" | "desc" } | null) => void
  onActivate?: (row: any) => void
  maxHeight?: string
  caption?: string
  labels?: { empty?: string; selectAll?: string; selectRow?: string; sortedAsc?: string; sortedDesc?: string; selected?: string }
  locale?: Locale
}
export type CalendarValueType = string | string[] | { from?: string; to?: string } | null
export interface CalendarProps {
  mode?: "single" | "multiple" | "range"
  value?: CalendarValueType
  onValueChange?: (value: CalendarValueType) => void
  onMonthChange?: (year: number, month: number) => void
  min?: string
  max?: string
  disabledDates?: string[]
  weekStart?: number
  hideOutsideDays?: boolean
  today?: string
  "aria-label"?: string
  labels?: { prev?: string; next?: string; label?: string }
  locale?: Locale
}
export interface NavigationMenuProps {
  items: { id: string; label: string; href?: string; active?: boolean; title?: string; links?: { label: string; href: string; description?: string; active?: boolean }[] }[]
  onOpenChange?: (open: string | null) => void
  "aria-label"?: string
  labels?: { label?: string }
  locale?: Locale
}
export interface FileTreeNode {
  path: string
  name: string
  isDir: boolean
  sizeLabel?: string
  gitStatus?: "modified" | "added" | "deleted" | "untracked" | "renamed" | "conflict"
  children?: FileTreeNode[]
}
export interface FileTreeProps {
  nodes: FileTreeNode[]
  expanded?: string[]
  onExpandedChange?: (expanded: string[]) => void
  onExpand?: (node: FileTreeNode) => void
  selectedPath?: string
  onSelect?: (node: FileTreeNode) => void
  onOpen?: (node: FileTreeNode) => void
  "aria-label"?: string
  labels?: { loading?: string; empty?: string; modified?: string; added?: string; deleted?: string; untracked?: string; renamed?: string; conflict?: string }
  locale?: Locale
}

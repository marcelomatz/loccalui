"use client"
import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import { type Align, type FloatingKind, type MenuItem, type Side, bindFloating, createFloating, getFloatingProps, getMenuItemProps } from "@loccal/core"
import { useMachine } from "./use-machine.ts"
import { toReactProps } from "./props.ts"

export interface FloatingProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Render prop do gatilho: espalhe `props` no elemento. */
  trigger: (props: Record<string, unknown>) => ReactNode
  side?: Side
  align?: Align
  offset?: number
  disabled?: boolean
  openDelay?: number
  closeDelay?: number
  closeOnEscape?: boolean
  closeOnOutside?: boolean
  /** Menus: itens (`separator: true` desenha uma linha). */
  items?: MenuItem[]
  /** Menus: item ativado. */
  onSelect?: (value: string) => void
  /** Conteudo da camada. */
  children?: ReactNode
}

function Floating({ kind, open, defaultOpen = false, onOpenChange, trigger, side, align, offset, disabled = false, openDelay, closeDelay, closeOnEscape = true, closeOnOutside = true, items, onSelect, children }: FloatingProps & { kind: FloatingKind }) {
  const base = useId()
  const latest = useRef({ open, onOpenChange })
  latest.current = { open, onOpenChange }
  const ref = useRef<ReturnType<typeof createFloating>>(null)
  const [machine] = useState(() =>
    createFloating({ kind, open: open ?? defaultOpen, ...(side && { side }), ...(align && { align }), ...(offset !== undefined && { offset }), disabled, ...(openDelay !== undefined && { openDelay }), ...(closeDelay !== undefined && { closeDelay }), closeOnEscape, closeOnOutside }, (next) => {
      latest.current.onOpenChange?.(next)
      if (latest.current.open !== undefined) queueMicrotask(() => ref.current?.patch({ open: latest.current.open! }))
    }),
  )
  ref.current = machine
  const s = useMachine(machine)
  const select = useRef(onSelect)
  select.current = onSelect
  const anchorRef = useRef<HTMLSpanElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open !== undefined) machine.patch({ open })
  }, [open, machine])
  useEffect(() => {
    const d = createFloating({ kind }).state
    machine.patch({ side: side ?? d.side, align: align ?? d.align, offset: offset ?? d.offset, disabled, openDelay: openDelay ?? d.openDelay, closeDelay: closeDelay ?? d.closeDelay, closeOnEscape, closeOnOutside })
  }, [kind, side, align, offset, disabled, openDelay, closeDelay, closeOnEscape, closeOnOutside, machine])
  useEffect(() => {
    const triggerEl = anchorRef.current?.firstElementChild as HTMLElement | null
    if (!triggerEl || !contentRef.current) return
    return bindFloating({ trigger: triggerEl, content: contentRef.current, onSelect: (item) => select.current?.(item.getAttribute("data-value") ?? "") }, machine)
  }, [machine])

  const ids = { content: `${base}-content` }
  return (
    <>
      <span ref={anchorRef} style={{ display: "contents" }}>
        {trigger(toReactProps(getFloatingProps(s, "trigger", ids)))}
      </span>
      <div ref={contentRef} {...toReactProps(getFloatingProps(s, "content", ids))}>
        {items?.map((it, i) => (it.separator ? <div key={i} {...toReactProps(getMenuItemProps(it))} /> : <button key={i} type="button" {...toReactProps(getMenuItemProps(it))}>{it.label}</button>))}
        {children}
      </div>
    </>
  )
}

/** Camada aberta por clique (role=dialog): `<Popover trigger={(p) => <button {...p}>Abrir</button>}>conteudo</Popover>`. */
export const Popover = (p: FloatingProps) => <Floating {...p} kind="popover" />
/** Dica curta aberta por hover/foco (role=tooltip, aria-describedby). */
export const Tooltip = (p: FloatingProps) => <Floating {...p} kind="tooltip" />
/** Menu aberto por um botao: `<DropdownMenu trigger={...} items={[{ label: "Novo", value: "new" }]} onSelect={...} />`. */
export const DropdownMenu = (p: FloatingProps) => <Floating {...p} kind="menu" />
/** Menu aberto pelo botao direito (ou tecla de menu) sobre a area do gatilho. */
export const ContextMenu = (p: FloatingProps) => <Floating {...p} kind="context-menu" />
/** Cartao rico aberto por hover/foco; permanece aberto com o ponteiro sobre ele. */
export const HoverCard = (p: FloatingProps) => <Floating {...p} kind="hover-card" />

"use client"
import { createContext, useContext, useEffect, useId, useRef, useState, type HTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react"
import { bindDisclosureKeys, getAccordionItemProps, getDisclosureContentProps, getDisclosureRootProps, getDisclosureTriggerProps, reduceDisclosure, type DisclosureSlot, type DisclosureState, type DisclosureType } from "@loccal/core"
import { toReactProps } from "./props.ts"

interface Ctx {
  slot: DisclosureSlot
  state: DisclosureState
  base: string
  toggle(value: string): void
}
const DisclosureCtx = createContext<Ctx | null>(null)
const ItemCtx = createContext<string>("root")
const useCtx = (who: string) => {
  const c = useContext(DisclosureCtx)
  if (!c) throw new Error(`${who}: usado fora do componente raiz`)
  return c
}

function useRoot(slot: DisclosureSlot, p: { value?: string[]; defaultValue?: string[]; onValueChange?: (v: string[]) => void; type?: DisclosureType; collapsible?: boolean; disabled?: boolean }) {
  const base = useId()
  const [inner, setInner] = useState<string[]>(p.defaultValue ?? [])
  const state: DisclosureState = { open: p.value ?? inner, type: p.type ?? "multiple", collapsible: p.type === "single" ? !!p.collapsible : true, disabled: !!p.disabled }
  const toggle = (value: string) => {
    const next = reduceDisclosure(state, { type: "TOGGLE", value })
    if (next === state) return
    if (p.value === undefined) setInner(next.open)
    p.onValueChange?.(next.open)
  }
  return { ctx: { slot, state, base, toggle } as Ctx }
}

export interface AccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  type?: DisclosureType
  collapsible?: boolean
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  disabled?: boolean
}
export function Accordion({ type, collapsible, value, defaultValue, onValueChange, disabled, children, ...rest }: AccordionProps) {
  const { ctx } = useRoot("accordion", { type, collapsible, value, defaultValue, onValueChange, disabled })
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => (ref.current ? bindDisclosureKeys(ref.current) : undefined), [])
  return (
    <DisclosureCtx.Provider value={ctx}>
      <div {...rest} ref={ref} {...toReactProps(getDisclosureRootProps("accordion", ctx.state))}>
        {children}
      </div>
    </DisclosureCtx.Provider>
  )
}
export function AccordionItem({ value, children, ...rest }: HTMLAttributes<HTMLDivElement> & { value: string }) {
  const c = useCtx("AccordionItem")
  return (
    <ItemCtx.Provider value={value}>
      <div {...rest} {...toReactProps(getAccordionItemProps(c.state, value))}>
        {children}
      </div>
    </ItemCtx.Provider>
  )
}

export interface CollapsibleProps extends HTMLAttributes<HTMLDivElement> {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
}
export function Collapsible({ open, defaultOpen, onOpenChange, disabled, children, ...rest }: CollapsibleProps) {
  const { ctx } = useRoot("collapsible", { value: open === undefined ? undefined : open ? ["root"] : [], defaultValue: defaultOpen ? ["root"] : [], onValueChange: (v) => onOpenChange?.(v.length > 0), disabled })
  return (
    <DisclosureCtx.Provider value={ctx}>
      <div {...rest} {...toReactProps(getDisclosureRootProps("collapsible", ctx.state))}>
        {children}
      </div>
    </DisclosureCtx.Provider>
  )
}

function Trigger({ who, children, onClick, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { who: string }) {
  const c = useCtx(who)
  const value = useContext(ItemCtx)
  return (
    <button {...rest} {...toReactProps(getDisclosureTriggerProps(c.slot, c.state, value, c.base))} onClick={(e) => (c.toggle(value), onClick?.(e))}>
      {children}
    </button>
  )
}
function Content({ who, children, ...rest }: HTMLAttributes<HTMLDivElement> & { who: string; children?: ReactNode }) {
  const c = useCtx(who)
  const value = useContext(ItemCtx)
  return (
    <div {...rest} {...toReactProps(getDisclosureContentProps(c.slot, c.state, value, c.base))}>
      {children}
    </div>
  )
}
export const AccordionTrigger = (p: ButtonHTMLAttributes<HTMLButtonElement>) => <Trigger who="AccordionTrigger" {...p} />
export const AccordionContent = (p: HTMLAttributes<HTMLDivElement>) => <Content who="AccordionContent" {...p} />
export const CollapsibleTrigger = (p: ButtonHTMLAttributes<HTMLButtonElement>) => <Trigger who="CollapsibleTrigger" {...p} />
export const CollapsibleContent = (p: HTMLAttributes<HTMLDivElement>) => <Content who="CollapsibleContent" {...p} />

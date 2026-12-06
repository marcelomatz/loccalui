"use client"
import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { bindTabs, createTabs, getTabsProps, resolveLabels, TABS_LABELS, type Locale, type TabsActivation, type TabsLabels, type TabsOrientation } from "@loccal/core"
import { useLocale } from "./locale.ts"
import { useMachine } from "./use-machine.ts"
import { toReactProps } from "./props.ts"

type Machine = ReturnType<typeof createTabs>
const Ctx = createContext<{ machine: Machine; base: string; labels: TabsLabels } | null>(null)
const useTabsCtx = () => {
  const c = useContext(Ctx)
  if (!c) throw new Error("Tabs: componente usado fora de <Tabs>")
  return c
}

export interface TabsProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  orientation?: TabsOrientation
  activation?: TabsActivation
  labels?: Partial<TabsLabels>
  locale?: Locale
  className?: string
  children?: ReactNode
}

/** Para SSR informe `value` ou `defaultValue`: sem ele a aba inicial so e conhecida depois de montar. */
export function Tabs({ value, defaultValue, onValueChange, orientation = "horizontal", activation = "automatic", labels, locale: localeProp, className, children }: TabsProps) {
  const base = useId()
  const locale = useLocale(localeProp)
  const latest = useRef({ value, onValueChange })
  latest.current = { value, onValueChange }
  const ref = useRef<Machine>(null)
  const [machine] = useState(() =>
    createTabs({ value: value ?? defaultValue, orientation, activation }, (v) => {
      latest.current.onValueChange?.(v)
      if (latest.current.value !== undefined) queueMicrotask(() => ref.current?.patch({ value: latest.current.value, focused: latest.current.value }))
    }),
  )
  ref.current = machine
  const s = useMachine(machine)
  const rootRef = useRef<HTMLDivElement>(null)

  // Descobre as abas pelo DOM (a ordem e dos filhos) a cada commit; so notifica a maquina se mudou.
  const seen = useRef("")
  useLayoutEffect(() => {
    const tabs = Array.from(rootRef.current?.querySelectorAll<HTMLElement>("[data-part=tab]") ?? []).map((t) => ({ value: t.dataset.value ?? "", disabled: t.hasAttribute("disabled") }))
    const k = JSON.stringify(tabs)
    if (k !== seen.current) {
      seen.current = k
      machine.send({ type: "SET_TABS", tabs })
      if (value !== undefined) machine.patch({ value, focused: value })
    }
  })
  useEffect(() => {
    if (value !== undefined) machine.patch({ value, focused: value })
  }, [value, machine])
  useEffect(() => {
    machine.patch({ orientation, activation })
  }, [orientation, activation, machine])

  const l = resolveLabels(TABS_LABELS, locale, labels)
  return (
    <Ctx.Provider value={{ machine, base, labels: l }}>
      <div ref={rootRef} {...toReactProps(getTabsProps(s, "root", base))} className={className}>
        {children}
      </div>
    </Ctx.Provider>
  )
}

export function TabsList({ children, className }: { children?: ReactNode; className?: string }) {
  const { machine, base, labels } = useTabsCtx()
  const s = useMachine(machine)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => bindTabs(ref.current!, machine, getComputedStyle(ref.current!).direction === "rtl"), [machine])
  return (
    <div ref={ref} {...toReactProps(getTabsProps(s, "list", base, undefined, labels.tabs))} className={className}>
      {children}
    </div>
  )
}

export function TabsTrigger({ value, disabled, children, className }: { value: string; disabled?: boolean; children?: ReactNode; className?: string }) {
  const { machine, base } = useTabsCtx()
  const s = useMachine(machine)
  const attrs = toReactProps(getTabsProps(s, "tab", base, value))
  return (
    <button {...attrs} disabled={disabled || (attrs.disabled as boolean | undefined)} className={className}>
      {children}
    </button>
  )
}

export function TabsContent({ value, children, className }: { value: string; children?: ReactNode; className?: string }) {
  const { machine, base } = useTabsCtx()
  const s = useMachine(machine)
  return (
    <div {...toReactProps(getTabsProps(s, "panel", base, value))} className={className}>
      {children}
    </div>
  )
}

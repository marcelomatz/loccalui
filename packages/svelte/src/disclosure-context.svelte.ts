import { getContext, setContext } from "svelte"
import type { DisclosureSlot, DisclosureState } from "@loccal/core"

export interface DisclosureContext {
  slot: DisclosureSlot
  state: () => DisclosureState
  base: string
  toggle(value: string): void
}
const KEY = Symbol("loccal-disclosure")
const ITEM = Symbol("loccal-disclosure-item")
export const setDisclosureContext = (c: DisclosureContext) => setContext(KEY, c)
export function getDisclosureContext(who: string): DisclosureContext {
  const c = getContext<DisclosureContext | undefined>(KEY)
  if (!c) throw new Error(`${who}: usado fora do componente raiz`)
  return c
}
export const setItemValue = (v: string) => setContext(ITEM, v)
export const getItemValue = (): string => getContext<string | undefined>(ITEM) ?? "root"

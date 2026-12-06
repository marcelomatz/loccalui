import { getContext, setContext } from "svelte"
import type { createTabs, TabsLabels, TabsState } from "@loccal/core"

export interface TabsContext {
  machine: ReturnType<typeof createTabs>
  state: () => TabsState
  base: string
  labels: () => TabsLabels
}
const KEY = Symbol("loccal-tabs")
export const setTabsContext = (c: TabsContext) => setContext(KEY, c)
export function getTabsContext(): TabsContext {
  const c = getContext<TabsContext | undefined>(KEY)
  if (!c) throw new Error("Tabs: componente usado fora de <Tabs>")
  return c
}

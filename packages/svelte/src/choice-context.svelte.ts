import { getContext, setContext } from "svelte"
import type { ChoiceState } from "@loccal/core"

export interface ChoiceContext {
  state: () => ChoiceState
  select(value: string): void
}
const KEY = Symbol("loccal-choice")
export const setChoiceContext = (c: ChoiceContext) => setContext(KEY, c)
export function getChoiceContext(who: string): ChoiceContext {
  const c = getContext<ChoiceContext | undefined>(KEY)
  if (!c) throw new Error(`${who}: usado fora do componente raiz`)
  return c
}

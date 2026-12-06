"use client"
import { useCallback, useSyncExternalStore } from "react"
import type { Machine } from "@loccal/core"

/** Assina uma maquina do core. O snapshot do servidor e o estado inicial (sem hidratacao divergente). */
export function useMachine<S, E>(machine: Machine<S, E>): S {
  const subscribe = useCallback((fn: () => void) => machine.subscribe(fn), [machine])
  return useSyncExternalStore(subscribe, () => machine.state, () => machine.state)
}

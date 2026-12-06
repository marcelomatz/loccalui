// Maquina de estado minima do Loccal Core: estado imutavel, reducer puro, assinaturas.
// Compativel com useSyncExternalStore (React), shallowRef (Vue) e stores (Svelte).

export interface Machine<S, E> {
  /** Snapshot atual. A referencia so muda quando o estado muda. */
  readonly state: S
  send(event: E): void
  /** Mescla campos no estado (props controladas vindas do framework). */
  patch(partial: Partial<S>): void
  subscribe(listener: (state: S) => void): () => void
  destroy(): void
}

export interface MachineConfig<S, E> {
  initial: S
  reduce(state: S, event: E): S
  /** Efeitos colaterais (callbacks do usuario) depois de cada evento processado. */
  onEvent?(event: E, prev: S, next: S): void
}

export function createMachine<S extends object, E>(config: MachineConfig<S, E>): Machine<S, E> {
  let state = config.initial
  const listeners = new Set<(state: S) => void>()
  const emit = () => listeners.forEach((fn) => fn(state))
  return {
    get state() {
      return state
    },
    send(event) {
      const prev = state
      const next = config.reduce(prev, event)
      if (next !== prev) {
        state = next
        emit()
      }
      config.onEvent?.(event, prev, state)
    },
    patch(partial) {
      const keys = Object.keys(partial) as (keyof S)[]
      if (keys.every((k) => Object.is(state[k], partial[k]))) return
      state = { ...state, ...partial }
      emit()
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    destroy() {
      listeners.clear()
    },
  }
}

/** Atributos de DOM em forma de dados: `undefined`/`false` significam "sem atributo". */
export type Attrs = Record<string, string | number | boolean | undefined>

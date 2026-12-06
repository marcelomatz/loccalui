import { createSubscriber } from "svelte/reactivity"
import { DEFAULT_LOCALE, getLocale, onLocaleChange, type Attrs, type Locale, type Machine } from "@loccal/core"

/** Ponte maquina -> reatividade do Svelte 5. Leia `.current` em `$derived`/template. */
export function reactive<S, E>(machine: Machine<S, E>): { readonly current: S } {
  const subscribe = createSubscriber((update) => machine.subscribe(update))
  return {
    get current() {
      subscribe()
      return machine.state
    },
  }
}

/** Idioma efetivo: prop > global. Comeca no padrao e ajusta ao montar (sem mismatch de hidratacao). */
export function useLocale(prop: () => Locale | undefined): { readonly current: Locale } {
  let global = $state<Locale>(DEFAULT_LOCALE)
  $effect(() => {
    if (prop()) return
    global = getLocale()
    return onLocaleChange((l) => (global = l))
  })
  return {
    get current() {
      return prop() ?? global
    },
  }
}

/** `Attrs` do core para spread: descarta undefined/false. */
export function toAttrs(attrs: Attrs): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {}
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== false) out[k] = v
  return out
}

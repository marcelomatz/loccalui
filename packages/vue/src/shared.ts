import { onMounted, onScopeDispose, ref, shallowRef, watch, type Ref, type ShallowRef } from "vue"
import { DEFAULT_LOCALE, getLocale, loccalIcon, onLocaleChange, type Attrs, type Locale, type Machine, type PocIconName } from "@loccal/core"
import { h } from "vue"

/** Assina uma maquina do core; cancela a assinatura quando o escopo termina. */
export function useMachine<S, E>(machine: Machine<S, E>): Readonly<ShallowRef<S>> {
  const state = shallowRef(machine.state) as ShallowRef<S>
  const off = machine.subscribe((s) => {
    state.value = s
  })
  onScopeDispose(off)
  return state
}

/** Idioma efetivo: prop > global. Comeca no padrao e ajusta ao montar (sem mismatch de hidratacao). */
export function useLocale(prop: () => Locale | undefined): Ref<Locale> {
  const locale = ref<Locale>(prop() ?? DEFAULT_LOCALE)
  let off: (() => void) | undefined
  const apply = () => {
    off?.()
    off = undefined
    if (prop()) locale.value = prop()!
    else {
      locale.value = getLocale()
      off = onLocaleChange((l) => (locale.value = l))
    }
  }
  onMounted(apply)
  watch(prop, apply)
  onScopeDispose(() => off?.())
  return locale
}

/** `Attrs` do core para props do Vue (descarta undefined/false). */
export function toVueProps(attrs: Attrs): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {}
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== false) out[k] = v
  return out
}

export function icon(name: PocIconName, size = 16) {
  return h("span", { "data-part": "icon", "aria-hidden": "true", innerHTML: loccalIcon(name, size) })
}

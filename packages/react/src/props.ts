import type { Attrs } from "@loccal/core"

const RENAMED: Record<string, string> = { tabindex: "tabIndex", inputmode: "inputMode", maxlength: "maxLength", autocomplete: "autoComplete", spellcheck: "spellCheck" }

/** Converte `Attrs` do core em props do React (so `tabindex` difere; `hidden`/`disabled` ja sao booleanos). */
export function toReactProps(attrs: Attrs): Record<string, string | number | boolean | undefined> {
  const out: Record<string, string | number | boolean | undefined> = {}
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === false) continue
    out[RENAMED[k] ?? k] = v
  }
  return out
}

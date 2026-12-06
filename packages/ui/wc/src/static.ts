// Custom elements da onda 1 (estaticos): um por entrada de STATIC_SPECS, gerados em loop.
// O elemento recebe `data-slot`/ARIA no proprio host (Light DOM); o CSS e o mesmo dos adaptadores.
import { applyAttrs, componentName, elementTag, getPartProps, getStaticProps, progressIndicatorStyle, STATIC_SPECS, staticEntries, type StaticSlug, type StaticSpec } from "@loccal/core"
import { define, LoccalElement } from "./base.ts"

const TABLE_ROLES: Record<string, string> = {
  table: "table",
  "table-header": "rowgroup",
  "table-body": "rowgroup",
  "table-footer": "rowgroup",
  "table-row": "row",
  "table-head": "columnheader",
  "table-cell": "cell",
  "table-caption": "caption",
}
/** Papeis ARIA dos hosts cujo elemento nativo (ol, li, nav) nao existe em um custom element. */
const LIST_ROLES: Record<string, string> = {
  breadcrumb: "navigation",
  "breadcrumb-list": "list",
  "breadcrumb-item": "listitem",
  pagination: "navigation",
  "pagination-content": "list",
  "pagination-item": "listitem",
  stepper: "list",
  "hash-chain": "list",
  "hash-chain-item": "listitem",
  "model-list": "list",
  "model-list-item": "listitem",
  "stepper-item": "listitem",
  timeline: "list",
  "timeline-item": "listitem",
}
/** Atributos lidos do host (os mesmos nomes das props dos adaptadores). */
const OBSERVED = ["state", "variant", "size", "orientation", "decorative", "value", "max", "invalid", "locale", "labels"]

function make(slug: StaticSlug, part: string | undefined) {
  const key = part ? `${slug}-${part}` : slug
  return class extends LoccalElement {
    static observedAttributes = OBSERVED
    protected setup(): void {
      if (slug === "progress" && !part && !this.querySelector(":scope > [data-slot=progress-indicator]")) {
        const bar = document.createElement("div")
        applyAttrs(bar, getPartProps("progress", "indicator"))
        this.append(bar)
      }
    }
    protected update(): void {
      const attrs = part
        ? getPartProps(slug, part, { state: this.getAttribute("state") ?? undefined })
        : getStaticProps(slug, {
            variant: this.getAttribute("variant") ?? undefined,
            size: this.getAttribute("size") ?? undefined,
            orientation: (this.getAttribute("orientation") as "vertical" | "horizontal") ?? undefined,
            decorative: this.hasAttribute("decorative") ? this.bool("decorative") : undefined,
            value: this.hasAttribute("value") ? Number(this.getAttribute("value")) : undefined,
            max: this.hasAttribute("max") ? Number(this.getAttribute("max")) : undefined,
            invalid: this.bool("invalid"),
            locale: this.locale,
            labels: this.labels,
          })
      if (TABLE_ROLES[key]) attrs.role = TABLE_ROLES[key]
      if (LIST_ROLES[key]) attrs.role = LIST_ROLES[key]
      applyAttrs(this, attrs)
      if (slug === "progress" && !part) {
        const bar = this.querySelector<HTMLElement>(":scope > [data-slot=progress-indicator]")
        const style = progressIndicatorStyle(this.hasAttribute("value") ? Number(this.getAttribute("value")) : undefined, this.hasAttribute("max") ? Number(this.getAttribute("max")) : undefined)
        if (bar) style ? bar.setAttribute("style", style) : bar.removeAttribute("style")
      }
      if (slug === "label" && !part) this.style.cursor = "default"
    }
  }
}

/** Elementos de formulario nativos: o host envolve um `<input>`/`<textarea>` (formularios e teclado nativos). */
const FORWARD = ["type", "name", "placeholder", "disabled", "readonly", "required", "autocomplete", "min", "max", "step", "pattern", "minlength", "maxlength", "rows", "cols", "inputmode", "autofocus"]
function makeNative(slug: "input" | "textarea" | "slider") {
  return class extends LoccalElement {
    static observedAttributes = [...FORWARD, "value", "invalid"]
    #inner!: HTMLInputElement | HTMLTextAreaElement
    get control() {
      return this.#inner
    }
    get value(): string {
      return this.#inner?.value ?? this.getAttribute("value") ?? ""
    }
    set value(v: string) {
      if (this.#inner) this.#inner.value = v
      else this.setAttribute("value", v)
    }
    focus(options?: FocusOptions): void {
      this.#inner ? this.#inner.focus(options) : super.focus(options)
    }
    protected setup(): void {
      const tag = slug === "slider" ? "input" : slug
      const existing = this.querySelector<HTMLInputElement | HTMLTextAreaElement>(`:scope > ${tag}`)
      this.#inner = existing ?? document.createElement(tag)
      if (!existing) this.append(this.#inner)
    }
    protected update(): void {
      const inner = this.#inner
      for (const name of FORWARD) {
        const v = this.getAttribute(name)
        v === null || (name === "disabled" && v === "false") ? inner.removeAttribute(name) : inner.setAttribute(name, v)
      }
      if (this.hasAttribute("value") && inner.value !== this.getAttribute("value")) inner.value = this.getAttribute("value")!
      applyAttrs(inner, getStaticProps(slug, { invalid: this.bool("invalid") }))
    }
  }
}

/** `<loccal-avatar-image src alt>`: cria o `<img>` e some quando a imagem falha, revelando o fallback. */
class LoccalAvatarImage extends LoccalElement {
  static observedAttributes = ["src", "alt"]
  #img!: HTMLImageElement
  protected setup(): void {
    applyAttrs(this, { "data-slot": "avatar-image-host" })
    const existing = this.querySelector<HTMLImageElement>(":scope > img")
    this.#img = existing ?? document.createElement("img")
    applyAttrs(this.#img, getPartProps("avatar", "image"))
    this.#img.addEventListener("error", () => (this.#img.hidden = true))
    this.#img.addEventListener("load", () => (this.#img.hidden = false))
    if (!existing) this.append(this.#img)
  }
  protected update(): void {
    this.#img.alt = this.getAttribute("alt") ?? ""
    const src = this.getAttribute("src")
    if (src) {
      this.#img.hidden = false
      this.#img.src = src
    } else this.#img.hidden = true
  }
}

/** Partes que sao link (`<a>`): o host envolve um `<a>` nativo com href, target, rel e aria-current. */
function makeAnchor(slug: StaticSlug, part: string) {
  return class extends LoccalElement {
    static observedAttributes = ["href", "target", "rel", "aria-current", "download"]
    #a!: HTMLAnchorElement
    get anchor(): HTMLAnchorElement {
      return this.#a
    }
    protected setup(): void {
      const existing = this.querySelector<HTMLAnchorElement>(":scope > a")
      if (existing) this.#a = existing
      else {
        this.#a = document.createElement("a")
        this.#a.append(...Array.from(this.childNodes))
        this.append(this.#a)
      }
    }
    protected update(): void {
      applyAttrs(this.#a, getPartProps(slug, part))
      for (const n of ["href", "target", "rel", "aria-current", "download"]) {
        const v = this.getAttribute(n)
        v === null ? this.#a.removeAttribute(n) : this.#a.setAttribute(n, v)
      }
    }
  }
}

export const STATIC_ELEMENTS: Record<string, CustomElementConstructor> = {}
for (const { slug, part } of staticEntries()) {
  const tag = elementTag(slug, part)
  const spec = STATIC_SPECS[slug] as StaticSpec
  const isAnchor = !!part && spec.parts?.[part]?.tag === "a"
  const ctor = isAnchor ? makeAnchor(slug, part!) : slug === "avatar" && part === "image" ? LoccalAvatarImage : (slug === "input" || slug === "textarea" || slug === "slider") && !part ? makeNative(slug) : make(slug, part)
  STATIC_ELEMENTS[componentName(slug, part)] = ctor
  define(tag, ctor)
}

// Base dos custom elements Loccal (light DOM, sem Shadow DOM). Cada elemento instancia uma maquina do @loccal/core.
import { getLocale, isLocale, onLocaleChange, uid, type Locale } from "@loccal/core"

export abstract class LoccalElement extends HTMLElement {
  /**
   * Elementos que leem filhos em setup() (partes, opcoes) ajustam isto para true. Se o elemento for conectado
   * sem filhos (frameworks que criam o no pai antes dos filhos, como o Angular), o setup espera um microtask.
   */
  static deferWhenEmpty = false
  #labels: Record<string, string> | undefined
  #cleanups: (() => void)[] = []
  #ready = false
  readonly uid = uid("loccal")

  /** Textos do componente (parcial). Aceita o atributo `labels` como JSON. */
  get labels(): Record<string, string> | undefined {
    if (this.#labels) return this.#labels
    const raw = this.getAttribute("labels")
    if (!raw) return undefined
    try {
      return JSON.parse(raw)
    } catch {
      return undefined
    }
  }
  set labels(value: Record<string, string> | undefined) {
    this.#labels = value
    if (this.#ready) this.update()
  }

  get locale(): Locale {
    const attr = this.getAttribute("locale")
    return isLocale(attr) ? attr : getLocale()
  }
  set locale(value: Locale) {
    this.setAttribute("locale", value)
  }

  /** true depois do setup (conectado e montado). */
  protected get ready(): boolean {
    return this.#ready
  }

  connectedCallback(): void {
    if ((this.constructor as typeof LoccalElement).deferWhenEmpty && this.childNodes.length === 0) {
      queueMicrotask(() => {
        if (this.isConnected) this.#boot()
      })
      return
    }
    this.#boot()
  }
  #boot(): void {
    if (this.#ready) return
    this.setup()
    this.#ready = true
    this.own(onLocaleChange(() => this.update()))
    this.update()
  }
  disconnectedCallback(): void {
    if (!this.#ready) return
    this.#ready = false
    this.#cleanups.splice(0).forEach((fn) => fn())
    this.teardown()
  }
  attributeChangedCallback(): void {
    if (this.#ready) this.update()
  }

  protected own(fn: () => void): void {
    this.#cleanups.push(fn)
  }
  protected emit<T>(name: string, detail: T, init: { cancelable?: boolean } = {}): boolean {
    return this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true, ...init }))
  }
  protected bool(name: string, fallback = false): boolean {
    const v = this.getAttribute(name)
    if (v === null) return fallback
    return v !== "false"
  }

  protected abstract setup(): void
  protected abstract update(): void
  protected teardown(): void {}
}

export function define(name: string, ctor: CustomElementConstructor): void {
  if (typeof customElements !== "undefined" && !customElements.get(name)) customElements.define(name, ctor)
}

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string | undefined> = {}, ...children: (Node | string)[]): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag)
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined) node.setAttribute(k, v)
  node.append(...children)
  return node
}

export function icon(svg: string): HTMLElement {
  const span = document.createElement("span")
  span.setAttribute("data-part", "icon")
  span.setAttribute("aria-hidden", "true")
  span.innerHTML = svg
  return span
}

import { type Align, type FloatingKind, type Side, applyAttrs, bindFloating, createFloating, getFloatingProps, getMenuItemProps } from "@loccal/core"
import { define, LoccalElement } from "./base.ts"

/**
 * `<loccal-popover open side align offset>` (e `<loccal-tooltip>`, `<loccal-hover-card>`) com partes `[data-part]`:
 * trigger e content. Popover abre por clique (role=dialog); tooltip e hover-card por hover/foco com atraso
 * (`open-delay`, `close-delay` em ms). Menus (`<loccal-dropdown-menu>`, `<loccal-context-menu>`): itens `[data-part=item]` (atributo `value`/`data-value`,
 * `disabled`), `[data-part=separator]`; setas, Home/End e digitacao navegam. Eventos: `loccal-open-change` { open }, `loccal-select` { value, item }.
 */
export class LoccalPopover extends LoccalElement {
  static deferWhenEmpty = true
  static observedAttributes = ["open", "side", "align", "offset", "disabled", "open-delay", "close-delay", "close-on-escape", "close-on-outside"]
  static defaultKind: FloatingKind = "popover"
  #machine = createFloating({ kind: (this.constructor as typeof LoccalPopover).defaultKind }, (open) => {
    open ? this.setAttribute("open", "") : this.removeAttribute("open")
    this.emit("loccal-open-change", { open })
  })
  #trigger!: HTMLElement
  #content!: HTMLElement

  get open(): boolean {
    return this.#machine.state.open
  }
  set open(v: boolean) {
    this.#machine.send(v ? { type: "OPEN" } : { type: "CLOSE", reason: "api" })
  }
  show(): void {
    this.open = true
  }
  close(): void {
    this.open = false
  }

  #part(name: string): HTMLElement | null {
    return this.querySelector<HTMLElement>(`[data-part=${name}]`)
  }
  #num(name: string): number | undefined {
    const v = this.getAttribute(name)
    return v === null || v === "" || Number.isNaN(Number(v)) ? undefined : Number(v)
  }

  protected setup(): void {
    const trigger = this.#part("trigger")
    const content = this.#part("content")
    if (!trigger || !content) throw new Error(`${this.localName}: faltam [data-part=trigger] e [data-part=content]`)
    this.#trigger = trigger
    this.#content = content
    this.own(bindFloating({ trigger, content, onSelect: (item) => this.emit("loccal-select", { value: item.getAttribute("data-value"), item }) }, this.#machine))
  }

  protected update(): void {
    const dflt = createFloating({ kind: this.#machine.state.kind }).state
    this.#machine.patch({
      open: this.hasAttribute("open") && this.getAttribute("open") !== "false",
      side: (this.getAttribute("side") as Side) ?? dflt.side,
      align: (this.getAttribute("align") as Align) ?? dflt.align,
      offset: this.#num("offset") ?? dflt.offset,
      disabled: this.bool("disabled"),
      openDelay: this.#num("open-delay") ?? dflt.openDelay,
      closeDelay: this.#num("close-delay") ?? dflt.closeDelay,
      closeOnEscape: this.bool("close-on-escape", true),
      closeOnOutside: this.bool("close-on-outside", true),
    })
    const ids = { content: this.#content.id || `${this.uid}-content` }
    applyAttrs(this.#content, getFloatingProps(this.#machine.state, "content", ids))
    applyAttrs(this.#trigger, getFloatingProps(this.#machine.state, "trigger", ids))
    for (const item of this.#content.querySelectorAll<HTMLElement>("[data-part=item]")) {
      const disabled = item.hasAttribute("disabled") || item.getAttribute("aria-disabled") === "true"
      applyAttrs(item, getMenuItemProps({ label: "", value: item.getAttribute("value") ?? item.getAttribute("data-value") ?? (item.textContent ?? "").trim(), disabled, destructive: item.getAttribute("data-variant") === "destructive" }))
      if (item.localName !== "button" && disabled) item.setAttribute("disabled", "")
    }
    for (const sep of this.#content.querySelectorAll<HTMLElement>("[data-part=separator]")) applyAttrs(sep, getMenuItemProps({ label: "", separator: true }))
  }
}
export class LoccalTooltip extends LoccalPopover {
  static defaultKind: FloatingKind = "tooltip"
}
export class LoccalHoverCard extends LoccalPopover {
  static defaultKind: FloatingKind = "hover-card"
}
export class LoccalDropdownMenu extends LoccalPopover {
  static defaultKind: FloatingKind = "menu"
}
export class LoccalContextMenu extends LoccalPopover {
  static defaultKind: FloatingKind = "context-menu"
}
define("loccal-popover", LoccalPopover)
define("loccal-dropdown-menu", LoccalDropdownMenu)
define("loccal-context-menu", LoccalContextMenu)
define("loccal-tooltip", LoccalTooltip)
define("loccal-hover-card", LoccalHoverCard)

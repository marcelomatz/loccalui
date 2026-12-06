import { type DialogSide, type DialogVariant, applyAttrs, bindDialog, createDialog, getDialogProps, loccalIcon, resolveLabels, DIALOG_LABELS } from "@loccal/core"
import { define, icon, LoccalElement } from "./base.ts"

/**
 * `<loccal-dialog open modal close-on-escape close-on-outside>` com partes `[data-part]`:
 * trigger, content (obrigatorio), title, description, close. O backdrop e criado se nao existir.
 * Evento: `loccal-open-change` { open }.
 */
export class LoccalDialog extends LoccalElement {
  static deferWhenEmpty = true
  static observedAttributes = ["open", "modal", "close-on-escape", "close-on-outside", "variant", "side", "locale", "labels"]
  #machine = createDialog({}, (open) => {
    open ? this.setAttribute("open", "") : this.removeAttribute("open")
    this.emit("loccal-open-change", { open })
  })
  /** Variante padrao do elemento (sheet, drawer e alert-dialog reaproveitam esta classe). */
  static defaultVariant: DialogVariant = "dialog"
  #content!: HTMLElement
  #backdrop!: HTMLElement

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

  #variant(): DialogVariant {
    return (this.getAttribute("variant") as DialogVariant) ?? (this.constructor as typeof LoccalDialog).defaultVariant
  }

  #part(name: string): HTMLElement | null {
    return this.querySelector<HTMLElement>(`[data-part=${name}]`)
  }

  protected setup(): void {
    const content = this.#part("content")
    if (!content) throw new Error("loccal-dialog: falta um elemento [data-part=content]")
    this.#content = content
    let backdrop = this.#part("backdrop")
    if (!backdrop) {
      backdrop = document.createElement("div")
      backdrop.setAttribute("data-part", "backdrop")
      content.before(backdrop)
    }
    this.#backdrop = backdrop
    this.own(bindDialog({ trigger: this.#part("trigger"), content, backdrop }, this.#machine))
  }

  protected update(): void {
    this.#machine.patch({
      open: this.hasAttribute("open") && this.getAttribute("open") !== "false",
      modal: this.bool("modal", true),
      closeOnEscape: this.bool("close-on-escape", true),
      closeOnOutside: this.bool("close-on-outside", this.#variant() !== "alert"),
    })
    const s = this.#machine.state
    const labels = resolveLabels(DIALOG_LABELS, this.locale, this.labels)
    const ids = { content: this.#content.id || `${this.uid}-content`, title: `${this.uid}-title`, description: `${this.uid}-desc` }
    const title = this.#part("title")
    const description = this.#part("description")
    const has = { title: !!title, description: !!description, variant: this.#variant(), side: (this.getAttribute("side") as DialogSide) ?? undefined }
    applyAttrs(this.#content, getDialogProps(s, "content", ids, labels, has))
    applyAttrs(this.#backdrop, getDialogProps(s, "backdrop", ids))
    const trigger = this.#part("trigger")
    if (trigger) applyAttrs(trigger, getDialogProps(s, "trigger", ids))
    if (title) applyAttrs(title, getDialogProps(s, "title", ids))
    if (description) applyAttrs(description, getDialogProps(s, "description", ids))
    for (const close of this.querySelectorAll<HTMLElement>("[data-part=close]")) {
      applyAttrs(close, getDialogProps(s, "close", ids, labels))
      if (!close.firstChild) close.append(icon(loccalIcon("x", 16)))
    }
  }
}
define("loccal-dialog", LoccalDialog)
export class LoccalSheet extends LoccalDialog {
  static defaultVariant: DialogVariant = "sheet"
}
export class LoccalDrawer extends LoccalDialog {
  static defaultVariant: DialogVariant = "drawer"
}
export class LoccalAlertDialog extends LoccalDialog {
  static defaultVariant: DialogVariant = "alert"
}
define("loccal-sheet", LoccalSheet)
define("loccal-drawer", LoccalDrawer)
define("loccal-alert-dialog", LoccalAlertDialog)

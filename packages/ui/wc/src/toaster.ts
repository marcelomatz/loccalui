import { type ToastOptions, type ToastPosition, type Toaster, applyAttrs, getToastProps, getToasterProps, loccalIcon, resolveLabels, toaster, TOAST_LABELS } from "@loccal/core"
import { define, el, icon, LoccalElement } from "./base.ts"

export { toast } from "@loccal/core"

/**
 * `<loccal-toaster position="bottom-right">`: area de notificacoes. Use `toast("Salvo")`, `toast.success(...)` (de `@loccal/ui/wc/toaster`).
 * Pausa os temporizadores com hover/foco. Texto da regiao e do botao via `labels`/`locale`.
 */
export class LoccalToaster extends LoccalElement {
  static observedAttributes = ["position", "locale", "labels"]
  /** Fila usada (padrao: a global do `toast()`). */
  queue: Toaster = toaster

  /** Atalho: `el.toast("Salvo", { type: "success" })`. */
  toast(message: string, options?: ToastOptions): string {
    return this.queue.add(message, options)
  }

  protected setup(): void {
    const pause = () => this.queue.pause()
    const resume = () => this.queue.resume()
    this.addEventListener("pointerenter", pause)
    this.addEventListener("pointerleave", resume)
    this.addEventListener("focusin", pause)
    this.addEventListener("focusout", resume)
    this.own(() => {
      this.removeEventListener("pointerenter", pause)
      this.removeEventListener("pointerleave", resume)
      this.removeEventListener("focusin", pause)
      this.removeEventListener("focusout", resume)
    })
    this.own(this.queue.subscribe(() => this.update()))
  }

  protected update(): void {
    const labels = resolveLabels(TOAST_LABELS, this.locale, this.labels)
    applyAttrs(this, getToasterProps((this.getAttribute("position") as ToastPosition) ?? "bottom-right", labels.region))
    const wanted = this.queue.state.toasts
    const existing = new Map(Array.from(this.querySelectorAll<HTMLElement>("[data-part=toast]")).map((n) => [n.getAttribute("data-id")!, n]))
    for (const [id, node] of existing) if (!wanted.some((t) => t.id === id)) node.remove()
    for (const t of wanted) {
      let node = existing.get(t.id)
      if (!node) {
        node = el("div")
        this.append(node)
        node.append(el("div", { "data-part": "title" }), el("div", { "data-part": "description" }))
      }
      applyAttrs(node, getToastProps(t))
      node.querySelector("[data-part=title]")!.textContent = t.message
      const desc = node.querySelector<HTMLElement>("[data-part=description]")!
      desc.textContent = t.description ?? ""
      desc.hidden = !t.description
      node.querySelector("[data-part=action]")?.remove()
      node.querySelector("[data-part=close]")?.remove()
      if (t.action) {
        const a = el("button", { "data-part": "action", type: "button" }, t.action.label)
        a.addEventListener("click", () => {
          t.action!.onClick?.()
          this.queue.dismiss(t.id)
        })
        node.append(a)
      }
      const close = el("button", { "data-part": "close", type: "button", "aria-label": labels.dismiss })
      close.append(icon(loccalIcon("x", 14)))
      close.addEventListener("click", () => this.queue.dismiss(t.id))
      node.append(close)
    }
  }
}
define("loccal-toaster", LoccalToaster)

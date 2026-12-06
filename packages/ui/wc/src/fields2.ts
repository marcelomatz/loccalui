import { applyAttrs, bindDropzone, bindLocaleSwitch, bindMenubar, createDropzone, DROPZONE_LABELS, fill, formatBytes, getDropzoneProps, getLocale, getLocaleOptionProps, getLocaleSwitchProps, LOCALES, LOCALE_SWITCH_LABELS, loccalIcon, resolveLabels, shellFromValue, shellOptions, shellToValue } from "@loccal/core"
import { define, el, icon, LoccalElement } from "./base.ts"
import { LoccalSelect } from "./select.ts"

/** `<loccal-locale-switch label>`: grupo de opcoes PT | EN | ES que troca o idioma global (setas movem e selecionam). */
export class LoccalLocaleSwitch extends LoccalElement {
  static observedAttributes = ["label", "locale", "labels"]
  protected setup(): void {
    this.replaceChildren(...LOCALES.map((l) => el("button", {}, l.short)))
    this.own(bindLocaleSwitch(this))
  }
  protected update(): void {
    const labels = resolveLabels(LOCALE_SWITCH_LABELS, this.locale, this.labels)
    applyAttrs(this, getLocaleSwitchProps(this.getAttribute("label") ?? labels.label))
    const current = getLocale()
    this.querySelectorAll<HTMLElement>("button").forEach((b, i) => applyAttrs(b, getLocaleOptionProps(current, LOCALES[i]!)))
  }
}
define("loccal-locale-switch", LoccalLocaleSwitch)

/**
 * `<loccal-shell-picker value auto-label placeholder disabled>` e propriedade `shells` (caminhos detectados).
 * Envolve `<loccal-select>`; `value` vazio = deteccao automatica. Evento: `loccal-value-change` { value }.
 */
export class LoccalShellPicker extends LoccalElement {
  static observedAttributes = ["value", "auto-label", "placeholder", "disabled", "locale", "labels"]
  #shells: string[] = []
  #select!: LoccalSelect
  #key = ""
  get shells(): string[] {
    return this.#shells
  }
  set shells(v: string[]) {
    this.#shells = v
    if (this.ready) this.update()
  }
  get value(): string {
    return this.getAttribute("value") ?? ""
  }
  set value(v: string) {
    this.setAttribute("value", v)
  }
  protected setup(): void {
    this.#select = document.createElement("loccal-select") as LoccalSelect
    this.append(this.#select)
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent).detail
      if (e.target !== this.#select) return
      e.stopPropagation()
      const value = shellFromValue(detail.value)
      this.setAttribute("value", value)
      this.emit("loccal-value-change", { value })
    }
    this.#select.addEventListener("loccal-value-change", onChange)
    this.own(() => this.#select.removeEventListener("loccal-value-change", onChange))
  }
  protected update(): void {
    const auto = this.getAttribute("auto-label") ?? undefined
    const key = JSON.stringify([this.#shells, auto])
    if (key !== this.#key) {
      this.#key = key
      this.#select.options = shellOptions(this.#shells, auto)
    }
    const value = this.getAttribute("value") ?? ""
    this.#select.setAttribute("value", shellToValue(value, !!auto))
    for (const a of ["placeholder", "locale"]) this.getAttribute(a) !== null ? this.#select.setAttribute(a, this.getAttribute(a)!) : this.#select.removeAttribute(a)
    this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false" ? this.#select.setAttribute("disabled", "") : this.#select.removeAttribute("disabled")
  }
}
define("loccal-shell-picker", LoccalShellPicker)

/** `<loccal-menubar>` com varios `<loccal-dropdown-menu>`: roving nos gatilhos, setas trocam de menu, hover troca com um aberto. */
export class LoccalMenubar extends LoccalElement {
  static deferWhenEmpty = true
  protected setup(): void {
    this.setAttribute("role", "menubar")
    this.own(bindMenubar(this))
  }
  protected update(): void {}
}
define("loccal-menubar", LoccalMenubar)

/**
 * `<loccal-dropzone accept multiple max-size-mb disabled hint>`: arraste ou escolha arquivos; lista com remover.
 * Evento: `loccal-files-change` { files }. Propriedade `files`. Textos via `labels`/`locale`.
 */
export class LoccalDropzone extends LoccalElement {
  static observedAttributes = ["accept", "multiple", "max-size-mb", "disabled", "hint", "locale", "labels"]
  #machine = createDropzone<File>({}, (files) => this.emit("loccal-files-change", { files }))
  get files(): File[] {
    return this.#machine.state.files
  }
  protected setup(): void {
    const zone = el("label", { "data-part": "zone" })
    const media = el("span", { "data-part": "media" })
    media.append(icon(loccalIcon("plus", 16)))
    zone.append(media, el("span", { "data-part": "text" }), el("span", { "data-part": "hint" }), el("input", { "data-part": "input" }))
    this.replaceChildren(zone, el("ul", { "data-part": "list" }), el("div", { "data-part": "status" }))
    this.own(bindDropzone(this, this.#machine))
    this.own(this.#machine.subscribe(() => this.#render()))
  }
  protected update(): void {
    this.#machine.patch({
      accept: this.getAttribute("accept") ?? "",
      multiple: this.bool("multiple", true),
      maxSizeMb: Number(this.getAttribute("max-size-mb") ?? 25) || 25,
      disabled: this.bool("disabled"),
    })
    this.#render()
  }
  #render(): void {
    const s = this.#machine.state
    const l = resolveLabels(DROPZONE_LABELS, this.locale, this.labels)
    applyAttrs(this, getDropzoneProps(s, "root"))
    applyAttrs(this.querySelector("[data-part=zone]")!, getDropzoneProps(s, "zone"))
    applyAttrs(this.querySelector("[data-part=input]")!, getDropzoneProps(s, "input"))
    const text = this.querySelector("[data-part=text]")!
    text.replaceChildren(`${l.prompt} `, el("span", { "data-part": "browse" }, l.browse))
    this.querySelector("[data-part=hint]")!.textContent = this.getAttribute("hint") ?? fill(l.hint, { max: s.maxSizeMb })
    const list = this.querySelector("[data-part=list]")!
    list.replaceChildren(
      ...s.files.map((f) => {
        const li = el("li", { "data-part": "item" }, el("span", { "data-part": "name" }, f.name), el("span", { "data-part": "size" }, formatBytes(f.size)))
        const rm = el("button", {})
        applyAttrs(rm, getDropzoneProps(s, "remove", f.name, fill(l.remove, { name: f.name })))
        rm.append(icon(loccalIcon("x", 14)))
        li.append(rm)
        return li
      }),
    )
    const status = this.querySelector("[data-part=status]")!
    applyAttrs(status, getDropzoneProps(s, "status"))
    status.textContent = s.rejected.length ? fill(l.rejected, { count: s.rejected.length }) : ""
  }
}
define("loccal-dropzone", LoccalDropzone)

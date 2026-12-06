import { applyAttrs, bindSelect, createSelect, getSelectProps, loccalIcon, optionId, resolveLabels, selectedLabel, SELECT_LABELS, type SelectOption } from "@loccal/core"
import { define, el, icon, LoccalElement } from "./base.ts"

/**
 * `<loccal-select name value placeholder disabled>` com filhos `<option value>` (lidos uma vez) ou propriedade `options`.
 * Gera trigger (combobox), listbox, opcoes e `<input type=hidden>` para formularios nativos.
 * Eventos: `loccal-value-change` { value } e `change`.
 */
export class LoccalSelect extends LoccalElement {
  static observedAttributes = ["value", "name", "placeholder", "disabled", "locale", "labels"]
  #machine = createSelect({}, (value) => {
    this.setAttribute("value", value)
    this.emit("loccal-value-change", { value })
    this.dispatchEvent(new Event("change", { bubbles: true }))
  })
  #trigger!: HTMLButtonElement
  #valueEl!: HTMLElement
  #listbox!: HTMLElement
  #input!: HTMLInputElement
  #optionsKey = ""
  #pending: SelectOption[] | undefined

  get options(): SelectOption[] {
    return this.#machine.state.options
  }
  set options(options: SelectOption[]) {
    if (!this.ready) this.#pending = options
    else this.#machine.send({ type: "SET_OPTIONS", options })
  }
  get value(): string | undefined {
    return this.#machine.state.value
  }
  set value(v: string | undefined) {
    v === undefined ? this.removeAttribute("value") : this.setAttribute("value", v)
  }
  get #ids() {
    return { trigger: `${this.uid}-trigger`, listbox: `${this.uid}-listbox`, option: `${this.uid}-opt` }
  }

  protected setup(): void {
    const fromDom: SelectOption[] = Array.from(this.querySelectorAll("option")).map((o) => ({ value: o.value, label: o.textContent?.trim() ?? o.value, disabled: o.disabled }))
    const selected = this.querySelector("option[selected]")?.getAttribute("value") ?? undefined
    this.replaceChildren()
    this.#valueEl = el("span", { "data-part": "value" })
    this.#trigger = el("button", {}, this.#valueEl, icon(loccalIcon("chevron-down", 16)))
    this.#listbox = el("div")
    this.#input = el("input")
    this.append(this.#trigger, this.#listbox, this.#input)
    this.#machine.send({ type: "SET_OPTIONS", options: this.#pending ?? fromDom })
    if (selected !== undefined && !this.hasAttribute("value")) this.#machine.patch({ value: selected })
    this.own(bindSelect({ trigger: this.#trigger, listbox: this.#listbox }, this.#machine))
    this.own(this.#machine.subscribe(() => this.#render()))
  }

  protected update(): void {
    const attrValue = this.getAttribute("value")
    this.#machine.patch({ value: attrValue ?? this.#machine.state.value, disabled: this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false" })
    this.#render()
  }

  #render(): void {
    const s = this.#machine.state
    const ids = this.#ids
    const labels = resolveLabels(SELECT_LABELS, this.locale, this.labels)
    applyAttrs(this, getSelectProps(s, "root", ids))
    applyAttrs(this.#trigger, getSelectProps(s, "trigger", ids))
    applyAttrs(this.#listbox, getSelectProps(s, "listbox", ids))
    applyAttrs(this.#input, getSelectProps(s, "input", ids, { name: this.getAttribute("name") ?? undefined }))
    this.#valueEl.textContent = selectedLabel(s) ?? this.getAttribute("placeholder") ?? labels.placeholder
    const key = JSON.stringify([s.options, labels.empty])
    if (key !== this.#optionsKey) {
      this.#optionsKey = key
      this.#listbox.replaceChildren(
        ...s.options.map((o) => el("div", {}, el("span", { "data-part": "option-label" }, o.label), icon(loccalIcon("check", 14)))),
      )
      if (s.options.length === 0) this.#listbox.append(el("div", { "data-part": "empty" }, labels.empty))
    }
    Array.from(this.#listbox.querySelectorAll<HTMLElement>("[data-part=option], :scope > div:not([data-part=empty])")).forEach((node, i) => applyAttrs(node, getSelectProps(s, "option", ids, { index: i })))
    if (s.open && s.active >= 0) this.querySelector(`#${CSS.escape(optionId(ids, s.active))}`)?.scrollIntoView?.({ block: "nearest" })
  }
}
define("loccal-select", LoccalSelect)

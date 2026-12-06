import { afterEach, describe, expect, it } from "vitest"
import "../src/index.ts"
import { cleanup, key, mount, tick } from "./helpers.ts"

afterEach(cleanup)

const popover = (attrs = "") => `<div><loccal-popover ${attrs}><button data-part="trigger">Abrir</button><div data-part="content"><input /> corpo</div></loccal-popover><button id="fora">fora</button></div>`
const tooltip = (attrs = "") => `<loccal-tooltip ${attrs}><button data-part="trigger">Salvar</button><div data-part="content">Salvar arquivo</div></loccal-tooltip>`

describe("popover (custom element)", () => {
  it("clique alterna, expoe ARIA e emite evento; foca o conteudo e devolve o foco", async () => {
    const root = mount<HTMLElement>(popover())
    const el = root.querySelector("loccal-popover") as any
    const trigger = el.querySelector("[data-part=trigger]") as HTMLButtonElement
    const content = el.querySelector("[data-part=content]") as HTMLElement
    const seen: boolean[] = []
    el.addEventListener("loccal-open-change", (e: any) => seen.push(e.detail.open))
    await tick()
    expect(content.hidden).toBe(true)
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    trigger.focus()
    trigger.click()
    await tick()
    await tick()
    expect(content.hidden).toBe(false)
    expect(content.getAttribute("role")).toBe("dialog")
    expect(trigger.getAttribute("aria-controls")).toBe(content.id)
    expect(content.getAttribute("data-placement")).toBeTruthy()
    expect(document.activeElement).toBe(content.querySelector("input"))
    key(document.activeElement!, "Escape")
    await tick()
    expect(content.hidden).toBe(true)
    expect(document.activeElement).toBe(trigger)
    expect(seen).toEqual([true, false])
  })
  it("clique fora fecha; close-on-outside=false mantem aberto", async () => {
    const root = mount<HTMLElement>(popover("open"))
    const el = root.querySelector("loccal-popover") as any
    await tick()
    expect(el.open).toBe(true)
    root.querySelector<HTMLElement>("#fora")!.dispatchEvent(new Event("pointerdown", { bubbles: true }))
    expect(el.open).toBe(false)
    el.setAttribute("close-on-outside", "false")
    el.show()
    root.querySelector<HTMLElement>("#fora")!.dispatchEvent(new Event("pointerdown", { bubbles: true }))
    expect(el.open).toBe(true)
  })
  it("disabled impede abrir", async () => {
    const root = mount<HTMLElement>(popover("disabled"))
    const el = root.querySelector("loccal-popover") as any
    await tick()
    el.querySelector("button").click()
    expect(el.open).toBe(false)
  })
})

describe("tooltip e hover-card (custom element)", () => {
  it("abre ao focar (sem atraso), liga aria-describedby, Escape fecha e blur tambem", async () => {
    const el = mount<HTMLElement>(tooltip()) as any
    await tick()
    const trigger = el.querySelector("button") as HTMLButtonElement
    const content = el.querySelector("[data-part=content]") as HTMLElement
    expect(content.getAttribute("role")).toBe("tooltip")
    trigger.dispatchEvent(new FocusEvent("focusin", { bubbles: true }))
    expect(el.open).toBe(true)
    expect(trigger.getAttribute("aria-describedby")).toBe(content.id)
    key(trigger, "Escape")
    expect(el.open).toBe(false)
    trigger.dispatchEvent(new FocusEvent("focusin", { bubbles: true }))
    trigger.dispatchEvent(new FocusEvent("focusout", { bubbles: true }))
    expect(el.open).toBe(false)
  })
  it("hover respeita open-delay e close-delay", async () => {
    const el = mount<HTMLElement>(tooltip('open-delay="20" close-delay="20"')) as any
    await tick()
    const trigger = el.querySelector("button") as HTMLButtonElement
    trigger.dispatchEvent(new Event("pointerenter"))
    expect(el.open).toBe(false)
    await new Promise((r) => setTimeout(r, 40))
    expect(el.open).toBe(true)
    trigger.dispatchEvent(new Event("pointerleave"))
    expect(el.open).toBe(true)
    await new Promise((r) => setTimeout(r, 40))
    expect(el.open).toBe(false)
  })
  it("hover-card nao usa role e permanece aberto com o ponteiro sobre o cartao", async () => {
    const el = mount<HTMLElement>(`<loccal-hover-card open-delay="0" close-delay="30"><a data-part="trigger" href="#">@loccal</a><div data-part="content">perfil</div></loccal-hover-card>`) as any
    await tick()
    const trigger = el.querySelector("a") as HTMLElement
    const content = el.querySelector("[data-part=content]") as HTMLElement
    expect(content.hasAttribute("role")).toBe(false)
    trigger.dispatchEvent(new Event("pointerenter"))
    expect(el.open).toBe(true)
    trigger.dispatchEvent(new Event("pointerleave"))
    content.dispatchEvent(new Event("pointerenter"))
    await new Promise((r) => setTimeout(r, 50))
    expect(el.open).toBe(true)
    content.dispatchEvent(new Event("pointerleave"))
    await new Promise((r) => setTimeout(r, 50))
    expect(el.open).toBe(false)
  })
})

describe("dropdown-menu e context-menu (custom element)", () => {
  const menu = (tag = "loccal-dropdown-menu") => `<${tag}><button data-part="trigger">Acoes</button><div data-part="content"><button data-part="item" value="novo">Novo</button><button data-part="item" value="abrir">Abrir</button><div data-part="separator"></div><button data-part="item" value="apagar" disabled>Apagar</button><button data-part="item" value="sair" data-variant="destructive">Sair</button></div></${tag}>`
  it("abre com clique, foca o primeiro item, setas/Home/End/digitacao navegam e pulam desabilitados", async () => {
    const el = mount<HTMLElement>(menu()) as any
    await tick()
    const content = el.querySelector("[data-part=content]") as HTMLElement
    expect(content.getAttribute("role")).toBe("menu")
    expect(el.querySelector("[data-part=trigger]").getAttribute("aria-haspopup")).toBe("menu")
    el.querySelector("[data-part=trigger]").click()
    await tick()
    await tick()
    const items = Array.from(content.querySelectorAll<HTMLElement>("[role=menuitem]"))
    expect(items.map((i) => i.getAttribute("tabindex"))).toEqual(["-1", "-1", "-1", "-1"])
    expect(document.activeElement).toBe(items[0])
    key(items[0]!, "ArrowDown")
    expect(document.activeElement).toBe(items[1])
    key(items[1]!, "ArrowDown")
    expect(document.activeElement).toBe(items[3])
    key(items[3]!, "ArrowDown")
    expect(document.activeElement).toBe(items[0])
    key(items[0]!, "End")
    expect(document.activeElement).toBe(items[3])
    key(items[3]!, "a")
    expect(document.activeElement).toBe(items[1])
    expect(content.querySelector("[role=separator]")).toBeTruthy()
  })
  it("Enter e clique ativam, emitem loccal-select e fecham devolvendo o foco; desabilitado nao ativa", async () => {
    const el = mount<HTMLElement>(menu()) as any
    await tick()
    const trigger = el.querySelector("[data-part=trigger]") as HTMLButtonElement
    const seen: string[] = []
    el.addEventListener("loccal-select", (e: any) => seen.push(e.detail.value))
    trigger.focus()
    trigger.click()
    await tick()
    await tick()
    const items = Array.from(el.querySelectorAll("[role=menuitem]") as NodeListOf<HTMLElement>)
    key(items[0]!, "Enter")
    expect(seen).toEqual(["novo"])
    expect(el.open).toBe(false)
    expect(document.activeElement).toBe(trigger)
    el.show()
    await tick()
    items[2]!.click()
    expect(seen).toEqual(["novo"])
    items[3]!.click()
    expect(seen).toEqual(["novo", "sair"])
  })
  it("seta para baixo no gatilho abre o menu; Escape fecha", async () => {
    const el = mount<HTMLElement>(menu()) as any
    await tick()
    const trigger = el.querySelector("[data-part=trigger]") as HTMLButtonElement
    trigger.focus()
    key(trigger, "ArrowDown")
    await tick()
    await tick()
    expect(el.open).toBe(true)
    expect(document.activeElement).toBe(el.querySelector("[role=menuitem]"))
    key(document.activeElement!, "Escape")
    expect(el.open).toBe(false)
  })
  it("context-menu abre no clique direito e ignora clique esquerdo", async () => {
    const el = mount<HTMLElement>(menu("loccal-context-menu")) as any
    await tick()
    const trigger = el.querySelector("[data-part=trigger]") as HTMLElement
    trigger.click()
    expect(el.open).toBe(false)
    const ev = new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 30, clientY: 40 })
    trigger.dispatchEvent(ev)
    expect(ev.defaultPrevented).toBe(true)
    expect(el.open).toBe(true)
    await tick()
    expect((el.querySelector("[data-part=content]") as HTMLElement).style.transform).toContain("translate(")
  })
})

describe("tree-view (custom element)", () => {
  const tree = (attrs = "") => `<loccal-tree-view aria-label="Arquivos" ${attrs}>
    <div data-part="item" data-id="src"><div data-part="row">src</div><div data-part="group">
      <div data-part="item" data-id="a"><div data-part="row">a.ts</div></div>
      <div data-part="item" data-id="b"><div data-part="row">b.ts</div></div>
    </div></div>
    <div data-part="item" data-id="readme"><div data-part="row">README</div></div>
  </loccal-tree-view>`
  const item = (el: HTMLElement, id: string) => el.querySelector(`[data-id=${id}]`) as HTMLElement
  it("aplica roles, niveis e roving; ramo fechado esconde o grupo", async () => {
    const el = mount<HTMLElement>(tree())
    await tick()
    expect(el.getAttribute("role")).toBe("tree")
    expect(item(el, "src").getAttribute("aria-expanded")).toBe("false")
    expect(item(el, "src").tabIndex).toBe(0)
    expect(item(el, "a").getAttribute("aria-level")).toBe("2")
    expect(item(el, "b").getAttribute("aria-posinset")).toBe("2")
    expect(item(el, "src").querySelector("[data-part=group]")!.hasAttribute("hidden")).toBe(true)
  })
  it("setas: direita abre e entra, esquerda fecha/sobe, baixo/cima/Home/End percorrem so os visiveis", async () => {
    const el = mount<HTMLElement>(tree())
    await tick()
    const src = item(el, "src")
    src.focus()
    key(src, "ArrowDown")
    await tick()
    expect(document.activeElement).toBe(item(el, "readme"))
    key(document.activeElement!, "ArrowUp")
    await tick()
    key(src, "ArrowRight")
    await tick()
    expect(src.getAttribute("aria-expanded")).toBe("true")
    key(src, "ArrowRight")
    await tick()
    expect(document.activeElement).toBe(item(el, "a"))
    key(item(el, "a"), "End")
    await tick()
    expect(document.activeElement).toBe(item(el, "readme"))
    key(item(el, "readme"), "Home")
    await tick()
    key(src, "ArrowDown")
    key(item(el, "a"), "ArrowLeft")
    await tick()
    expect(document.activeElement).toBe(src)
    key(src, "ArrowLeft")
    await tick()
    expect(src.getAttribute("aria-expanded")).toBe("false")
  })
  it("Enter e clique selecionam, emitem loccal-select e alternam ramos", async () => {
    const el = mount<HTMLElement>(tree("expanded=\"src\"")) as any
    await tick()
    const seen: string[] = []
    el.addEventListener("loccal-select", (e: any) => seen.push(e.detail.id))
    ;(item(el, "a").querySelector("[data-part=row]") as HTMLElement).click()
    await tick()
    expect(item(el, "a").getAttribute("aria-selected")).toBe("true")
    expect(el.selected).toBe("a")
    key(item(el, "readme"), "Enter")
    expect(seen).toEqual(["a", "readme"])
    ;(item(el, "src").querySelector("[data-part=row]") as HTMLElement).click()
    await tick()
    expect(item(el, "src").getAttribute("aria-expanded")).toBe("false")
  })
})

describe("toaster (custom element)", () => {
  it("renderiza toasts da fila, role por tipo, fecha pelo botao e pausa com hover", async () => {
    const { toast, toaster } = await import("@loccal/core")
    const el = mount<HTMLElement>(`<loccal-toaster position="top-right"></loccal-toaster>`)
    await tick()
    expect(el.getAttribute("role")).toBe("region")
    expect(el.getAttribute("aria-label")).toBeTruthy()
    toast.success("Salvo", { duration: 0, description: "ok" })
    const err = toast.error("Falhou", { duration: 0, action: { label: "Tentar", onClick: () => (clicked = true) } })
    let clicked = false
    await tick()
    const nodes = el.querySelectorAll("[data-part=toast]")
    expect(nodes.length).toBe(2)
    expect(nodes[0]!.getAttribute("role")).toBe("status")
    expect(nodes[1]!.getAttribute("role")).toBe("alert")
    expect(nodes[1]!.querySelector("[data-part=action]")!.textContent).toBe("Tentar")
    ;(nodes[1]!.querySelector("[data-part=action]") as HTMLElement).click()
    expect(clicked).toBe(true)
    expect(toaster.state.toasts.find((t) => t.id === err)).toBeUndefined()
    ;(el.querySelector("[data-part=close]") as HTMLElement).click()
    await tick()
    expect(el.querySelectorAll("[data-part=toast]").length).toBe(0)
    el.dispatchEvent(new Event("pointerenter"))
    expect(toaster.state.paused).toBe(true)
    el.dispatchEvent(new Event("pointerleave"))
    expect(toaster.state.paused).toBe(false)
  })
})

describe("number-field, input-otp e resizable (custom element)", () => {
  it("number-field: setas, Shift, Home/End, digitacao com virgula, Enter confirma e botoes", async () => {
    const el = mount<HTMLElement>(`<loccal-number-field value="5" min="0" max="100" step="5" unit="px" aria-label="Largura"></loccal-number-field>`) as any
    await tick()
    const input = el.querySelector("[data-part=input]") as HTMLInputElement
    const seen: (number | null)[] = []
    el.addEventListener("loccal-value-change", (e: any) => seen.push(e.detail.value))
    expect(input.getAttribute("role")).toBe("spinbutton")
    expect(input.getAttribute("aria-label")).toBe("Largura")
    expect(input.value).toBe("5")
    key(input, "ArrowUp")
    expect(input.value).toBe("10")
    key(input, "ArrowUp", { shiftKey: true })
    expect(input.value).toBe("60")
    key(input, "End")
    expect(input.value).toBe("100")
    expect(el.querySelector("[data-part=increase]").disabled).toBe(true)
    el.querySelector("[data-part=decrease]").click()
    expect(el.value).toBe(95)
    input.value = "12,5"
    input.dispatchEvent(new Event("input", { bubbles: true }))
    key(input, "Enter")
    expect(el.value).toBe(12.5)
    expect(seen.at(-1)).toBe(12.5)
    expect(el.querySelector("[data-part=unit]").textContent).toBe("px")
  })
  it("input-otp: sanitiza digitacao e colagem, preenche slots, completa e respeita grupos", async () => {
    const el = mount<HTMLElement>(`<loccal-input-otp length="6" groups="3,3" aria-label="Codigo"></loccal-input-otp>`) as any
    await tick()
    const input = el.querySelector("[data-part=input]") as HTMLInputElement
    expect(el.querySelectorAll("[data-part=slot]").length).toBe(6)
    expect(el.querySelectorAll("[data-part=group]").length).toBe(2)
    expect(el.querySelector("[data-part=separator]")).toBeTruthy()
    expect(input.getAttribute("autocomplete")).toBe("one-time-code")
    const done: string[] = []
    el.addEventListener("loccal-complete", (e: any) => done.push(e.detail.value))
    input.focus()
    input.value = "12a-3"
    input.dispatchEvent(new Event("input", { bubbles: true }))
    const slots = Array.from(el.querySelectorAll("[data-part=slot]")) as HTMLElement[]
    expect(slots.map((s) => s.textContent)).toEqual(["1", "2", "3", "", "", ""])
    expect(input.value).toBe("123")
    expect(slots[3]!.getAttribute("data-active")).toBe("true")
    input.value = "123456789"
    input.dispatchEvent(new Event("input", { bubbles: true }))
    expect(el.value).toBe("123456")
    expect(done).toEqual(["123456"])
  })
  it("resizable: tamanhos iniciais, separador com ARIA, teclado, limites e evento", async () => {
    const el = mount<HTMLElement>(`<loccal-resizable sizes="30,70" step="10"><div data-part="panel">A</div><div data-part="panel">B</div></loccal-resizable>`) as any
    await tick()
    const handle = el.querySelector("[data-part=handle]") as HTMLElement
    const [a, b] = Array.from(el.querySelectorAll("[data-part=panel]")) as HTMLElement[]
    expect(handle.getAttribute("role")).toBe("separator")
    expect(handle.getAttribute("aria-orientation")).toBe("vertical")
    expect(handle.getAttribute("aria-valuenow")).toBe("30")
    expect(a!.style.flexGrow).toBe("30")
    const seen: number[][] = []
    el.addEventListener("loccal-resize", (e: any) => seen.push(e.detail.sizes))
    handle.focus()
    key(handle, "ArrowRight")
    expect(el.sizes).toEqual([40, 60])
    expect(b!.style.flexGrow).toBe("60")
    key(handle, "End")
    expect(el.sizes).toEqual([90, 10])
    key(handle, "Home")
    expect(el.sizes).toEqual([10, 90])
    expect(seen.length).toBe(3)
  })
})

describe("locale-switch, shell-picker, menubar e dropzone (custom element)", () => {
  it("locale-switch: radiogroup, clique troca o idioma global e setas movem o foco", async () => {
    const { getLocale, setLocale } = await import("@loccal/core")
    setLocale("pt-BR")
    const el = mount<HTMLElement>(`<loccal-locale-switch></loccal-locale-switch>`)
    await tick()
    const radios = Array.from(el.querySelectorAll("[role=radio]")) as HTMLElement[]
    expect(el.getAttribute("role")).toBe("radiogroup")
    expect(radios.map((r) => r.getAttribute("aria-checked"))).toEqual(["true", "false", "false"])
    radios[0]!.focus()
    key(radios[0]!, "ArrowRight")
    await tick()
    expect(getLocale()).toBe("en-US")
    expect(radios[1]!.getAttribute("aria-checked")).toBe("true")
    expect(radios[1]!.tabIndex).toBe(0)
    radios[2]!.click()
    expect(getLocale()).toBe("es-ES")
  })
  it("shell-picker: mapeia o item automatico para valor vazio", async () => {
    const el = mount<HTMLElement>(`<loccal-shell-picker auto-label="Automatico"></loccal-shell-picker>`) as any
    el.shells = ["/bin/bash", "/usr/bin/zsh"]
    await tick()
    await tick()
    const select = el.querySelector("loccal-select") as any
    expect(select.options.map((o: any) => o.label)).toEqual(["Automatico", "Bash (/bin/bash)", "Zsh (/usr/bin/zsh)"])
    const seen: string[] = []
    el.addEventListener("loccal-value-change", (e: any) => seen.push(e.detail.value))
    select.value = "/bin/bash"
    select.dispatchEvent(new CustomEvent("loccal-value-change", { detail: { value: "__auto__" }, bubbles: true }))
    expect(seen).toEqual([""])
  })
  it("menubar: roving, seta direita troca de menu aberto, hover troca com um aberto", async () => {
    const el = mount<HTMLElement>(`<loccal-menubar><loccal-dropdown-menu><button data-part="trigger">Arquivo</button><div data-part="content"><button data-part="item" value="a">Novo</button></div></loccal-dropdown-menu><loccal-dropdown-menu><button data-part="trigger">Editar</button><div data-part="content"><button data-part="item" value="b">Copiar</button></div></loccal-dropdown-menu></loccal-menubar>`)
    await tick()
    const [t1, t2] = Array.from(el.querySelectorAll("[data-part=trigger]")) as HTMLElement[]
    expect(el.getAttribute("role")).toBe("menubar")
    expect(t1!.getAttribute("role")).toBe("menuitem")
    expect([t1!.tabIndex, t2!.tabIndex]).toEqual([0, -1])
    t1!.focus()
    key(t1!, "ArrowRight")
    await tick()
    expect(document.activeElement).toBe(t2)
    expect(t2!.tabIndex).toBe(0)
    t1!.click()
    await tick()
    expect(t1!.getAttribute("aria-expanded")).toBe("true")
    key(t1!, "ArrowRight")
    await tick()
    await tick()
    expect(t1!.getAttribute("aria-expanded")).toBe("false")
    expect(t2!.getAttribute("aria-expanded")).toBe("true")
    t1!.dispatchEvent(new Event("pointerover", { bubbles: true }))
    await tick()
    expect(t1!.getAttribute("aria-expanded")).toBe("true")
    expect(t2!.getAttribute("aria-expanded")).toBe("false")
  })
  it("dropzone: adiciona arquivos validos, recusa grandes, lista e remove", async () => {
    const el = mount<HTMLElement>(`<loccal-dropzone accept=".txt" max-size-mb="1"></loccal-dropzone>`) as any
    await tick()
    const seen: number[] = []
    el.addEventListener("loccal-files-change", (e: any) => seen.push(e.detail.files.length))
    const zone = el.querySelector("[data-part=zone]") as HTMLElement
    zone.dispatchEvent(new Event("dragover", { bubbles: true, cancelable: true }))
    expect(zone.getAttribute("data-dragging")).toBe("true")
    const ok = new File(["x"], "a.txt", { type: "text/plain" })
    const bad = new File(["x"], "b.png", { type: "image/png" })
    const ev = new Event("drop", { bubbles: true, cancelable: true }) as any
    ev.dataTransfer = { files: [ok, bad] }
    zone.dispatchEvent(ev)
    expect(el.files.length).toBe(1)
    expect(el.querySelectorAll("[data-part=item]").length).toBe(1)
    expect(el.querySelector("[data-part=status]").textContent).toContain("1")
    expect(zone.getAttribute("data-dragging")).toBe("false")
    ;(el.querySelector("[data-part=remove]") as HTMLElement).click()
    expect(el.files.length).toBe(0)
    expect(seen).toEqual([1, 0])
  })
})

describe("command e history-palette (custom element)", () => {
  const items = [{ id: "a", label: "Abrir arquivo", group: "Arquivo" }, { id: "b", label: "Salvar tudo", group: "Arquivo" }, { id: "c", label: "Alternar tema" }]
  it("command: renderiza grupos, filtra, navega e seleciona por Enter, clique e Ctrl+Enter", async () => {
    const el = mount<HTMLElement>(`<loccal-command aria-label="Cmds"></loccal-command>`) as any
    el.items = items
    await tick()
    const input = el.querySelector("[data-part=input]") as HTMLInputElement
    expect(input.getAttribute("role")).toBe("combobox")
    expect(el.querySelectorAll("[role=option]").length).toBe(3)
    expect(el.querySelectorAll("[role=group]").length).toBe(1)
    expect(input.getAttribute("aria-activedescendant")).toContain("-opt-a")
    const picked: string[] = []
    el.addEventListener("loccal-select", (e: any) => picked.push(e.detail.item.id + (e.detail.run ? "!" : "")))
    key(input, "ArrowDown")
    key(input, "Enter")
    key(input, "Enter", { ctrlKey: true })
    expect(picked).toEqual(["b", "b!"])
    input.value = "tema"
    input.dispatchEvent(new Event("input", { bubbles: true }))
    expect(el.querySelectorAll("[role=option]").length).toBe(1)
    ;(el.querySelector("[role=option]") as HTMLElement).click()
    expect(picked.at(-1)).toBe("c")
    input.value = "zzz"
    input.dispatchEvent(new Event("input", { bubbles: true }))
    expect(el.querySelector("[data-part=empty]")).toBeTruthy()
  })
  it("history-palette: abre o dialogo, Enter insere e Ctrl+Enter executa e fecha", async () => {
    const el = mount<HTMLElement>(`<loccal-history-palette open></loccal-history-palette>`) as any
    el.items = [{ id: "1", command: "npm test", execCount: 3, executedMs: Date.now() - 300000 }, { id: "2", command: "git status" }]
    await tick()
    await tick()
    const options = el.querySelectorAll("[role=option]")
    expect(options.length).toBe(2)
    expect(options[0].querySelector("[data-part=meta]").textContent).toContain("3×")
    const seen: string[] = []
    el.addEventListener("loccal-insert", (e: any) => seen.push("i" + e.detail.item.id))
    el.addEventListener("loccal-run", (e: any) => seen.push("r" + e.detail.item.id))
    const input = el.querySelector("[data-part=input]") as HTMLInputElement
    key(input, "Enter")
    expect(seen).toEqual(["i1"])
    expect(el.open).toBe(false)
    el.open = true
    await tick()
    key(input, "ArrowDown")
    key(input, "Enter", { ctrlKey: true })
    expect(seen).toEqual(["i1", "r2"])
  })
})

describe("data-table e calendar (custom element)", () => {
  it("data-table: ordena por clique, seleciona, navega por teclado e ativa", async () => {
    const el = mount<HTMLElement>(`<loccal-data-table selectable caption="Arquivos"></loccal-data-table>`) as any
    el.columns = [{ key: "name", header: "Nome", sortable: true }, { key: "size", header: "Tam", sortable: true, align: "right" }]
    el.rows = [{ id: "1", name: "b", size: 2 }, { id: "2", name: "a", size: 9 }, { id: "3", name: "c", size: 1 }]
    await tick()
    const names = () => [...el.querySelectorAll("tbody [data-part=row]")].map((r: any) => r.getAttribute("data-id"))
    expect(names()).toEqual(["1", "2", "3"])
    const events: string[] = []
    el.addEventListener("loccal-sort-change", (e: any) => events.push("sort:" + e.detail.sort?.dir))
    el.addEventListener("loccal-selected-change", (e: any) => events.push("sel:" + [...e.detail.selected].join(",")))
    el.addEventListener("loccal-activate", (e: any) => events.push("act:" + e.detail.row.name))
    ;(el.querySelector("[data-part=sort][data-key=name]") as HTMLElement).click()
    expect(names()).toEqual(["2", "1", "3"])
    expect(el.querySelector("th[aria-sort=ascending]")).toBeTruthy()
    ;(el.querySelectorAll("tbody [data-part=check]")[0] as HTMLElement).click()
    expect(el.querySelector("[data-part=footer]")!.textContent).toContain("1")
    ;(el.querySelector("[data-part=check][data-all]") as HTMLElement).click()
    expect(el.querySelectorAll("tbody [data-selected=true]").length).toBe(3)
    const first = el.querySelector("tbody [data-part=row]") as HTMLElement
    first.focus()
    key(first, "ArrowDown")
    expect(document.activeElement).toBe(el.querySelectorAll("tbody [data-part=row]")[1])
    key(document.activeElement as HTMLElement, "Enter")
    expect(events.at(-1)).toBe("act:b")
    expect(events[0]).toBe("sort:asc")
  })
  it("calendar: grade do mes, escolhe por clique, move com setas e troca de mes", async () => {
    const el = mount<HTMLElement>(`<loccal-calendar today="2026-12-05" value="2026-12-10" locale="pt-BR"></loccal-calendar>`) as any
    await tick()
    expect(el.querySelector("[data-part=title]")!.textContent).toMatch(/dezembro/i)
    expect(el.querySelectorAll("[data-part=day]").length).toBeGreaterThanOrEqual(35)
    expect(el.querySelector("[data-part=day][data-date='2026-12-10']")!.getAttribute("data-selected")).toBe("true")
    expect(el.querySelector("[data-part=day][data-date='2026-12-05']")!.getAttribute("data-today")).toBe("true")
    const changes: unknown[] = []
    el.addEventListener("loccal-change", (e: any) => changes.push(e.detail.value))
    ;(el.querySelector("[data-part=day][data-date='2026-12-12']") as HTMLElement).click()
    expect(changes).toEqual(["2026-12-12"])
    const day = el.querySelector("[data-part=day][data-date='2026-12-12']") as HTMLElement
    day.focus()
    key(day, "ArrowRight")
    key(el.querySelector("[data-part=day][tabindex='0']") as HTMLElement, "PageDown")
    expect(el.querySelector("[data-part=title]")!.textContent).toMatch(/janeiro/i)
    ;(el.querySelector("[data-part=prev]") as HTMLElement).click()
    expect(el.querySelector("[data-part=title]")!.textContent).toMatch(/dezembro/i)
  })
})

describe("navigation-menu (custom element)", () => {
  it("abre o painel por clique e ArrowDown, move entre itens e fecha com Escape", async () => {
    const el = mount<HTMLElement>(`<loccal-navigation-menu></loccal-navigation-menu>`) as any
    el.items = [{ id: "docs", label: "Docs", links: [{ label: "Inicio", href: "/docs" }, { label: "Comp", href: "/c" }] }, { id: "blog", label: "Blog", href: "/blog" }]
    await tick()
    const panel = () => el.querySelector("[data-part=content]") as HTMLElement
    expect(panel().hidden).toBe(true)
    const opens: unknown[] = []
    el.addEventListener("loccal-open-change", (e: any) => opens.push(e.detail.open))
    ;(el.querySelector("[data-part=trigger]") as HTMLElement).click()
    expect(panel().hidden).toBe(false)
    expect(el.querySelector("[data-part=trigger]")!.getAttribute("aria-expanded")).toBe("true")
    ;(el.querySelector("[data-part=trigger]") as HTMLElement).click()
    expect(panel().hidden).toBe(true)
    const trigger = el.querySelector("[data-part=trigger]") as HTMLElement
    trigger.focus()
    key(trigger, "ArrowDown")
    await tick()
    expect(document.activeElement).toBe(el.querySelector("[data-part=panel-link]"))
    key(document.activeElement as HTMLElement, "ArrowDown")
    expect(document.activeElement).toBe(el.querySelectorAll("[data-part=panel-link]")[1])
    key(document.activeElement as HTMLElement, "Escape")
    expect(panel().hidden).toBe(true)
    expect(opens).toEqual(["docs", null, "docs", null])
    const t2 = el.querySelector("[data-part=trigger]") as HTMLElement
    t2.focus()
    key(t2, "ArrowRight")
    await tick()
    expect(document.activeElement).toBe(el.querySelector("[data-part=link]"))
  })
})

describe("file-tree (custom element)", () => {
  it("abre pasta, carrega sob demanda, seleciona e abre arquivo", async () => {
    const el = mount<HTMLElement>(`<loccal-file-tree expanded="src" locale="pt-BR" aria-label="Arquivos"></loccal-file-tree>`) as any
    el.nodes = [
      { path: "src", name: "src", isDir: true, children: [{ path: "src/a.ts", name: "a.ts", isDir: false, gitStatus: "modified", sizeLabel: "1 KB" }] },
      { path: "lazy", name: "lazy", isDir: true },
    ]
    await tick()
    const item = (p: string) => el.querySelector(`[role=treeitem][data-id="${p}"]`) as HTMLElement
    expect(item("src").getAttribute("aria-expanded")).toBe("true")
    expect(item("src/a.ts").querySelector("[data-part=status]")!.getAttribute("aria-label")).toBe("Modificado")
    const log: string[] = []
    el.addEventListener("loccal-expand", (e: any) => log.push("expand:" + e.detail.node.path))
    el.addEventListener("loccal-open", (e: any) => log.push("open:" + e.detail.node.path))
    el.addEventListener("loccal-select", (e: any) => log.push("sel:" + e.detail.node.path))
    ;(item("lazy").querySelector("[data-part=row]") as HTMLElement).click()
    expect(log).toEqual(["sel:lazy", "expand:lazy"])
    expect(item("lazy").textContent).toContain("Carregando")
    el.nodes = [el.nodes[0], { path: "lazy", name: "lazy", isDir: true, children: [] }]
    await tick()
    expect(item("lazy").textContent).toContain("Pasta vazia")
    ;(item("src/a.ts").querySelector("[data-part=row]") as HTMLElement).dispatchEvent(new MouseEvent("dblclick", { bubbles: true }))
    expect(log.at(-1)).toBe("open:src/a.ts")
  })
})

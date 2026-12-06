import { afterEach, describe, expect, it } from "vitest"
import "../src/index.ts"
import type { LoccalDialog } from "../src/dialog.ts"
import type { LoccalButton } from "../src/button.ts"
import { cleanup, key, mount, tick, useLocale } from "./helpers.ts"

afterEach(cleanup)

const dialogHtml = `
<div id="outside"><button id="before">antes</button></div>
<loccal-dialog>
  <button data-part="trigger" id="trg">Abrir</button>
  <div data-part="content">
    <h2 data-part="title">Titulo</h2>
    <p data-part="description">Descricao</p>
    <input id="first" />
    <button id="last">Salvar</button>
    <button data-part="close"></button>
  </div>
</loccal-dialog>`

function setup() {
  const root = document.createElement("div")
  root.innerHTML = dialogHtml
  document.body.append(root)
  const dlg = root.querySelector("loccal-dialog") as LoccalDialog
  return { root, dlg, trg: root.querySelector("#trg") as HTMLButtonElement, content: root.querySelector("[data-part=content]") as HTMLElement }
}

describe("loccal-dialog", () => {
  it("fechado: conteudo oculto e gatilho com aria-expanded=false", () => {
    const { content, trg } = setup()
    expect(content.hidden).toBe(true)
    expect(content.getAttribute("role")).toBe("dialog")
    expect(trg.getAttribute("aria-expanded")).toBe("false")
    expect(trg.getAttribute("aria-haspopup")).toBe("dialog")
  })

  it("abrir: aria-modal, labelledby/describedby, foco no primeiro focavel, scroll travado, fundo inert", async () => {
    const { root, trg, content, dlg } = setup()
    trg.click()
    await tick()
    expect(dlg.open).toBe(true)
    expect(content.hidden).toBe(false)
    expect(content.getAttribute("aria-modal")).toBe("true")
    expect(content.getAttribute("aria-labelledby")).toBe(content.querySelector("[data-part=title]")!.id)
    expect(content.getAttribute("aria-describedby")).toBe(content.querySelector("[data-part=description]")!.id)
    expect(document.activeElement).toBe(root.querySelector("#first"))
    expect(document.body.style.overflow).toBe("hidden")
    expect(root.querySelector("#outside")!.hasAttribute("inert")).toBe(true)
    expect(trg.getAttribute("aria-expanded")).toBe("true")
  })

  it("ESC fecha, devolve o foco ao gatilho e destrava o scroll", async () => {
    const { trg, dlg } = setup()
    trg.focus()
    trg.click()
    await tick()
    key(document.activeElement!, "Escape")
    expect(dlg.open).toBe(false)
    expect(document.activeElement).toBe(trg)
    expect(document.body.style.overflow).toBe("")
  })

  it("Tab no ultimo volta ao primeiro e Shift+Tab no primeiro vai ao ultimo (foco preso)", async () => {
    const { trg, root } = setup()
    trg.click()
    await tick()
    const first = root.querySelector<HTMLElement>("#first")!
    const closeBtn = root.querySelector<HTMLElement>("[data-part=close]")!
    closeBtn.focus()
    key(closeBtn, "Tab")
    expect(document.activeElement).toBe(first)
    key(first, "Tab", { shiftKey: true })
    expect(document.activeElement).toBe(closeBtn)
  })

  it("clique no backdrop fecha; close-on-outside=false mantem aberto", async () => {
    const { trg, dlg, root } = setup()
    trg.click()
    await tick()
    root.querySelector<HTMLElement>("[data-part=backdrop]")!.click()
    expect(dlg.open).toBe(false)
    dlg.setAttribute("close-on-outside", "false")
    dlg.show()
    root.querySelector<HTMLElement>("[data-part=backdrop]")!.click()
    expect(dlg.open).toBe(true)
  })

  it("botao fechar fecha e emite loccal-open-change", async () => {
    const { trg, dlg, root } = setup()
    const events: boolean[] = []
    dlg.addEventListener("loccal-open-change", (e) => events.push((e as CustomEvent).detail.open))
    trg.click()
    await tick()
    root.querySelector<HTMLElement>("[data-part=close]")!.click()
    expect(events).toEqual([true, false])
    expect(dlg.hasAttribute("open")).toBe(false)
  })

  it("atributo open abre sem emitir evento e fechar remove o inert", async () => {
    const { dlg, root } = setup()
    const events: unknown[] = []
    dlg.addEventListener("loccal-open-change", (e) => events.push(e))
    dlg.setAttribute("open", "")
    await tick()
    expect(root.querySelector("#outside")!.hasAttribute("inert")).toBe(true)
    expect(events).toEqual([])
    dlg.removeAttribute("open")
    expect(root.querySelector("#outside")!.hasAttribute("inert")).toBe(false)
  })

  it("rotulo do botao fechar vem de labels nos 3 idiomas e da prop labels", () => {
    const { root, dlg } = setup()
    const close = root.querySelector("[data-part=close]")!
    useLocale("pt-BR")
    expect(close.getAttribute("aria-label")).toBe("Fechar")
    useLocale("en-US")
    expect(close.getAttribute("aria-label")).toBe("Close")
    useLocale("es-ES")
    expect(close.getAttribute("aria-label")).toBe("Cerrar")
    dlg.labels = { close: "Cancelar" }
    expect(close.getAttribute("aria-label")).toBe("Cancelar")
    expect(close.querySelector("svg")).not.toBeNull()
  })

  it("sem texto fixo: o elemento nao escreve texto proprio", () => {
    const { content } = setup()
    expect(content.querySelector("[data-part=close]")!.textContent).toBe("")
  })
})

describe("loccal-button", () => {
  it("renderiza <button> nativo com variante e tamanho", () => {
    const b = mount<LoccalButton>(`<loccal-button variant="outline" size="sm">Salvar</loccal-button>`)
    const inner = b.querySelector("button")!
    expect(inner.textContent).toBe("Salvar")
    expect(inner.dataset.variant).toBe("outline")
    expect(inner.dataset.size).toBe("sm")
    expect(inner.type).toBe("button")
  })

  it("loading: aria-busy, bloqueia cliques; disabled nativo", () => {
    const b = mount<LoccalButton>(`<loccal-button loading>Ir</loccal-button>`)
    let clicks = 0
    b.addEventListener("click", () => clicks++)
    const inner = b.querySelector("button")!
    expect(inner.getAttribute("aria-busy")).toBe("true")
    inner.click()
    expect(clicks).toBe(0)
    b.removeAttribute("loading")
    inner.click()
    expect(clicks).toBe(1)
    b.setAttribute("disabled", "")
    expect(inner.disabled).toBe(true)
  })

  it("pressed: alterna e emite loccal-pressed-change", () => {
    const b = mount<LoccalButton>(`<loccal-button pressed="false">Neg</loccal-button>`)
    const seen: boolean[] = []
    b.addEventListener("loccal-pressed-change", (e) => seen.push((e as CustomEvent).detail.pressed))
    const inner = b.querySelector("button")!
    expect(inner.getAttribute("aria-pressed")).toBe("false")
    inner.click()
    expect(inner.getAttribute("aria-pressed")).toBe("true")
    expect(b.getAttribute("pressed")).toBe("true")
    expect(seen).toEqual([true])
  })

  it("submit dentro de form funciona (botao nativo)", () => {
    const form = mount<HTMLFormElement>(`<form><loccal-button type="submit">Enviar</loccal-button></form>`)
    let submitted = false
    form.addEventListener("submit", (e) => {
      e.preventDefault()
      submitted = true
    })
    form.querySelector("button")!.click()
    expect(submitted).toBe(true)
  })
})

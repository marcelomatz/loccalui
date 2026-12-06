import { test } from "node:test"
import assert from "node:assert/strict"
import { createToggle, getPartProps, getStaticProps, getToggleInputProps, getToggleProps, progressPercent, progressIndicatorStyle, staticEntries, STATIC_SPECS } from "../src/index.ts"

test("badge usa variante padrao e aceita outra", () => {
  assert.deepEqual(getStaticProps("badge"), { "data-slot": "badge", "data-variant": "default" })
  assert.equal(getStaticProps("badge", { variant: "outline" })["data-variant"], "outline")
})

test("separator decorativo por padrao, semantico sob pedido", () => {
  assert.equal(getStaticProps("separator").role, "none")
  const s = getStaticProps("separator", { decorative: false, orientation: "vertical" })
  assert.equal(s.role, "separator")
  assert.equal(s["aria-orientation"], "vertical")
  assert.equal(getStaticProps("separator", { decorative: false })["aria-orientation"], undefined)
})

test("spinner anuncia o texto no idioma e aceita labels", () => {
  assert.equal(getStaticProps("spinner").role, "status")
  assert.equal(getStaticProps("spinner", { locale: "en-US" })["aria-label"], "Loading")
  assert.equal(getStaticProps("spinner", { labels: { loading: "Aguarde" } })["aria-label"], "Aguarde")
})

test("progress: ARIA, indeterminado e limites", () => {
  const p = getStaticProps("progress", { value: 40 })
  assert.equal(p.role, "progressbar")
  assert.equal(p["aria-valuenow"], 40)
  assert.equal(p["aria-valuemax"], 100)
  assert.equal(p["data-state"], "loading")
  assert.equal(getStaticProps("progress", { value: 100 })["data-state"], "complete")
  const i = getStaticProps("progress")
  assert.equal(i["aria-valuenow"], undefined)
  assert.equal(i["data-state"], "indeterminate")
  assert.equal(progressPercent(150), 100)
  assert.equal(progressPercent(-5), 0)
  assert.equal(progressPercent(5, 0), undefined)
  assert.equal(progressIndicatorStyle(25), "width:25%")
  assert.equal(progressIndicatorStyle(null), undefined)
})

test("partes tem data-slot composto e papel proprio", () => {
  assert.deepEqual(getPartProps("card", "header"), { "data-slot": "card-header" })
  assert.equal(getPartProps("field", "error").role, "alert")
  assert.throws(() => getPartProps("card", "nada"))
})

test("alert e alerta; connection-status e regiao viva", () => {
  assert.equal(getStaticProps("alert").role, "alert")
  assert.equal(getStaticProps("connection-status", { variant: "connected" })["aria-live"], "polite")
})

test("toda entrada estatica tem tag e e unica", () => {
  const all = staticEntries()
  assert.ok(all.length > Object.keys(STATIC_SPECS).length)
  assert.equal(new Set(all.map((e) => `${e.slug}.${e.part ?? ""}`)).size, all.length)
})

test("switch: TOGGLE alterna, disabled bloqueia, callback so quando muda", () => {
  const seen: boolean[] = []
  const m = createToggle({}, (c) => seen.push(c))
  m.send({ type: "TOGGLE" })
  m.send({ type: "TOGGLE" })
  assert.deepEqual(seen, [true, false])
  m.patch({ disabled: true })
  m.send({ type: "TOGGLE" })
  assert.equal(m.state.checked, false)
  assert.deepEqual(seen, [true, false])
})

test("checkbox: indeterminado vira marcado e expoe aria-checked=mixed", () => {
  const m = createToggle({ checked: "indeterminate" })
  assert.equal(getToggleProps("checkbox", m.state)["aria-checked"], "mixed")
  assert.equal(getToggleProps("checkbox", m.state)["data-state"], "indeterminate")
  m.send({ type: "TOGGLE" })
  assert.equal(m.state.checked, true)
  assert.equal(getToggleProps("checkbox", m.state)["aria-checked"], "true")
})

test("entrada oculta so existe com name", () => {
  const s = createToggle({ checked: true }).state
  assert.equal(getToggleInputProps(s), undefined)
  assert.equal(getToggleInputProps(s, { name: "aceito" })?.checked, true)
})

import { componentName, elementTag, getTogglePressedProps } from "../src/index.ts"
test("nomes: adaptadores em PascalCase, elementos em kebab", () => {
  assert.equal(componentName("card", "header"), "CardHeader")
  assert.equal(componentName("window-frame", "titlebar"), "WindowFrameTitlebar")
  assert.equal(elementTag("input-group", "addon"), "loccal-input-group-addon")
  assert.equal(elementTag("badge"), "loccal-badge")
})
test("toggle: aria-pressed e data-state", () => {
  assert.equal(getTogglePressedProps(true)["aria-pressed"], "true")
  assert.equal(getTogglePressedProps(false, { variant: "outline" })["data-state"], "off")
})
test("input invalido expoe aria-invalid", () => {
  assert.equal(getStaticProps("input", { invalid: true })["aria-invalid"], "true")
  assert.equal(getStaticProps("textarea")["aria-invalid"], undefined)
})

import { checkboxMarkSvg } from "../src/index.ts"
test("checkbox: svg do indicador por estado", () => {
  assert.equal(checkboxMarkSvg(false), "")
  assert.match(checkboxMarkSvg(true), /<path d="M5 12.5/)
  assert.match(checkboxMarkSvg("indeterminate"), /<path d="M6 12h12"/)
})

test("breadcrumb e pagination: nav rotulada por idioma; pagina atual e separador", () => {
  assert.equal(getStaticProps("breadcrumb", { locale: "en-US" })["aria-label"], "Breadcrumb")
  assert.equal(getStaticProps("pagination")["aria-label"], "Paginação")
  assert.equal(getPartProps("breadcrumb", "page")["aria-current"], "page")
  assert.equal(getPartProps("breadcrumb", "separator")["aria-hidden"], "true")
  assert.equal(getPartProps("pagination", "ellipsis")["aria-hidden"], "true")
})
test("scroll-area e focavel por teclado; timeline marca o ponto como decorativo", () => {
  assert.equal(getStaticProps("scroll-area").tabindex, 0)
  assert.equal(getStaticProps("scroll-area", { orientation: "horizontal" })["data-orientation"], "horizontal")
  assert.equal(getPartProps("timeline", "marker")["aria-hidden"], "true")
})

test("stepper: item marca o passo atual com aria-current e o indicador e decorativo", () => {
  assert.equal(getPartProps("stepper", "item", { state: "current" })["aria-current"], "step")
  assert.equal(getPartProps("stepper", "item", { state: "complete" })["data-state"], "complete")
  assert.equal(getPartProps("stepper", "item")["data-state"], "upcoming")
  assert.equal(getPartProps("stepper", "indicator")["aria-hidden"], "true")
})
test("slider e input range nativo", () => {
  assert.equal(getStaticProps("slider").type, "range")
  assert.equal(getStaticProps("input").type, undefined)
})

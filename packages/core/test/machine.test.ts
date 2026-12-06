import { test } from "node:test"
import assert from "node:assert/strict"
import { createMachine } from "../src/machine.ts"
import { detectLocale, pick, resolveLabels, DIALOG_LABELS, TERMINAL_TABS_LABELS, SELECT_LABELS, TABS_LABELS, STATUS_BAR_LABELS, BUTTON_LABELS, LOCALES } from "../src/index.ts"

test("machine: send, patch, subscribe, snapshot estavel", () => {
  const m = createMachine<{ n: number }, "inc">({ initial: { n: 0 }, reduce: (s) => ({ n: s.n + 1 }) })
  const seen: number[] = []
  const off = m.subscribe((s) => seen.push(s.n))
  const snap = m.state
  m.patch({ n: 0 })
  assert.equal(m.state, snap, "patch sem mudanca nao troca referencia")
  m.send("inc")
  m.patch({ n: 5 })
  off()
  m.send("inc")
  assert.deepEqual(seen, [1, 5])
  assert.equal(m.state.n, 6)
})

test("machine: onEvent roda mesmo sem mudanca de estado", () => {
  let calls = 0
  const m = createMachine<{ a: 1 }, "x">({ initial: { a: 1 }, reduce: (s) => s, onEvent: () => calls++ })
  m.send("x")
  assert.equal(calls, 1)
})

test("i18n: detectLocale, pick e fallback", () => {
  assert.equal(detectLocale("en-US"), "en-US")
  assert.equal(detectLocale(null, "es-MX"), "es-ES")
  assert.equal(detectLocale(null, "fr"), "pt-BR")
  assert.equal(pick("es-ES", { "pt-BR": "a" }), "a")
})

test("labels: todos os componentes tem os 3 idiomas com as mesmas chaves e sem vazios", () => {
  for (const table of [DIALOG_LABELS, TERMINAL_TABS_LABELS, SELECT_LABELS, TABS_LABELS, STATUS_BAR_LABELS, BUTTON_LABELS]) {
    const keys = Object.keys(table["pt-BR"]).sort()
    for (const { id } of LOCALES) {
      assert.deepEqual(Object.keys(table[id]).sort(), keys)
      for (const v of Object.values(table[id])) assert.ok(String(v).length > 0)
    }
  }
})

test("labels: resolveLabels mescla parcial por cima do idioma", () => {
  assert.deepEqual(resolveLabels(DIALOG_LABELS, "en-US"), { close: "Close" })
  assert.deepEqual(resolveLabels(DIALOG_LABELS, "en-US", { close: "Dismiss" }), { close: "Dismiss" })
})

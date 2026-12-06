import { test } from "node:test"
import assert from "node:assert/strict"
import { createDisclosure, getAccordionItemProps, getDisclosureContentProps, getDisclosureRootProps, getDisclosureTriggerProps } from "../src/index.ts"

test("single: abrir outro fecha o atual; nao colapsavel nao fecha o aberto", () => {
  const m = createDisclosure({ type: "single", collapsible: false })
  m.send({ type: "TOGGLE", value: "a" })
  m.send({ type: "TOGGLE", value: "b" })
  assert.deepEqual(m.state.open, ["b"])
  m.send({ type: "TOGGLE", value: "b" })
  assert.deepEqual(m.state.open, ["b"])
  m.patch({ collapsible: true })
  m.send({ type: "TOGGLE", value: "b" })
  assert.deepEqual(m.state.open, [])
})
test("multiple: itens independentes; disabled bloqueia; callback so quando muda", () => {
  const seen: string[][] = []
  const m = createDisclosure({ type: "multiple" }, (o) => seen.push(o))
  m.send({ type: "TOGGLE", value: "a" })
  m.send({ type: "TOGGLE", value: "b" })
  m.send({ type: "TOGGLE", value: "a" })
  assert.deepEqual(m.state.open, ["b"])
  m.patch({ disabled: true })
  m.send({ type: "TOGGLE", value: "c" })
  assert.deepEqual(seen.length, 3)
})
test("SET em single usa so o primeiro valor", () => {
  const m = createDisclosure({ type: "single" })
  m.send({ type: "SET", open: ["x", "y"] })
  assert.deepEqual(m.state.open, ["x"])
})
test("ARIA: gatilho controla o conteudo; conteudo e regiao rotulada pelo gatilho; fechado fica hidden", () => {
  const s = createDisclosure({ open: ["a"] }).state
  const t = getDisclosureTriggerProps("accordion", s, "a", "id")
  const c = getDisclosureContentProps("accordion", s, "a", "id")
  assert.equal(t["aria-expanded"], "true")
  assert.equal(t["aria-controls"], c.id)
  assert.equal(c["aria-labelledby"], t.id)
  assert.equal(c.role, "region")
  assert.equal(c.hidden, undefined)
  const closed = getDisclosureContentProps("accordion", s, "b", "id")
  assert.equal(closed.hidden, true)
  assert.equal(getDisclosureContentProps("collapsible", s, "a", "id").role, undefined)
  assert.equal(getAccordionItemProps(s, "b")["data-state"], "closed")
  assert.equal(getDisclosureRootProps("collapsible", createDisclosure({ open: ["root"] }).state)["data-state"], "open")
})

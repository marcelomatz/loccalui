import { test } from "node:test"
import assert from "node:assert/strict"
import { createChoice, getChoiceItemProps, getChoiceRootProps } from "../src/index.ts"

test("radio-group: sempre um valor, nao desmarca, notifica so quando muda", () => {
  const seen: string[][] = []
  const m = createChoice("radio-group", {}, (v) => seen.push(v))
  m.send({ type: "SELECT", value: "a" })
  m.send({ type: "SELECT", value: "a" })
  m.send({ type: "SELECT", value: "b" })
  assert.deepEqual(m.state.value, ["b"])
  assert.deepEqual(seen, [["a"], ["b"]])
})
test("radio-group ignora type=multiple", () => {
  const m = createChoice("radio-group", { type: "multiple" })
  assert.equal(m.state.type, "single")
})
test("toggle-group single alterna e desmarca; multiple acumula", () => {
  const s = createChoice("toggle-group", { type: "single" })
  s.send({ type: "SELECT", value: "a" })
  s.send({ type: "SELECT", value: "b" })
  assert.deepEqual(s.state.value, ["b"])
  s.send({ type: "SELECT", value: "b" })
  assert.deepEqual(s.state.value, [])
  const m = createChoice("toggle-group", { type: "multiple" })
  m.send({ type: "SELECT", value: "a" })
  m.send({ type: "SELECT", value: "b" })
  m.send({ type: "SELECT", value: "a" })
  assert.deepEqual(m.state.value, ["b"])
})
test("disabled bloqueia", () => {
  const m = createChoice("toggle-group", { disabled: true })
  m.send({ type: "SELECT", value: "a" })
  assert.deepEqual(m.state.value, [])
})
test("ARIA: radiogroup/radio com aria-checked; group com aria-pressed", () => {
  const r = createChoice("radio-group", { value: ["a"], orientation: "vertical" }).state
  assert.equal(getChoiceRootProps(r).role, "radiogroup")
  assert.equal(getChoiceRootProps(r)["aria-orientation"], "vertical")
  assert.equal(getChoiceItemProps(r, "a").role, "radio")
  assert.equal(getChoiceItemProps(r, "a")["aria-checked"], "true")
  assert.equal(getChoiceItemProps(r, "b")["aria-checked"], "false")
  assert.equal(getChoiceItemProps(r, "b", { disabled: true }).disabled, true)
  const t = createChoice("toggle-group", { value: ["x"] }).state
  assert.equal(getChoiceRootProps(t).role, "group")
  assert.equal(getChoiceItemProps(t, "x")["aria-pressed"], "true")
  assert.equal(getChoiceItemProps(t, "x")["data-state"], "on")
})

import { test } from "node:test"
import assert from "node:assert/strict"
import { createSelect, getSelectProps, selectKeyToEvent, selectedLabel, type SelectOption } from "../src/index.ts"

const options: SelectOption[] = [
  { value: "bash", label: "Bash" },
  { value: "cmd", label: "Command Prompt", disabled: true },
  { value: "pwsh", label: "PowerShell" },
  { value: "powershell", label: "Windows PowerShell" },
  { value: "zsh", label: "Zsh" },
]
const ids = { trigger: "t", listbox: "l", option: "o" }

test("select: abrir destaca o valor atual ou o primeiro habilitado", () => {
  const m = createSelect({ options })
  m.send({ type: "OPEN" })
  assert.equal(m.state.active, 0)
  const m2 = createSelect({ options, value: "pwsh" })
  m2.send({ type: "OPEN" })
  assert.equal(m2.state.active, 2)
})

test("select: setas pulam desabilitados e nao dao a volta", () => {
  const m = createSelect({ options })
  m.send({ type: "OPEN" })
  m.send({ type: "MOVE", delta: 1 })
  assert.equal(m.state.active, 2)
  m.send({ type: "LAST" })
  assert.equal(m.state.active, 4)
  m.send({ type: "MOVE", delta: 1 })
  assert.equal(m.state.active, 4)
  m.send({ type: "FIRST" })
  assert.equal(m.state.active, 0)
})

test("select: Enter confirma, callback, fecha e fecha sem valor com Esc", () => {
  const vals: string[] = []
  const m = createSelect({ options }, (v) => vals.push(v))
  m.send({ type: "OPEN" })
  m.send({ type: "MOVE", delta: 1 })
  m.send({ type: "COMMIT" })
  assert.equal(m.state.value, "pwsh")
  assert.equal(m.state.open, false)
  assert.deepEqual(vals, ["pwsh"])
  m.send({ type: "OPEN" })
  m.send({ type: "CLOSE" })
  assert.equal(vals.length, 1)
  m.send({ type: "SELECT", value: "cmd" })
  assert.equal(m.state.value, "pwsh", "desabilitado nao seleciona")
})

test("select: type-ahead por prefixo, repeticao e reset por tempo", () => {
  const m = createSelect({ options })
  m.send({ type: "OPEN" })
  m.send({ type: "TYPE", char: "w", now: 1000 })
  assert.equal(m.state.active, 3)
  m.send({ type: "TYPE", char: "z", now: 5000 })
  assert.equal(m.state.active, 4)
  m.send({ type: "TYPE", char: "p", now: 9000 })
  assert.equal(m.state.active, 2)
  m.send({ type: "TYPE", char: "p", now: 9100 })
  assert.equal(m.state.active, 2, "repeticao da mesma letra: so ha um item com p, volta nele")
})

test("select: teclas", () => {
  const closed = createSelect({ options }).state
  assert.deepEqual(selectKeyToEvent(closed, "Enter"), { type: "OPEN" })
  assert.deepEqual(selectKeyToEvent(closed, "ArrowDown"), { type: "MOVE", delta: 1 })
  assert.equal(selectKeyToEvent(closed, "Escape"), null)
  assert.equal(selectKeyToEvent(closed, "a", { ctrl: true }), null)
  const open = { ...closed, open: true, active: 0 }
  assert.deepEqual(selectKeyToEvent(open, "Enter"), { type: "COMMIT" })
  assert.deepEqual(selectKeyToEvent(open, "Escape"), { type: "CLOSE" })
  assert.deepEqual(selectKeyToEvent(open, "x", {}, 5), { type: "TYPE", char: "x", now: 5 })
})

test("select: props ARIA e rotulo", () => {
  const m = createSelect({ options, value: "zsh" })
  m.send({ type: "OPEN" })
  const t = getSelectProps(m.state, "trigger", ids)
  assert.equal(t.role, "combobox")
  assert.equal(t["aria-expanded"], "true")
  assert.equal(t["aria-activedescendant"], "o-4")
  const o = getSelectProps(m.state, "option", ids, { index: 4 })
  assert.equal(o["aria-selected"], "true")
  assert.equal(o["data-highlighted"], "true")
  assert.equal(getSelectProps(m.state, "option", ids, { index: 1 })["aria-disabled"], "true")
  assert.equal(selectedLabel(m.state), "Zsh")
  assert.equal(getSelectProps(m.state, "input", ids, { name: "shell" }).value, "zsh")
})

test("select: SET_OPTIONS descarta valor inexistente", () => {
  const m = createSelect({ options, value: "zsh" })
  m.send({ type: "SET_OPTIONS", options: options.slice(0, 2) })
  assert.equal(m.state.value, undefined)
})

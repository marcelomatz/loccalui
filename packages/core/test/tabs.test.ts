import { test } from "node:test"
import assert from "node:assert/strict"
import { createTabs, getTabsProps, tabsKeyToEvent } from "../src/index.ts"

const tabs = [{ value: "a" }, { value: "b", disabled: true }, { value: "c" }]

test("tabs: valor inicial e SELECT ignora desabilitada", () => {
  const m = createTabs({ tabs })
  assert.equal(m.state.value, "a")
  m.send({ type: "SELECT", value: "b" })
  assert.equal(m.state.value, "a")
  m.send({ type: "SELECT", value: "c" })
  assert.equal(m.state.value, "c")
})

test("tabs: automatica ativa ao mover, circular e pula desabilitada", () => {
  const seen: string[] = []
  const m = createTabs({ tabs }, (v) => seen.push(v))
  m.send({ type: "MOVE", delta: 1 })
  assert.equal(m.state.value, "c")
  m.send({ type: "MOVE", delta: 1 })
  assert.equal(m.state.value, "a")
  m.send({ type: "LAST" })
  assert.equal(m.state.value, "c")
  m.send({ type: "FIRST" })
  assert.deepEqual(seen, ["c", "a", "c", "a"])
})

test("tabs: manual so ativa com ACTIVATE", () => {
  const m = createTabs({ tabs, activation: "manual" })
  m.send({ type: "MOVE", delta: 1 })
  assert.equal(m.state.focused, "c")
  assert.equal(m.state.value, "a")
  m.send({ type: "ACTIVATE" })
  assert.equal(m.state.value, "c")
})

test("tabs: teclas por orientacao e rtl", () => {
  const h = createTabs({ tabs }).state
  assert.deepEqual(tabsKeyToEvent(h, "ArrowRight"), { type: "MOVE", delta: 1 })
  assert.deepEqual(tabsKeyToEvent(h, "ArrowRight", true), { type: "MOVE", delta: -1 })
  assert.equal(tabsKeyToEvent(h, "ArrowDown"), null)
  const v = createTabs({ tabs, orientation: "vertical" }).state
  assert.deepEqual(tabsKeyToEvent(v, "ArrowDown"), { type: "MOVE", delta: 1 })
  assert.deepEqual(tabsKeyToEvent(v, "End"), { type: "LAST" })
})

test("tabs: props ARIA com roving tabindex e ligacao tab/painel", () => {
  const s = createTabs({ tabs, value: "c" }).state
  const t = getTabsProps(s, "tab", "x", "c")
  assert.equal(t.role, "tab")
  assert.equal(t["aria-selected"], "true")
  assert.equal(t.tabindex, 0)
  assert.equal(getTabsProps(s, "tab", "x", "a").tabindex, -1)
  const p = getTabsProps(s, "panel", "x", "c")
  assert.equal(p["aria-labelledby"], t.id)
  assert.equal(t["aria-controls"], p.id)
  assert.equal(getTabsProps(s, "panel", "x", "a").hidden, true)
  assert.equal(getTabsProps(s, "list", "x", undefined, "Abas")["aria-label"], "Abas")
})

test("tabs: SET_TABS reseleciona quando a ativa some", () => {
  const m = createTabs({ tabs, value: "c" })
  m.send({ type: "SET_TABS", tabs: [{ value: "a" }] })
  assert.equal(m.state.value, "a")
})

import { test } from "node:test"
import assert from "node:assert/strict"
import { createTabList, getTabListProps, tabListKeyToEvent, moveTab, activeAfterClose, normalizeItems, getStatusBarProps, formatItemValue, type TerminalTab } from "../src/index.ts"

const tabs: TerminalTab[] = [{ id: "1", title: "bash" }, { id: "2", title: "pwsh" }, { id: "3", title: "zsh", status: "exited" }]

test("tab-list: fechar ativa escolhe vizinha e dispara callbacks", () => {
  const log: string[] = []
  const m = createTabList({ tabs, activeId: "2" }, { onClose: (id) => log.push("close " + id), onSelect: (id) => log.push("select " + id) })
  m.send({ type: "CLOSE", id: "2" })
  assert.equal(m.state.activeId, "3")
  assert.deepEqual(log, ["close 2", "select 3"])
  m.send({ type: "CLOSE", id: "3" })
  m.send({ type: "CLOSE", id: "1" })
  assert.equal(m.state.activeId, undefined)
})

test("tab-list: setas circulam, Home/End, Alt+seta reordena, F2 renomeia, Delete fecha", () => {
  const m = createTabList({ tabs, activeId: "3" })
  m.send({ type: "MOVE", delta: 1 })
  assert.equal(m.state.activeId, "1")
  const s = m.state
  assert.deepEqual(tabListKeyToEvent(s, "F2"), { type: "RENAME_START", id: "1" })
  assert.deepEqual(tabListKeyToEvent(s, "ArrowRight", { alt: true }), { type: "REORDER_BY", id: "1", delta: 1 })
  assert.deepEqual(tabListKeyToEvent(s, "Delete"), { type: "CLOSE", id: "1" })
  assert.deepEqual(tabListKeyToEvent(s, "w", { ctrl: true }), { type: "CLOSE", id: "1" })
  assert.equal(tabListKeyToEvent({ ...s, editingId: "1" }, "ArrowRight"), null)
})

test("tab-list: renomear confirma, ignora vazio, cancela", () => {
  const log: string[] = []
  const m = createTabList({ tabs, activeId: "1" }, { onRename: (id, t) => log.push(id + ":" + t) })
  m.send({ type: "RENAME_START", id: "1" })
  m.send({ type: "RENAME_CHANGE", draft: "  build  " })
  m.send({ type: "RENAME_COMMIT" })
  assert.equal(m.state.tabs[0].title, "build")
  m.send({ type: "RENAME_START", id: "2" })
  m.send({ type: "RENAME_CHANGE", draft: "   " })
  m.send({ type: "RENAME_COMMIT" })
  assert.equal(m.state.tabs[1].title, "pwsh")
  m.send({ type: "RENAME_START", id: "2" })
  m.send({ type: "RENAME_CANCEL" })
  assert.deepEqual(log, ["1:build"])
})

test("tab-list: arrastar e soltar reordena e avisa", () => {
  let order: string[] = []
  const m = createTabList({ tabs }, { onReorder: (t) => (order = t.map((x) => x.id)) })
  m.send({ type: "DRAG_START", id: "1" })
  m.send({ type: "DRAG_OVER", id: "3" })
  m.send({ type: "DROP" })
  assert.deepEqual(order, ["2", "3", "1"])
  assert.equal(m.state.dragId, undefined)
  m.send({ type: "REORDER_BY", id: "1", delta: -1 })
  assert.deepEqual(m.state.tabs.map((t) => t.id), ["2", "1", "3"].length ? ["2", "1", "3"] : [])
})

test("tab-list: helpers identicos ao lib/tab-order", () => {
  assert.deepEqual(moveTab(tabs, "1", "1"), tabs)
  assert.equal(moveTab(tabs, "x", "1"), tabs)
  assert.deepEqual(activeAfterClose(["a", "b"], "a", "a"), "b")
  assert.equal(activeAfterClose(["a"], "a", "a"), null)
  assert.equal(activeAfterClose(["a", "b"], "b", "a"), "a")
})

test("tab-list: props ARIA e estado visual", () => {
  const m = createTabList({ tabs, activeId: "2" })
  m.send({ type: "DRAG_START", id: "1" })
  m.send({ type: "DRAG_OVER", id: "2" })
  const t = getTabListProps(m.state, "tab", "b", "2")
  assert.equal(t["aria-selected"], "true")
  assert.equal(t["data-over"], "true")
  assert.equal(getTabListProps(m.state, "tab", "b", "3")["data-status"], "exited")
  assert.equal(getTabListProps(m.state, "close", "b", "3", { close: "Fechar aba" })["aria-label"], "Fechar aba: zsh")
  assert.equal(getTabListProps(m.state, "new", "b", undefined, { new: "Nova aba" })["aria-label"], "Nova aba")
})

test("status-bar: divide por alinhamento, descarta ids duplicados, props", () => {
  const m = normalizeItems([
    { id: "git", value: "main" },
    { id: "git", value: "dup" },
    { id: "cols", value: 80, align: "end", tone: "warning" },
  ])
  assert.deepEqual(m.start.map((i) => i.value), ["main"])
  assert.equal(m.end.length, 1)
  assert.equal(getStatusBarProps("root", { labels: { statusBar: "Barra" } })["aria-label"], "Barra")
  assert.equal(getStatusBarProps("item", { item: m.end[0] })["data-tone"], "warning")
  assert.equal(getStatusBarProps("item", { item: m.start[0] })["data-tone"], undefined)
  assert.equal(getStatusBarProps("item", { item: { id: "x", value: 1, interactive: true } }).role, "button")
  assert.equal(formatItemValue(1234.5, "en-US"), "1,234.5")
})

test("tab-list: modo controlado devolve tabs e ativa ao pai depois dos callbacks", () => {
  const owned = { tabs, activeId: "1" as string | undefined }
  let closed = ""
  const m = createTabList({ ...owned }, { onClose: (id) => (closed = id), controlled: () => owned })
  m.send({ type: "CLOSE", id: "1" })
  assert.equal(closed, "1")
  assert.equal(m.state.tabs.length, 3, "pai ainda nao removeu")
  assert.equal(m.state.activeId, "1")
})

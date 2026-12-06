import { test } from "node:test"
import assert from "node:assert/strict"
import { createTree, getTreeGroupProps, getTreeItemProps, reduceTree } from "../src/index.ts"

test("tree: toggle, expand/collapse idempotentes e select move o foco", () => {
  const seen: string[] = []
  const m = createTree({}, { onSelect: (id) => seen.push(id) })
  m.send({ type: "TOGGLE", id: "a" })
  m.send({ type: "EXPAND", id: "a" })
  assert.deepEqual(m.state.expanded, ["a"])
  m.send({ type: "COLLAPSE", id: "a" })
  m.send({ type: "COLLAPSE", id: "a" })
  assert.deepEqual(m.state.expanded, [])
  m.send({ type: "SELECT", id: "b" })
  assert.equal(m.state.focused, "b")
  assert.deepEqual(seen, ["b"])
})
test("tree: atributos ARIA de ramo, folha e grupo; roving com fallback no primeiro", () => {
  const s = { expanded: ["a"], selected: "a", focused: null }
  const branch = getTreeItemProps(s, { id: "a", branch: true, level: 1, setsize: 2, posinset: 1, first: true })
  assert.equal(branch["aria-expanded"], "true")
  assert.equal(branch["aria-selected"], "true")
  assert.equal(branch.tabindex, 0)
  const leaf = getTreeItemProps(s, { id: "b", branch: false, level: 1, setsize: 2, posinset: 2 })
  assert.equal(leaf["aria-expanded"], undefined)
  assert.equal(leaf.tabindex, -1)
  assert.equal(getTreeItemProps({ ...s, focused: "b" }, { id: "b", branch: false, level: 1, setsize: 2, posinset: 2 }).tabindex, 0)
  assert.equal(getTreeGroupProps(s, "a").hidden, undefined)
  assert.equal(getTreeGroupProps({ ...s, expanded: [] }, "a").hidden, true)
  assert.equal(reduceTree(s, { type: "SET_EXPANDED", ids: [] }).expanded.length, 0)
})

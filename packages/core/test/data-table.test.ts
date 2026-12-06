import { test } from "node:test"
import assert from "node:assert/strict"
import { allState, createDataTable, dataTableOrder, getDataTableProps, nextSort, selectRange, sortRows } from "../src/index.ts"

const rows = [{ id: "a", n: "b10", s: 3 }, { id: "b", n: "b2", s: null }, { id: "c", n: "a1", s: 1 }]
const columns = [{ key: "n", header: "Nome", sortable: true }, { key: "s", header: "Tam", sortable: true }]

test("data-table: ciclo de ordenacao e vazios por ultimo", () => {
  assert.deepEqual(nextSort(null, "n"), { key: "n", dir: "asc" })
  assert.equal(nextSort({ key: "n", dir: "desc" }, "n"), null)
  const t = createDataTable({ rows, columns })
  t.send({ type: "SORT", key: "n" })
  assert.deepEqual(dataTableOrder(t.state), ["c", "b", "a"])
  t.send({ type: "SORT", key: "s" })
  t.send({ type: "SORT", key: "s" })
  assert.deepEqual(dataTableOrder(t.state), ["a", "c", "b"])
  assert.equal(sortRows(rows, null, () => 0).length, 3)
  assert.equal(getDataTableProps(t.state, "th", { column: columns[1] })["aria-sort"], "descending")
})
test("data-table: selecao, intervalo, todos e callbacks", () => {
  const seen: string[][] = []
  const t = createDataTable({ rows, columns, selectable: true }, { onSelectedChange: (s) => seen.push([...s]) })
  t.send({ type: "TOGGLE", id: "a", range: false })
  t.send({ type: "TOGGLE", id: "c", range: true })
  assert.deepEqual([...t.state.selected].sort(), ["a", "b", "c"])
  assert.equal(allState(["a", "b", "c"], t.state.selected), "all")
  t.send({ type: "TOGGLE_ALL" })
  assert.equal(t.state.selected.size, 0)
  assert.equal(seen.length, 3)
  assert.deepEqual([...selectRange(["a", "b", "c"], new Set(), "c", "a")].sort(), ["a", "b", "c"])
  const off = createDataTable({ rows, columns })
  off.send({ type: "TOGGLE", id: "a", range: false })
  assert.equal(off.state.selected.size, 0)
})

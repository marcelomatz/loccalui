// Testes dos modulos puros dos componentes desktop (tabela, log, campo numerico).
// Rodar com: node --test lib/components.test.ts
import { test } from "node:test"
import assert from "node:assert/strict"

import { allState, nextSort, selectRange, sortRows, toggleSelected } from "./table-sort.ts"
import { capLines, countByLevel, filterLogs, splitHighlight, type LogLine } from "./log-filter.ts"
import { clamp, formatNumber, parseNumber, stepValue } from "./number-field.ts"

test("table-sort: ciclo de ordenacao", () => {
  assert.deepEqual(nextSort(null, "a"), { key: "a", dir: "asc" })
  assert.deepEqual(nextSort({ key: "a", dir: "asc" }, "a"), { key: "a", dir: "desc" })
  assert.equal(nextSort({ key: "a", dir: "desc" }, "a"), null)
  assert.deepEqual(nextSort({ key: "a", dir: "desc" }, "b"), { key: "b", dir: "asc" })
})

test("table-sort: ordena numeros, texto natural, vazios por ultimo e e estavel", () => {
  type R = { id: number; n: number | null; s: string }
  const rows: R[] = [
    { id: 1, n: 10, s: "item 10" },
    { id: 2, n: null, s: "item 2" },
    { id: 3, n: 2, s: "item 1" },
    { id: 4, n: 10, s: "Item 3" },
  ]
  const get = (r: R, k: string) => (r as Record<string, unknown>)[k]
  assert.deepEqual(sortRows(rows, { key: "n", dir: "asc" }, get).map((r) => r.id), [3, 1, 4, 2])
  assert.deepEqual(sortRows(rows, { key: "n", dir: "desc" }, get).map((r) => r.id), [1, 4, 3, 2], "vazio continua por ultimo e empate preserva ordem")
  assert.deepEqual(sortRows(rows, { key: "s", dir: "asc" }, get).map((r) => r.id), [3, 2, 4, 1], "ordem natural: 1, 2, 3, 10")
  assert.deepEqual(sortRows(rows, null, get).map((r) => r.id), [1, 2, 3, 4])
  assert.deepEqual(rows.map((r) => r.id), [1, 2, 3, 4], "nao muta a entrada")
})

test("table-sort: selecao", () => {
  const s = toggleSelected(new Set(["a"]), "b")
  assert.deepEqual([...s].sort(), ["a", "b"])
  assert.deepEqual([...toggleSelected(s, "a")], ["b"])
  const order = ["a", "b", "c", "d", "e"]
  assert.deepEqual([...selectRange(order, new Set(), "d", "b")].sort(), ["b", "c", "d"])
  assert.deepEqual([...selectRange(order, new Set(["a"]), "x", "b")], ["a"], "id desconhecido nao altera")
  assert.equal(allState(order, new Set()), "none")
  assert.equal(allState(order, new Set(["a"])), "some")
  assert.equal(allState(order, new Set(order)), "all")
  assert.equal(allState([], new Set()), "none")
})

test("log-filter: nivel, busca em mensagem e origem", () => {
  const lines: LogLine[] = [
    { id: 1, level: "info", message: "Servidor iniciado", source: "http" },
    { id: 2, level: "error", message: "Falha ao conectar", source: "ollama" },
    { id: 3, level: "debug", message: "tick" },
    { id: 4, level: "warn", message: "Latencia alta em OLLAMA" },
  ]
  const all = new Set(["debug", "info", "warn", "error"] as const)
  assert.equal(filterLogs(lines, { levels: all, query: "" }).length, 4)
  assert.deepEqual(filterLogs(lines, { levels: new Set(["error"]), query: "" }).map((l) => l.id), [2])
  assert.deepEqual(filterLogs(lines, { levels: all, query: "ollama" }).map((l) => l.id), [2, 4], "busca sem diferenciar caixa, na origem e na mensagem")
  assert.deepEqual(filterLogs(lines, { levels: all, query: "  " }).length, 4)
  assert.deepEqual(countByLevel(lines), { debug: 1, info: 1, warn: 1, error: 1 })
})

test("log-filter: capLines e splitHighlight", () => {
  assert.deepEqual(capLines([1, 2, 3, 4, 5], 3), [3, 4, 5])
  assert.deepEqual(capLines([1, 2], 3), [1, 2])
  assert.deepEqual(splitHighlight("Falha ao conectar", "AO"), [
    { text: "Falha ", match: false },
    { text: "ao", match: true },
    { text: " conectar", match: false },
  ])
  assert.deepEqual(splitHighlight("abc", ""), [{ text: "abc", match: false }])
  assert.deepEqual(splitHighlight("aaa", "a").filter((p) => p.match).length, 3)
})

test("number-field: passos sem erro de ponto flutuante e com limites", () => {
  assert.equal(stepValue(0.1, 1, { step: 0.2 }), 0.3)
  assert.equal(stepValue(5, 1, { max: 5 }), 5)
  assert.equal(stepValue(0, -1, { min: 0 }), 0)
  assert.equal(stepValue(10, 1, { step: 1 }, 10), 20, "Shift multiplica o passo")
  assert.equal(clamp(15, { min: 0, max: 10 }), 10)
})

test("number-field: interpreta virgula decimal e invalidos", () => {
  assert.equal(parseNumber("1,5"), 1.5)
  assert.equal(parseNumber(" -2 "), -2)
  assert.equal(parseNumber(""), null)
  assert.equal(parseNumber("-"), null)
  assert.equal(parseNumber("abc"), null)
  assert.equal(formatNumber(1.5), "1,5")
  assert.equal(formatNumber(2, 2), "2,00")
  assert.equal(formatNumber(null), "")
})

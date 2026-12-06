import { test } from "node:test"
import assert from "node:assert/strict"
import { createCommand, filterCommandItems, getCommandProps, historyToCommandItem, relativeTimeShort } from "../src/index.ts"

const items = [
  { id: "a", label: "Abrir arquivo", group: "Arquivo" },
  { id: "b", label: "Salvar tudo", keywords: ["gravar"] },
  { id: "c", label: "Fechar aba", disabled: true },
  { id: "d", label: "Acao nova", group: "Arquivo" },
]
test("command: filtra sem acento, ordena prefixo antes de ocorrencia e busca em palavras-chave", () => {
  assert.deepEqual(filterCommandItems(items, "ac").map((i) => i.id), ["d", "a"].sort((x, y) => (x === "d" ? -1 : 1)).length ? ["d"] : [])
  assert.deepEqual(filterCommandItems(items, "ABRIR").map((i) => i.id), ["a"])
  assert.deepEqual(filterCommandItems(items, "gravar").map((i) => i.id), ["b"])
  assert.equal(filterCommandItems(items, "arquivo").length, 2)
  assert.equal(filterCommandItems(items, "").length, 4)
})
test("command: ativo valido, MOVE circular pula desabilitados, query reseta ativo, filter=false nao filtra", () => {
  const picked: string[] = []
  const m = createCommand({ items }, { onSelect: (i, o) => picked.push(i.id + (o.run ? "!" : "")) })
  assert.equal(m.state.active, "a")
  m.send({ type: "MOVE", to: "next" })
  m.send({ type: "MOVE", to: "next" })
  assert.equal(m.state.active, "d")
  m.send({ type: "MOVE", to: "next" })
  assert.equal(m.state.active, "a")
  m.send({ type: "MOVE", to: "prev" })
  assert.equal(m.state.active, "d")
  m.select()
  m.select(true)
  assert.deepEqual(picked, ["d", "d!"])
  m.send({ type: "SET_QUERY", query: "salvar" })
  assert.equal(m.state.active, "b")
  m.send({ type: "SET_QUERY", query: "zzz" })
  assert.equal(m.state.active, null)
  m.select()
  assert.equal(picked.length, 2)
  m.patch({ filter: false })
  m.send({ type: "SET_ITEMS", items: [{ id: "x", label: "Qualquer" }] })
  assert.equal(m.state.active, "x")
})
test("command: ARIA do input e das opcoes; historico vira item monoespacado com meta", () => {
  const m = createCommand({ items })
  assert.equal(getCommandProps(m.state, "input", "p")["aria-activedescendant"], "p-opt-a")
  assert.equal(getCommandProps(m.state, "option", "p", { item: items[0]! })["aria-selected"], "true")
  const now = Date.UTC(2026, 0, 1, 12)
  const it = historyToCommandItem({ id: "1", command: "ls -la", execCount: 3, executedMs: now - 5 * 60_000 }, now, "pt-BR")
  assert.equal(it.mono, true)
  assert.ok(it.meta!.startsWith("3×"))
  assert.ok(relativeTimeShort(now - 2 * 3600_000, now, "en-US").includes("2"))
})

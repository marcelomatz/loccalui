import { test } from "node:test"
import assert from "node:assert/strict"
import { backspaceEdit, enterEdit, indentUnit, tabEdit, type Edit } from "./indent.ts"

const apply = (t: string, e: Edit) => t.slice(0, e.from) + e.text + t.slice(e.to)

test("indentUnit: Go usa tab; detecta 4 espacos, tabs e padrao 2", () => {
  assert.equal(indentUnit("main.go", ""), "\t")
  assert.equal(indentUnit("a.py", "def f():\n    x\n    if y:\n        z\n"), "    ")
  assert.equal(indentUnit("a.js", "a {\n\tb\n\tc\n}"), "\t")
  assert.equal(indentUnit("a.js", "x"), "  ")
})

test("Tab sem selecao alinha na proxima coluna", () => {
  const e = tabEdit("ab", 2, 2, false, "  ")
  assert.equal(apply("ab", e), "ab  ")
  assert.equal(apply("abc", tabEdit("abc", 3, 3, false, "  ")), "abc ")
})

test("Tab e Shift+Tab em varias linhas", () => {
  const t = "a\n  b\n\nc"
  const e = tabEdit(t, 0, t.length, false, "  ")
  assert.equal(apply(t, e), "  a\n    b\n\n  c")
  const back = tabEdit(apply(t, e), e.selStart, e.selEnd, true, "  ")
  assert.equal(apply(apply(t, e), back), t)
})

test("Shift+Tab remove da linha atual e Tab com selecao parcial indenta a linha", () => {
  assert.equal(apply("    x", tabEdit("    x", 5, 5, true, "  ")), "  x")
  assert.equal(apply("\tx", tabEdit("\tx", 2, 2, true, "\t")), "x")
  assert.equal(apply("hello", tabEdit("hello", 1, 3, false, "  ")), "  hello")
})

test("selecao que termina no inicio de linha nao inclui a ultima linha", () => {
  const t = "a\nb\n"
  assert.equal(apply(t, tabEdit(t, 0, 2, false, "  ")), "  a\nb\n")
})

test("Enter mantem a identacao e aumenta depois de abrir bloco", () => {
  assert.equal(apply("  foo", enterEdit("  foo", 5, 5, "  ")), "  foo\n  ")
  assert.equal(apply("  if (x) {", enterEdit("  if (x) {", 10, 10, "  ")), "  if (x) {\n    ")
  const t = "f() {}"
  const e = enterEdit(t, 5, 5, "  ")
  assert.equal(apply(t, e), "f() {\n  \n}")
  assert.equal(e.selStart, 8)
})

test("Enter em HTML: abre nivel depois de tag, nao depois de void", () => {
  assert.equal(apply("<div>", enterEdit("<div>", 5, 5, "  ")), "<div>\n  ")
  assert.equal(apply("<br>", enterEdit("<br>", 4, 4, "  ")), "<br>\n")
  const t = "<ul></ul>"
  assert.equal(apply(t, enterEdit(t, 4, 4, "  ")), "<ul>\n  \n</ul>")
})

test("Backspace apaga um nivel de identacao", () => {
  const e = backspaceEdit("      ", 6, 6, "    ")!
  assert.equal(apply("      ", e), "    ")
  assert.equal(backspaceEdit("a ", 2, 2, "  "), null)
  assert.equal(backspaceEdit("  ", 2, 2, "\t"), null)
  assert.equal(backspaceEdit(" ", 1, 1, "  "), null)
})

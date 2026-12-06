// Garante que cada modelo usa apenas componentes do Loccal UI (copiar e colar compila).
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

import { analyzeImports, templates } from "./templates.ts"

test("modelos: slugs unicos e arquivos existem", () => {
  assert.equal(new Set(templates.map((t) => t.slug)).size, templates.length)
  for (const t of templates) readFileSync(`components/templates/${t.file}.tsx`, "utf8")
})

test("modelos: so importam ui, blocks, utils e recharts", () => {
  for (const t of templates) {
    const u = analyzeImports(readFileSync(`components/templates/${t.file}.tsx`, "utf8"))
    assert.deepEqual(u.unknown, [], t.slug)
    assert.deepEqual(u.other.filter((m) => m !== "recharts"), [], t.slug)
  }
})

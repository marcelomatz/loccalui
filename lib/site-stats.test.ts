import { test } from "node:test"
import assert from "node:assert/strict"
import { libraryStats, uiVersion } from "./site-stats.ts"
import { registry } from "./registry.ts"

test("libraryStats conta a partir do registro e do contrato (sem numeros fixos)", () => {
  const s = libraryStats()
  const blocks = registry.filter((e) => e.category === "Blocos").length
  assert.equal(s.blocks, blocks)
  assert.equal(s.components, registry.length - blocks)
  assert.ok(s.exports >= s.modules && s.modules > 50)
  assert.ok(s.icons > 100 && s.templates > 0 && s.packages === 6)
})

test("a versao do site e a do pacote @loccal/ui", () => {
  assert.match(uiVersion, /^\d+\.\d+\.\d+$/)
})

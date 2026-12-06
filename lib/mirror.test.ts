import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const read = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n")

// lib/ e core/ guardam o mesmo codigo para o React (@loccal/ui) e para o vanilla (@loccal/core): nao podem divergir.
test("lib/file-icons.ts e lib/syntax.ts espelham o core", () => {
  assert.equal(read("lib/file-icons.ts"), read("packages/core/src/file-icons.ts"))
  assert.equal(read("lib/syntax.ts"), read("packages/core/src/highlight.ts"))
})

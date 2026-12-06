// Testes de governanca e cobertura do design system: indice, paginas, status e auditoria em dia.
import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { execFileSync } from "node:child_process"

import { foundations, guides } from "./foundations.ts"
import { patternCopy } from "./patterns-copy.ts"
import { LOCALES } from "./i18n-core.ts"

const root = path.resolve(import.meta.dirname, "..")
const exists = (f: string) => fs.existsSync(path.join(root, f))

test("fundamentos: cada item do indice tem pagina", () => {
  for (const f of foundations) assert.ok(exists(`app/docs/foundations/${f.slug}/page.tsx`), f.slug)
  assert.ok(exists("app/docs/foundations/page.tsx"))
  const ids = foundations.map((f) => f.slug)
  assert.equal(new Set(ids).size, ids.length)
})

test("guias: cada guia tem pagina", () => {
  for (const g of guides) assert.ok(exists(`app${g.href}/page.tsx`), g.href)
})

test("padroes: textos completos nos tres idiomas, sem emojis", () => {
  const flat = (o: unknown): string[] =>
    typeof o === "string" ? [o] : typeof o === "function" ? [String((o as (x: never) => string)(1 as never)), String((o as (x: never) => string)("x" as never))] : Array.isArray(o) ? o.flatMap(flat) : o && typeof o === "object" ? Object.values(o).flatMap(flat) : []
  const emoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u
  const sizes = LOCALES.map((l) => flat(patternCopy[l.id]).length)
  assert.equal(new Set(sizes).size, 1, "mesmo numero de textos em todos os idiomas")
  for (const l of LOCALES) for (const s of flat(patternCopy[l.id])) { assert.ok(s.trim().length > 0); assert.doesNotMatch(s, emoji) }
})

test("governanca: status derivado e valido para todo componente do registro", async () => {
  const { statusOf, checklistOf, auditedSlugs, auditSummary } = await import("./component-status.ts")
  const { registry } = await import("./registry.ts")
  const known = new Set(auditedSlugs())
  for (const e of registry) {
    assert.ok(known.has(e.slug), `${e.slug} ausente da auditoria: rode npm run audit:components`)
    assert.ok(["stable", "beta", "experimental"].includes(statusOf(e.slug)))
    assert.equal(Object.keys(checklistOf(e.slug)).length, 8)
  }
  const s = auditSummary()
  assert.equal(s.stable + s.beta + s.experimental, s.total)
})

test("auditoria de componentes esta em dia (npm run audit:components)", () => {
  execFileSync(process.execPath, [path.join(root, "scripts/audit-components.mjs"), "--check"], { stdio: "pipe" })
})

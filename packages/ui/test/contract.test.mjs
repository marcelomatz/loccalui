// Testes de contrato: o pacote publicado precisa refletir exatamente a API versionada.
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { diff, extractApi } from "../scripts/contract.mjs"
import { listSources, pkgDir, rewriteSpecifiers } from "../scripts/build.mjs"

const pkg = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8"))
const snap = JSON.parse(readFileSync(join(pkgDir, "contract/api.json"), "utf8"))

test("API publica atual bate com contract/api.json", () => {
  const strip = (api) => JSON.parse(JSON.stringify(api, (k, v) => (k === "since" ? undefined : v)))
  const { breaking, additive } = diff(strip(snap.modules), strip(extractApi()))
  assert.deepEqual([...breaking, ...additive], [], "rode `pnpm contract:update` (quebra exige changeset major)")
})

test("diff classifica quebra e adicao", () => {
  const base = { b: { exports: { Button: { kind: "function", props: { variant: { type: '"a" | "b"', optional: true } } } } } }
  const clone = () => JSON.parse(JSON.stringify(base))
  const removed = clone(); delete removed.b.exports.Button.props.variant
  assert.equal(diff(base, removed).breaking.length, 1)
  const narrowed = clone(); narrowed.b.exports.Button.props.variant.type = '"a"'
  assert.equal(diff(base, narrowed).breaking.length, 1)
  const required = clone(); required.b.exports.Button.props.variant.optional = false
  assert.equal(diff(base, required).breaking.length, 1)
  const widened = clone(); widened.b.exports.Button.props.variant.type = '"a" | "b" | "c"'
  const d = diff(base, widened); assert.equal(d.breaking.length, 0); assert.equal(d.additive.length, 1)
  const reordered = clone(); reordered.b.exports.Button.props.variant.type = '"b" | "a"'
  assert.deepEqual(diff(base, reordered), { breaking: [], additive: [] })
  const added = clone(); added.b.exports.Button.props.size = { type: "string", optional: true }; added.c = { exports: {} }
  assert.equal(diff(base, added).additive.length, 2)
  assert.equal(diff(base, {}).breaking.length, 1)
})

test("exports do package.json cobrem todos os modulos e apontam para arquivos do dist", () => {
  const keys = Object.keys(pkg.exports)
  for (const rel of listSources()) {
    const mod = rel.replace(/\.tsx?$/, "")
    const key = rel.startsWith("components/ui/") ? `./${mod.slice(14)}` : `./${mod}`
    assert.ok(keys.includes(key), `export ausente: ${key}`)
  }
  assert.ok(keys.includes("./styles.css"))
})

test("reescrita de imports @/ e relativos", () => {
  assert.equal(rewriteSpecifiers('import { cn } from "@/lib/utils"', "components/ui/button.tsx"), 'import { cn } from "../../lib/utils.js"')
  assert.equal(rewriteSpecifiers('import { x } from "@/components/ui/button"', "components/ui/dialog.tsx"), 'import { x } from "./button.js"')
  assert.equal(rewriteSpecifiers('export * from "./i18n-core"', "lib/i18n.tsx"), 'export * from "./i18n-core.js"')
  assert.equal(rewriteSpecifiers('import "react"', "lib/a.ts"), 'import "react"')
})

test("metadados do pacote: sem barrel acidental, sideEffects e peers", () => {
  assert.deepEqual(pkg.sideEffects, ["**/*.css"])
  assert.equal(pkg.type, "module")
  for (const p of ["react", "@base-ui/react", "tailwindcss"]) assert.ok(pkg.peerDependencies[p], `peer ausente: ${p}`)
})

import { buildWcContract } from "../scripts/wc-contract.mjs"
import { readFileSync as readWc } from "node:fs"
test("contrato da camada vanilla (contract/wc.json) esta em dia e cada elemento esta definido", async () => {
  const onDisk = JSON.parse(readWc(new URL("../contract/wc.json", import.meta.url), "utf8"))
  assert.deepEqual(onDisk, buildWcContract())
  assert.ok(Object.keys(onDisk.components).length >= 28)
})

import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { registry } from "./registry.ts"
import { supportRows, supportOf, targets } from "./support.ts"
import { CSS_FEATURES } from "./css-features.ts"
import { buildMatrix } from "../scripts/gen-support-matrix.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const exists = (f: string) => fs.existsSync(path.join(root, f))
const snippetDirs = fs.readdirSync(path.join(root, "packages/examples/snippets"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)

test("matriz de suporte: lib/support-matrix.json esta em dia (rode `npm run matrix`)", () => {
  const onDisk = JSON.parse(fs.readFileSync(path.join(root, "lib/support-matrix.json"), "utf8"))
  assert.deepEqual(onDisk, buildMatrix())
})

test("matriz: uma linha por componente do registro, nenhuma sobrando", () => {
  assert.deepEqual(Object.keys(supportRows).sort(), registry.map((e) => e.slug).sort())
  for (const e of registry) assert.ok(supportOf(e.slug), e.slug)
})

test("matriz: so usa os 3 niveis e os 7 alvos", () => {
  assert.equal(targets.length, 7)
  for (const row of Object.values(supportRows)) for (const t of targets) assert.ok(["full", "partial", "absent"].includes(row[t.id]), t.id)
})

test("matriz: suporte vanilla/Vue/Svelte/Angular e CSS 'suportado' tem exemplo testado; 'ausente' nao finge ter", () => {
  for (const [slug, row] of Object.entries(supportRows)) {
    const has = snippetDirs.includes(slug)
    for (const t of ["vanilla", "vue", "svelte", "angular"] as const) {
      assert.equal(row[t] === "full", has && !row.note, `${slug}/${t}: exemplo ${has ? "existe" : "nao existe"} mas nivel e ${row[t]}`)
    }
    assert.equal(row.css !== "absent", has, `${slug}/css`)
  }
})

test("matriz: cada componente vanilla existe nos pacotes (custom element, React, Vue, Svelte, Angular, exemplos)", async () => {
  const { WC_FILE } = await import("../packages/ui/scripts/wc-exports.mjs")
  const pascal = (s: string) => s.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("")
  const idx = (pkg: string) => fs.readFileSync(path.join(root, `packages/${pkg}/src/index.ts`), "utf8")
  const [react, vue, angular] = [idx("react"), idx("vue"), idx("angular")]
  const svelte = idx("svelte")
  for (const slug of snippetDirs) {
    assert.ok(exists(`packages/ui/wc/src/${WC_FILE[slug] ?? slug}.ts`), `wc ${slug}`)
    for (const f of ["html.html", "css.html", "vue.vue", "svelte.svelte", "angular.ts"]) assert.ok(exists(`packages/examples/snippets/${slug}/${f}`), `${slug}/${f}`)
    const name = slug === "terminal-tabs" ? "TerminalTabs" : pascal(slug)
    const word = (src: string, n: string) => new RegExp("(^|[^A-Za-z0-9])" + n + "([^A-Za-z0-9]|$)").test(src)
    assert.ok(word(react, name), `react exporta ${name}`)
    assert.ok(word(vue, name), `vue exporta ${name}`)
    assert.ok(word(svelte, name), `svelte exporta ${name}`)
    assert.ok(word(angular, `Loccal${name}Component`), `angular exporta Loccal${name}Component`)
  }
})

test("matriz: React 'suportado' significa estar no contrato publicado do pacote", () => {
  const contract = JSON.parse(fs.readFileSync(path.join(root, "packages/ui/contract/api.json"), "utf8")).modules
  for (const [slug, row] of Object.entries(supportRows)) assert.equal(row.react === "full", slug in contract, slug)
})

test("recursos de CSS: todo recurso detectado esta catalogado com navegadores minimos", () => {
  for (const row of Object.values(supportRows)) for (const k of row.features) assert.ok(CSS_FEATURES[k], k)
  for (const f of Object.values(CSS_FEATURES)) assert.ok(f.min.chrome > 0 && f.label)
})

// Matriz de suporte componente x alvo, derivada de fatos do repositorio (sem edicao manual).
// Gera lib/support-matrix.json. Uso: node scripts/gen-support-matrix.mjs [--check]
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const read = (f) => (fs.existsSync(path.join(root, f)) ? fs.readFileSync(path.join(root, f), "utf8") : null)
const { registry } = await import(pathToFileURL(path.join(root, "lib/registry.ts")).href)
const { WC_COMPONENTS, WC_PARTIAL, WC_CSS_STATIC } = await import(pathToFileURL(path.join(root, "packages/ui/scripts/wc-exports.mjs")).href)
const { CSS_FEATURES } = await import(pathToFileURL(path.join(root, "lib/css-features.ts")).href)
const contract = JSON.parse(read("packages/ui/contract/api.json")).modules

export const TARGETS = ["vanilla", "css", "react", "next", "vue", "svelte", "angular"]

// Quais slugs cada adaptador cobre: derivado dos exports de cada pacote (todos os nomes de cada `export { ... }`).
// Um nome Pascal vira slug kebab; so o componente raiz conta (partes como CardHeader nao viram slug).
const kebab = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
const namesOf = (file, re) => {
  const out = new Set()
  for (const m of (read(file) ?? "").matchAll(re)) for (const part of m[1].split(",")) {
    const n = part.trim().replace(/^default as /, "")
    if (/^[A-Z][A-Za-z0-9]*$/.test(n) && !n.endsWith("Props") && !n.startsWith("LOCCAL")) out.add(n)
  }
  return out
}
const stripNg = (n) => n.replace(/^Loccal/, "").replace(/Component$/, "")
const slugsOf = (names) => {
  const reg = new Set(registry.map((e) => e.slug))
  const out = new Set()
  for (const n of names) {
    const k = kebab(n)
    if (reg.has(k)) out.add(k)
    else {
      // parte: o maior prefixo que e slug (card-header -> card); so conta se o raiz tambem for exportado
      const parts = k.split("-")
      for (let i = parts.length - 1; i > 0; i--) if (reg.has(parts.slice(0, i).join("-"))) break
    }
  }
  return out
}
const adapters = {
  react: namesOf("packages/react/src/index.ts", /export {([^}]*)}/g),
  vue: namesOf("packages/vue/src/index.ts", /export {([^}]*)}/g),
  svelte: namesOf("packages/svelte/src/index.ts", /export {([^}]*)}/g),
  angular: new Set([...namesOf("packages/angular/src/index.ts", /export {([^}]*)}/g)].map(stripNg)),
}
const cover = { vue: slugsOf(adapters.vue), svelte: slugsOf(adapters.svelte), angular: slugsOf(adapters.angular) }
const wc = new Set(WC_COMPONENTS)

// CSS puro: o que o wc.css estiliza sem JS. Botao e barra de status funcionam com markup estatico; o resto precisa do comportamento.
const cssStatic = new Set(["button", "status-bar", ...WC_CSS_STATIC])

export function buildMatrix() {
  const components = {}
  for (const e of registry) {
    const src = read(e.source ?? `components/ui/${e.slug}.tsx`) ?? ""
    const inContract = e.slug in contract
    const features = Object.entries(CSS_FEATURES).filter(([, f]) => f.re.test(src)).map(([k]) => k)
    const client = /^\s*["']use client["']/m.test(src)
    const hasWc = wc.has(e.slug)
    const partial = WC_PARTIAL[e.slug]
    const row = {
      vanilla: partial ? "partial" : hasWc ? "full" : "absent",
      css: cssStatic.has(e.slug) ? "full" : hasWc ? "partial" : "absent",
      react: inContract ? "full" : "partial",
      next: inContract ? "full" : "partial",
      vue: partial ? "partial" : cover.vue.has(e.slug) ? "full" : "absent",
      svelte: partial ? "partial" : cover.svelte.has(e.slug) ? "full" : "absent",
      angular: partial ? "partial" : cover.angular.has(e.slug) ? "full" : "absent",
      client,
      features,
      ...(partial ? { note: partial } : {}),
    }
    components[e.slug] = row
  }
  const summary = {}
  for (const t of TARGETS) {
    summary[t] = { full: 0, partial: 0, absent: 0 }
    for (const c of Object.values(components)) summary[t][c[t]]++
  }
  return { total: registry.length, targets: TARGETS, summary, components }
}

export const MATRIX_FILE = path.join(root, "lib/support-matrix.json")
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const json = JSON.stringify(buildMatrix(), null, 2) + "\n"
  if (process.argv.includes("--check")) {
    const cur = fs.existsSync(MATRIX_FILE) ? fs.readFileSync(MATRIX_FILE, "utf8").replace(/\r\n/g, "\n") : ""
    if (cur !== json) {
      console.error("lib/support-matrix.json desatualizado: rode `npm run matrix`.")
      process.exit(1)
    }
    console.log("matriz de suporte em dia")
  } else {
    fs.writeFileSync(MATRIX_FILE, json.replace(/\n/g, "\r\n"))
    console.log("matriz gerada:", JSON.stringify(buildMatrix().summary))
  }
}

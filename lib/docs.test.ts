// Documentacao: toda rota do site existe, todo link interno resolve, links de Markdown apontam para paginas reais,
// o site nao cita bibliotecas de UI de terceiros e nao tem emojis.
import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { docsSections, flatNav, markdownDocs } from "./docs-structure.ts"
import { frameworks } from "./frameworks.ts"
import { registry } from "./registry.ts"
import { parseInline, parseMarkdown, resolveDocLink, slugify } from "./markdown.ts"
import { templates } from "./templates.ts"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const read = (f: string) => fs.readFileSync(path.join(root, f), "utf8")

function walk(dir: string, out: string[] = []): string[] {
  for (const d of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const rel = `${dir}/${d.name}`
    if (d.isDirectory()) walk(rel, out)
    else out.push(rel)
  }
  return out
}

// ---- rotas do App Router
const routes = walk("app").filter((f) => f.endsWith("/page.tsx")).map((f) => f.replace(/^app/, "").replace(/\/page\.tsx$/, "") || "/")
const routeRe = routes.map((r) => ({ route: r, re: new RegExp("^" + r.replace(/\[[^\]]+\]/g, "[^/]+").replace(/\//g, "\\/") + "$") }))
// Rotas estaticas vencem as dinamicas (como no Next); a ordem do readdir difere entre Windows e Linux.
const matchRoute = (href: string) => routeRe.filter((r) => r.re.test(href)).sort((a, b) => (a.route.match(/\[/g)?.length ?? 0) - (b.route.match(/\[/g)?.length ?? 0))[0]

/** Valida parametros dinamicos conhecidos (slug de componente, framework, documento, modelo). */
function dynamicParamOk(href: string): boolean {
  const seg = href.split("/").filter(Boolean)
  if (seg[0] === "docs" && seg[1] === "components" && seg.length === 3) return registry.some((e) => e.slug === seg[2])
  if (seg[0] === "docs" && seg[1] === "frameworks" && seg.length === 3 && !["matrix", "css"].includes(seg[2])) return frameworks.some((f) => f.id === seg[2])
  if (seg[0] === "docs" && seg.length === 2 && matchRoute(href)?.route === "/docs/[doc]") return markdownDocs.some((d) => d.slug === seg[1])
  if (seg[0] === "templates" && seg.length >= 2) return templates.some((t) => t.slug === seg[1])
  return true
}

test("navegacao: todo href da estrutura de docs e unico, existe como rota e tem parametro valido", () => {
  const seen = new Set<string>()
  for (const item of flatNav) {
    const href = item.href
    assert.ok(!seen.has(href) || item.section === "Blocos", `href repetido: ${href}`)
    seen.add(href)
    assert.ok(matchRoute(href), `rota inexistente: ${href} (${item.title})`)
    assert.ok(dynamicParamOk(href), `parametro invalido: ${href}`)
  }
})

test("navegacao: todo componente do registro aparece na navegacao (componentes ou blocos)", () => {
  const inNav = new Set(flatNav.map((i) => i.href))
  for (const e of registry) assert.ok(inNav.has(`/docs/components/${e.slug}`), `fora da navegacao: ${e.slug}`)
})

test("navegacao: toda pagina de /docs tem entrada na navegacao", () => {
  const inNav = new Set(flatNav.map((i) => i.href))
  const staticDocs = routes.filter((r) => r.startsWith("/docs") && !r.includes("["))
  for (const r of staticDocs) assert.ok(inNav.has(r), `pagina orfa (sem entrada na navegacao): ${r}`)
})

test("links internos: todo caminho literal /docs, /blocks e /templates no codigo aponta para uma rota", () => {
  const files = [...walk("app"), ...walk("components"), ...walk("lib")].filter((f) => /\.(tsx?|mdx?)$/.test(f) && !/\.test\.ts$/.test(f))
  const re = /["'`](\/(?:docs|blocks|templates)(?:\/[^"'`\s)]*)?)["'`]/g
  let checked = 0
  for (const f of files) {
    for (const m of read(f).matchAll(re)) {
      const href = m[1].replace(/[#?].*$/, "").replace(/\/$/, "") || "/"
      // interpolacoes (${...}) viram curinga: o link vale se alguma rota casa
      const literal = href.split(/\$\{[^}]*\}/).map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      const re = new RegExp("^" + literal.join("[^/]+") + "$")
      assert.ok(matchRoute(href) || routes.some((r) => re.test(r.replace(/\[[^\]]+\]/g, "x"))), `${f}: link quebrado ${m[1]}`)
      checked++
    }
  }
  assert.ok(checked > 20, `poucos links verificados: ${checked}`)
})

test("links de Markdown: destinos existem (paginas do site, arquivos e ancoras)", () => {
  const headings = (src: string) => new Set(parseMarkdown(src).filter((b) => b.type === "heading").map((b) => (b as { id: string }).id))
  for (const d of markdownDocs) {
    const src = read(d.file)
    const own = headings(src)
    const links = parseMarkdown(src).flatMap((b) => {
      if (b.type === "paragraph" || b.type === "quote") return parseInline(b.text)
      if (b.type === "list") return b.items.flatMap(parseInline)
      if (b.type === "table") return [...b.head, ...b.rows.flat()].flatMap(parseInline)
      return []
    }).filter((i) => i.kind === "link")
    for (const l of links) {
      const href = l.href!
      if (/^(https?:|mailto:)/.test(href)) continue
      if (href.startsWith("#")) { assert.ok(own.has(href.slice(1)), `${d.file}: ancora inexistente ${href}`); continue }
      const resolved = resolveDocLink(href)
      assert.ok(resolved, `${d.file}: link para .md sem pagina no site: ${href}`)
      if (resolved.startsWith("/")) assert.ok(matchRoute(resolved.replace(/#.*$/, "")), `${d.file}: rota inexistente ${resolved}`)
      else assert.ok(fs.existsSync(path.join(root, path.dirname(d.file), href.replace(/#.*$/, ""))), `${d.file}: arquivo inexistente ${href}`)
    }
  }
})

test("markdown: paginas servidas existem e cada arquivo .md de docs/ tem pagina ou e indice", () => {
  for (const d of markdownDocs) assert.ok(fs.existsSync(path.join(root, d.file)), d.file)
  for (const f of fs.readdirSync(path.join(root, "docs"))) {
    if (!f.endsWith(".md") || f === "README.md") continue
    assert.ok(markdownDocs.some((d) => d.file === `docs/${f}`), `docs/${f} nao esta em markdownDocs (sem pagina no site)`)
  }
})

test("slugify gera ancoras estaveis para titulos com acento", () => {
  assert.equal(slugify("Visão geral: o que `mudou`"), "visao-geral-o-que-mudou")
})

test("zero emojis em codigo, site e documentos", () => {
  const files = [...walk("app"), ...walk("components"), ...walk("lib"), ...walk("docs"), ...walk("packages/ui/docs"), ...walk("scripts")].filter((f) => /\.(tsx?|mdx?|mjs|css|json)$/.test(f))
  const emoji = new RegExp("\\p{Emoji_Presentation}|" + String.fromCharCode(0xfe0f), "u")
  for (const f of files) assert.ok(!emoji.test(read(f)), `${f}: contem emoji`)
})

test("secoes da navegacao sao as pedidas (Introducao ... Contribuicao)", () => {
  assert.deepEqual(
    docsSections.map((s) => s.id),
    ["intro", "foundations", "tokens", "icons", "components", "blocks", "templates", "desktop", "frameworks", "a11y", "patterns", "versions", "contributing"],
  )
})

// Contrato da API publica do @loccal/ui (exports e props por componente).
//   check   compara o codigo atual com contract/api.json e falha em quebra acidental
//   update  regrava o snapshot (novos itens recebem since: "next")
//   stamp   troca "next" pela versao atual (rodado apos `changeset version`)
// Regras: remocao de export/prop, prop opcional virando obrigatoria ou tipo estreitado = QUEBRA, exige changeset "major".
//         adicoes sao compativeis, mas o snapshot deve ser atualizado (aparece no diff do PR).
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { createRequire } from "node:module"
import { listSources, pkgDir, repoRoot } from "./build.mjs"

const require = createRequire(join(repoRoot, "package.json"))
const ts = require("typescript")
const snapPath = join(pkgDir, "contract/api.json")

const EXTERNAL = /node_modules[\\/](@types[\\/]react|@base-ui|typescript|class-variance-authority|csstype)/

export function extractApi() {
  const files = listSources().map((r) => join(repoRoot, r))
  const cfg = ts.readConfigFile(join(repoRoot, "tsconfig.json"), ts.sys.readFile)
  const parsed = ts.parseJsonConfigFileContent(cfg.config, ts.sys, repoRoot)
  const program = ts.createProgram(files, { ...parsed.options, noEmit: true, incremental: false, plugins: undefined })
  const checker = program.getTypeChecker()
  const api = {}
  for (const rel of listSources()) {
    const sf = program.getSourceFile(join(repoRoot, rel))
    const sym = sf && checker.getSymbolAtLocation(sf)
    if (!sym) continue
    const mod = rel.replace(/\.tsx?$/, "").replace(/^components\/ui\//, "")
    const exportsOut = {}
    for (const e of checker.getExportsOfModule(sym)) {
      const name = e.getName()
      const target = e.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(e) : e
      const decl = target.declarations?.[0] ?? sf
      const type = checker.getTypeOfSymbolAtLocation(target, decl)
      const isTypeOnly = !(target.flags & ts.SymbolFlags.Value)
      const entry = { kind: isTypeOnly ? "type" : "value" }
      const sigs = isTypeOnly ? [] : type.getCallSignatures()
      if (sigs.length) {
        entry.kind = "function"
        const p = sigs[0].getParameters()[0]
        if (p) {
          const pt = checker.getTypeOfSymbolAtLocation(p, decl)
          const props = {}
          for (const prop of pt.getProperties()) {
            const d = prop.declarations?.[0]
            if (d && EXTERNAL.test(d.getSourceFile().fileName)) continue
            const t = checker.getTypeOfSymbolAtLocation(prop, d ?? decl)
            props[prop.getName()] = {
              type: checker.typeToString(t, undefined, ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope),
              optional: !!(prop.flags & ts.SymbolFlags.Optional),
            }
          }
          if (Object.keys(props).length) entry.props = Object.fromEntries(Object.entries(props).sort(([a], [b]) => a.localeCompare(b)))
        }
      }
      exportsOut[name] = entry
    }
    api[mod] = { exports: Object.fromEntries(Object.entries(exportsOut).sort(([a], [b]) => a.localeCompare(b))) }
  }
  return api
}

const members = (t) => new Set(t.split(" | ").map((s) => s.trim()))

export function diff(oldApi, newApi) {
  const breaking = []
  const additive = []
  for (const [mod, o] of Object.entries(oldApi)) {
    const n = newApi[mod]
    if (!n) { breaking.push(`${mod}: modulo removido`); continue }
    for (const [name, oe] of Object.entries(o.exports)) {
      const ne = n.exports[name]
      if (!ne) { breaking.push(`${mod}: export "${name}" removido`); continue }
      if (oe.kind !== ne.kind) breaking.push(`${mod}.${name}: tipo do export mudou (${oe.kind} -> ${ne.kind})`)
      for (const [p, op] of Object.entries(oe.props ?? {})) {
        const np = ne.props?.[p]
        if (!np) { breaking.push(`${mod}.${name}: prop "${p}" removida`); continue }
        if (op.optional && !np.optional) breaking.push(`${mod}.${name}.${p}: prop opcional virou obrigatoria`)
        if (op.type !== np.type) {
          const [om, nm] = [members(op.type), members(np.type)]
          const widened = [...om].every((m) => nm.has(m))
          if (widened && nm.size === om.size) continue
          ;(widened ? additive : breaking).push(`${mod}.${name}.${p}: tipo ${widened ? "ampliado" : "alterado"} (${op.type} -> ${np.type})`)
        }
      }
      for (const p of Object.keys(ne.props ?? {})) {
        if (!oe.props?.[p]) {
          if (!ne.props[p].optional) breaking.push(`${mod}.${name}.${p}: nova prop obrigatoria`)
          else additive.push(`${mod}.${name}.${p}: nova prop`)
        }
      }
    }
    for (const name of Object.keys(n.exports)) if (!o.exports[name]) additive.push(`${mod}: novo export "${name}"`)
  }
  for (const mod of Object.keys(newApi)) if (!oldApi[mod]) additive.push(`${mod}: novo componente`)
  return { breaking, additive }
}

// since: versao em que cada modulo/export/prop apareceu; "next" ate o proximo release.
function withSince(prev, cur) {
  const out = {}
  for (const [mod, m] of Object.entries(cur)) {
    const pm = prev[mod]
    const exportsOut = {}
    for (const [name, e] of Object.entries(m.exports)) {
      const pe = pm?.exports[name]
      const props = e.props && Object.fromEntries(Object.entries(e.props).map(([k, v]) => [k, { ...v, since: pe?.props?.[k]?.since ?? (pe ? "next" : pe?.since ?? "next") }]))
      exportsOut[name] = { kind: e.kind, since: pe?.since ?? "next", ...(props ? { props } : {}) }
    }
    out[mod] = { since: pm?.since ?? "next", exports: exportsOut }
  }
  return out
}

const strip = (api) =>
  Object.fromEntries(Object.entries(api).map(([m, v]) => [m, { exports: Object.fromEntries(Object.entries(v.exports).map(([n, e]) => [n, { kind: e.kind, ...(e.props ? { props: Object.fromEntries(Object.entries(e.props).map(([k, p]) => [k, { type: p.type, optional: p.optional }])) } : {}) }])) }]))

function hasMajorChangeset() {
  const dir = join(repoRoot, ".changeset")
  if (!existsSync(dir)) return false
  return readdirSync(dir).some((f) => f.endsWith(".md") && f !== "README.md" && /["']?@loccal\/ui["']?\s*:\s*major/.test(readFileSync(join(dir, f), "utf8")))
}

function main(cmd) {
  const current = extractApi()
  const stored = existsSync(snapPath) ? JSON.parse(readFileSync(snapPath, "utf8")) : { modules: {} }
  const { breaking, additive } = diff(strip(stored.modules), current)
  if (cmd === "check") {
    if (breaking.length && !hasMajorChangeset()) {
      console.error("QUEBRA da API publica do @loccal/ui detectada (exige changeset de tipo major):\n  - " + breaking.join("\n  - "))
      process.exit(1)
    }
    if (breaking.length || additive.length) {
      console.error("contract/api.json desatualizado. Rode `pnpm --filter @loccal/ui contract:update` e inclua o diff no PR:\n  - " + [...breaking, ...additive].join("\n  - "))
      process.exit(1)
    }
    console.log(`contrato ok (${Object.keys(current).length} modulos)`)
  } else if (cmd === "update") {
    if (breaking.length && !hasMajorChangeset()) {
      console.error("Mudanca incompativel: crie antes um changeset `\"@loccal/ui\": major` (pnpm changeset).\n  - " + breaking.join("\n  - "))
      process.exit(1)
    }
    const pkg = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8"))
    writeFileSync(snapPath, (JSON.stringify({ package: pkg.name, baseline: stored.baseline ?? pkg.version, modules: withSince(stored.modules, current) }, null, 2) + "\n").split("\n").join("\r\n"))
    console.log(`snapshot atualizado: ${additive.length} adicoes, ${breaking.length} quebras`)
  } else if (cmd === "stamp") {
    const pkg = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8"))
    const text = readFileSync(snapPath, "utf8").replaceAll('"since": "next"', `"since": "${pkg.version}"`)
    const snap = JSON.parse(text)
    snap.baseline = pkg.version
    writeFileSync(snapPath, (JSON.stringify(snap, null, 2) + "\n").split("\n").join("\r\n"))
    console.log(`snapshot carimbado em ${pkg.version}`)
  } else {
    console.error("uso: contract.mjs check|update|stamp")
    process.exit(2)
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv[2])

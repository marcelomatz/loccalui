// Build do pacote @loccal/ui.
// Fonte da verdade: ../../components/ui e ../../lib (o site de docs e o pacote compartilham o mesmo codigo).
// Passos: enfileira fontes publicas -> reescreve "@/..." para relativos -> tsc (JS ESM + .d.ts) -> gera exports e styles.css.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join, relative, resolve, posix } from "node:path"
import { fileURLToPath } from "node:url"
import { createRequire } from "node:module"
import { wcExports } from "./wc-exports.mjs"

const here = dirname(fileURLToPath(import.meta.url))
export const pkgDir = resolve(here, "..")
export const repoRoot = resolve(pkgDir, "../..")
const require = createRequire(join(repoRoot, "package.json"))
const ts = require("typescript")

// Modulos de lib que pertencem ao site de docs e nao fazem parte do pacote.
const LIB_EXCLUDE = new Set(["registry", "highlight", "component-status", "foundations", "patterns-copy", "templates", "contract-info", "css-features", "docs-structure", "frameworks", "markdown", "support", "site-stats"])

export function listSources() {
  const out = []
  const ui = join(repoRoot, "components/ui")
  for (const f of readdirSync(ui).sort()) if (/\.tsx?$/.test(f) && !/\.test\.tsx?$/.test(f)) out.push(`components/ui/${f}`)
  const lib = join(repoRoot, "lib")
  for (const f of readdirSync(lib).sort()) {
    const name = f.replace(/\.tsx?$/, "")
    if (/\.tsx?$/.test(f) && !/\.test\.tsx?$/.test(f) && !LIB_EXCLUDE.has(name)) out.push(`lib/${f}`)
  }
  return out
}

const SPEC = /(\bfrom\s+|\bimport\s*\(\s*|\bimport\s+)(["'])([^"']+)\2/g

export function rewriteSpecifiers(text, fromRel) {
  return text.replace(SPEC, (m, pre, q, spec) => {
    let target = null
    if (spec.startsWith("@/")) {
      target = spec.slice(2)
    } else if (spec.startsWith(".")) {
      target = posix.normalize(posix.join(posix.dirname(fromRel), spec))
    } else return m
    target = target.replace(/\.tsx?$/, "").replace(/\.js$/, "")
    let rel = posix.relative(posix.dirname(fromRel), target)
    if (!rel.startsWith(".")) rel = "./" + rel
    return `${pre}${q}${rel}.js${q}`
  })
}

export function build({ quiet = false } = {}) {
  const stage = join(pkgDir, ".stage")
  const dist = join(pkgDir, "dist")
  rmSync(stage, { recursive: true, force: true })
  rmSync(dist, { recursive: true, force: true })
  const sources = listSources()
  const staged = []
  for (const rel of sources) {
    const text = readFileSync(join(repoRoot, rel), "utf8")
    const dest = join(stage, rel)
    mkdirSync(dirname(dest), { recursive: true })
    writeFileSync(dest, rewriteSpecifiers(text, rel))
    staged.push(dest)
  }

  // `process.env.NODE_ENV` e substituido pelo bundler do app; declaramos so para o tsc do stage (nao vai para os .d.ts).
  const ambient = join(stage, "ambient.d.ts")
  writeFileSync(ambient, "declare const process: { env: Record<string, string | undefined> }\n")
  staged.push(ambient)

  const options = {
    rootDir: stage,
    outDir: dist,
    declaration: true,
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    strict: true,
    skipLibCheck: true,
    esModuleInterop: true,
    isolatedModules: true,
    lib: ["lib.dom.d.ts", "lib.dom.iterable.d.ts", "lib.esnext.d.ts"],
    types: [],
    noEmitOnError: true,
  }
  // paths para que o stage encontre node_modules/@types da raiz do repositorio
  options.typeRoots = [join(repoRoot, "node_modules/@types")]
  // Guarda: fixa uma unica copia de @types/react (a da raiz) para todo o programa. O repositorio usa so npm, entao normalmente ja ha uma;
  // se uma instalacao futura criar outra (ex.: pnpm), duas copias quebram a inferencia de tipos (TS2742) e o build falharia.
  const reactTypes = join(repoRoot, "node_modules/@types/react")
  options.paths = { react: [join(reactTypes, "index.d.ts")], "react/jsx-runtime": [join(reactTypes, "jsx-runtime.d.ts")], "react/jsx-dev-runtime": [join(reactTypes, "jsx-dev-runtime.d.ts")] }
  const program = ts.createProgram(staged, options)
  const result = program.emit()
  const diags = ts.getPreEmitDiagnostics(program).concat(result.diagnostics)
  if (diags.length || result.emitSkipped) {
    const host = { getCanonicalFileName: (f) => f, getCurrentDirectory: () => pkgDir, getNewLine: () => "\n" }
    console.error(ts.formatDiagnostics(diags, host))
    throw new Error("falha de tipos ao compilar @loccal/ui")
  }

  // exports por componente e subpath
  const exportsMap = {}
  for (const rel of sources) {
    const mod = rel.replace(/\.tsx?$/, "")
    const key = rel.startsWith("components/ui/") ? `./${mod.slice("components/ui/".length)}` : `./${mod}`
    exportsMap[key] = { types: `./dist/${mod}.d.ts`, import: `./dist/${mod}.js`, default: `./dist/${mod}.js` }
  }
  exportsMap["./styles.css"] = "./styles.css"
  // Camada vanilla (aditiva): custom elements e bundle CDN. Gerada por scripts/build-wc.mjs.
  Object.assign(exportsMap, wcExports())
  exportsMap["./package.json"] = "./package.json"

  const pkgPath = join(pkgDir, "package.json")
  const pkg = JSON.parse(readFileSync(pkgPath, "utf8"))
  pkg.exports = exportsMap
  writeFileSync(pkgPath, (JSON.stringify(pkg, null, 2) + "\n").split("\n").join("\r\n"))

  // tokens e variantes: copia do globals.css do site + varredura das classes do pacote
  const css = readFileSync(join(repoRoot, "app/globals.css"), "utf8")
  writeFileSync(
    join(pkgDir, "styles.css"),
    `/* GERADO por scripts/build.mjs a partir de app/globals.css. Nao edite aqui. */\n@source "./dist";\n` + css,
  )
  rmSync(stage, { recursive: true, force: true })
  if (!quiet) console.log(`@loccal/ui: ${sources.length} modulos compilados, ${Object.keys(exportsMap).length} exports`)
  return { sources, exportsMap }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) build()

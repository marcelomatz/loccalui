// Build da camada vanilla: tsc (ESM + .d.ts em dist-wc), CSS (tokens + componentes) e bundle ESM para CDN (esbuild, so dev).
// Pre-requisito: @loccal/core compilado (packages/core: npm run build).
import { mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { createRequire } from "node:module"

const here = dirname(fileURLToPath(import.meta.url))
const pkgDir = resolve(here, "..")
const packagesDir = resolve(pkgDir, "..")
const require = createRequire(join(packagesDir, "package.json"))

export async function buildWc({ quiet = false } = {}) {
  const ts = require("typescript")
  const dist = join(pkgDir, "dist-wc")
  const cdn = join(pkgDir, "dist-cdn")
  rmSync(dist, { recursive: true, force: true })
  rmSync(cdn, { recursive: true, force: true })

  const cfgPath = join(pkgDir, "wc/tsconfig.build.json")
  const cfg = ts.readConfigFile(cfgPath, ts.sys.readFile)
  const parsed = ts.parseJsonConfigFileContent(cfg.config, ts.sys, dirname(cfgPath))
  const program = ts.createProgram(parsed.fileNames, parsed.options)
  const result = program.emit()
  const diags = ts.getPreEmitDiagnostics(program).concat(result.diagnostics)
  if (diags.length) {
    console.error(ts.formatDiagnostics(diags, { getCanonicalFileName: (f) => f, getCurrentDirectory: () => pkgDir, getNewLine: () => "\n" }))
    throw new Error("falha de tipos ao compilar @loccal/ui/wc")
  }

  const tokens = readFileSync(join(packagesDir, "core/src/tokens/tokens.css"), "utf8")
  const comps = readFileSync(join(pkgDir, "wc/src/styles/wc.css"), "utf8")
  const css = `/* GERADO por scripts/build-wc.mjs: tokens (@loccal/core) + componentes. */\n${tokens}\n${comps}`
  writeFileSync(join(dist, "styles.css"), css)

  mkdirSync(cdn, { recursive: true })
  writeFileSync(join(cdn, "loccal-ui.css"), css)
  const { build } = require("esbuild")
  await build({
    entryPoints: [join(pkgDir, "wc/src/index.ts")],
    outfile: join(cdn, "loccal-ui.min.js"),
    bundle: true,
    format: "esm",
    minify: true,
    target: "es2022",
    alias: { "@loccal/core": join(packagesDir, "core/src/index.ts") },
    legalComments: "none",
  })
  if (!quiet) console.log("@loccal/ui/wc: dist-wc e dist-cdn gerados")
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await buildWc()

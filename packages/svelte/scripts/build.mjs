// Build do @loccal/svelte: tsc para os .ts (.svelte.ts vira .svelte.js), copia os .svelte com imports ajustados e gera .d.ts dos componentes.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { createRequire } from "node:module"

const pkg = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const require = createRequire(join(pkg, "../package.json"))
const ts = require("typescript")
const dist = join(pkg, "dist")
rmSync(dist, { recursive: true, force: true })

const cfgPath = join(pkg, "tsconfig.build.json")
const cfg = ts.readConfigFile(cfgPath, ts.sys.readFile)
const parsed = ts.parseJsonConfigFileContent(cfg.config, ts.sys, pkg)
const program = ts.createProgram(parsed.fileNames, parsed.options)
const result = program.emit()
const diags = ts.getPreEmitDiagnostics(program).concat(result.diagnostics)
if (diags.length) {
  console.error(ts.formatDiagnostics(diags, { getCanonicalFileName: (f) => f, getCurrentDirectory: () => pkg, getNewLine: () => "\n" }))
  throw new Error("falha de tipos ao compilar @loccal/svelte")
}

const propsFor = { Button: "ButtonProps", Dialog: "DialogProps", Select: "SelectProps", Tabs: "TabsProps", TabsList: "TabsListProps", TabsTrigger: "TabsTriggerProps", TabsContent: "TabsContentProps", TerminalTabs: "TerminalTabsProps", StatusBar: "StatusBarProps" }
for (const f of readdirSync(join(pkg, "src")).filter((f) => f.endsWith(".svelte"))) {
  const name = f.replace(".svelte", "")
  const text = readFileSync(join(pkg, "src", f), "utf8").replace(/(\.svelte)\.ts"/g, '$1.js"').replace(/\.\/types\.ts"/g, './types.js"')
  writeFileSync(join(dist, f), text)
  const props = propsFor[name]
  writeFileSync(join(dist, f + ".d.ts"), props ? `import type { Component } from "svelte"\nimport type { ${props} } from "./types.js"\ndeclare const ${name}: Component<${props}>\nexport default ${name}\n` : `import type { Component } from "svelte"\ndeclare const ${name}: Component<any>\nexport default ${name}\n`)
}
console.log("@loccal/svelte compilado")

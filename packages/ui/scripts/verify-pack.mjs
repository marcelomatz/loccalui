// Empacota (npm pack) e instala o tarball num projeto vazio; compila um arquivo TS que importa varios subpaths.
// Uso: node scripts/verify-pack.mjs [--pm npm|pnpm|yarn|bun]   (padrao npm)
import { execFileSync } from "node:child_process"
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const here = dirname(fileURLToPath(import.meta.url))
const pkgDir = resolve(here, "..")
const pm = process.argv.includes("--pm") ? process.argv[process.argv.indexOf("--pm") + 1] : "npm"
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: "inherit", shell: process.platform === "win32" })
const out = mkdtempSync(join(tmpdir(), "loccal-ui-pack-"))

run("npm", ["pack", "--pack-destination", out], pkgDir) // roda prepack: build + contrato
const pkg = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8"))
const tgz = join(out, `${pkg.name.replace("@", "").replace("/", "-")}-${pkg.version}.tgz`)

const app = join(out, "app")
mkdirSync(join(app, "src"), { recursive: true })
writeFileSync(join(app, "package.json"), JSON.stringify({ name: "pack-check", private: true, type: "module" }))
writeFileSync(join(app, "tsconfig.json"), JSON.stringify({
  compilerOptions: { target: "ES2022", module: "esnext", moduleResolution: "bundler", jsx: "react-jsx", strict: true, noEmit: true, skipLibCheck: false, lib: ["dom", "esnext"] },
  include: ["src"],
}))
writeFileSync(join(app, "src/index.tsx"), `import { Button, buttonVariants } from "@loccal/ui/button"
import { cn } from "@loccal/ui/lib/utils"
import { Badge } from "@loccal/ui/badge"
export const x = [<Button variant="outline" size="sm">ok</Button>, <Badge>b</Badge>, buttonVariants(), cn("a", "b")]
`)
const add = { npm: ["install"], pnpm: ["add"], yarn: ["add"], bun: ["add"] }[pm]
const deps = ["react@19", "react-dom@19", "@base-ui/react@^1.5.0", "tailwindcss@^4.3.3", "tw-animate-css@^1.4.0", "typescript@~5.9", "@types/react@19", "@types/react-dom@19"]
run(pm, [...add, tgz, ...deps], app)
run("node", [join(app, "node_modules/typescript/bin/tsc"), "-p", app], app)
// resolucao ESM real do Node para modulos sem React
writeFileSync(join(app, "check.mjs"), `import { cn } from "@loccal/ui/lib/utils"; import { clampRatio } from "@loccal/ui/lib/pane-tree"; if (cn("a","b")!=="a b") throw new Error("cn"); console.log("node ESM ok", typeof clampRatio)`)
run("node", ["check.mjs"], app)
console.log(`\nverify-pack ok (${pm}) em ${app}`)

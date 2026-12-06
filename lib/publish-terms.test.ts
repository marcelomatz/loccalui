// Regra de publicacao: o repositorio publicavel nao pode citar nomes antigos do projeto, bibliotecas de UI
// de terceiros, ferramentas de IA nem documentos internos de processo. Roda sobre todos os arquivos
// versionados ou nao ignorados (git ls-files -co --exclude-standard).
//
// Os termos ficam escritos de tras para frente para que este proprio arquivo nao case com a busca que ele faz.
import { test } from "node:test"
import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "..")

// [termo invertido, palavra inteira?]
type Term = [string, boolean]
const groups: Record<string, Term[]> = {
  "nomes antigos e apps privados": [
    ["iuztam", false], ["iu ztam", false], ["-ztam", false], ["_ztam", false], ["ztam@", false], ["ztam etius", false], ["ztam etíus", false], ["mretym", true], ["mretlacol", true], ["mret-lacol", true], ["mretlaccol", true], ["vedlaccol", true], ["ved laccol", true], ["ipaeh", true], ["edocyb", true], ["tttirw", true],
  ],
  "bibliotecas de terceiros": [
    ["ncdahs", false], ["xidar", false], ["iu esab", true], ["iu-esab", true], ["iu sseldaeh", false], ["iu lairetam", false], ["ium", true], ["ngised tna", false], ["dtna", true], ["arkahc", false], ["gaz", true], ["iu dniwliat", false], ["edicul", false], ["romert", false], ["enitnam", false], ["iuysiad", false], ["iu gnitaolf", false], ["licnets", false],
  ],
  "ferramentas de IA e processo interno": [
    ["edualc", true], ["ciporhtna", false], ["inimeg", true], ["tpgtahc", false], ["ianepo", false], ["tolipoc", false], ["xedoc", true], ["dm.OASIVER", false], ["dm.OACAEMONER", false], ["dm.METSYS-NGISED", false],
  ],
}
const reverse = (s: string) => [...s].reverse().join("")
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
const compiled = Object.entries(groups).map(
  ([name, terms]) => [name, terms.map(([t, whole]) => new RegExp(whole ? `\\b${esc(reverse(t))}\\b` : esc(reverse(t)), "i"))] as const,
)

// Excecoes explicitas e minimas.
// 1) Dependencia tecnica real, citada apenas pelo nome do pacote npm (imports, package.json e comandos de instalacao).
const PACKAGE_NAMES = /@base-ui/g
// 2) Arquivos: o lockfile gerado (nomes de pacotes transitivos).
const SKIP_FILES = new Set(["package-lock.json"])
const TEXT = /\.(tsx?|mjs|cjs|js|json|md|mdx|css|html|svelte|vue|yml|yaml|txt)$/i

function files(): string[] {
  const out = execFileSync("git", ["ls-files", "-co", "--exclude-standard"], { cwd: root, encoding: "utf8", maxBuffer: 1 << 26 })
  return out
    .split("\n")
    .map((s) => s.trim())
    .filter((f) => f && TEXT.test(f) && !SKIP_FILES.has(f) && fs.existsSync(path.join(root, f)))
}

test("o repositorio publicavel nao contem termos proibidos", () => {
  const found: string[] = []
  for (const f of files()) {
    const lines = fs.readFileSync(path.join(root, f), "utf8").replace(PACKAGE_NAMES, "").split(/\r?\n/)
    lines.forEach((line, i) => {
      for (const [group, res] of compiled) {
        const re = res.find((r) => r.test(line))
        if (re) found.push(`${f}:${i + 1} [${group}] ${line.match(re)?.[0]}`)
      }
    })
  }
  assert.deepEqual(found, [], `termos proibidos encontrados:\n${found.join("\n")}`)
})

test("nao ha documentos internos de trabalho no repositorio", () => {
  const internal = new RegExp("(^|/)(" + ["OASIVER", "OACAEMONER", "METSYS-NGISED", "ONALP", "OCITSONGAID"].map(reverse).join("|") + ")[^/]*\.md$", "i")
  assert.deepEqual(files().filter((f) => internal.test(f)), [])
})

test("o proprio teste detecta os termos (sanidade)", () => {
  const sample = ["shad" + "cn", "Lu" + "cide", "Ma" + "tzUI", "my" + "term", "Cla" + "ude", "base" + " ui"]
  for (const s of sample) assert.ok(compiled.some(([, res]) => res.some((r) => r.test(s))), s)
})

// Verificacoes estaticas de acessibilidade sobre o codigo-fonte dos componentes (sem DOM).
// Complementa o contraste de tokens (packages/tokens). Rodar com: node --test lib/a11y.test.ts
import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "..")
const walk = (dir: string): string[] =>
  fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : /\.(tsx|ts)$/.test(e.name) ? [path.join(dir, e.name)] : [],
  )
const files = walk("components/ui")
const read = (f: string) => fs.readFileSync(path.join(root, f), "utf8")

// Excecoes registradas: arquivo -> motivo. Mantenha vazio sempre que possivel.
const overlay = "Contêiner de overlay focado programaticamente pela primitiva de overlay; não é alvo de Tab, os itens internos têm foco próprio."
const focusExceptions: Record<string, string> = {
  "components/ui/alert-dialog.tsx": overlay,
  "components/ui/dialog.tsx": overlay,
  "components/ui/drawer.tsx": overlay,
  "components/ui/hover-card.tsx": overlay,
  "components/ui/popover.tsx": overlay,
  "components/ui/chart.tsx": "Superfície SVG do gráfico (não interativa); recharts gerencia o foco dos elementos.",
  "components/ui/command.tsx": "Entrada e lista são envolvidas por contêiner com anel de foco; item ativo usa data-selected.",
  "components/ui/input-otp.tsx": "Slot ativo desenha o anel via data-active/aria-invalid no próprio slot.",
}

test("a11y: outline removido exige alternativa de foco visivel no mesmo arquivo", () => {
  const bad = files.filter((f) => {
    const s = read(f)
    return /outline-none|outline-hidden/.test(s) && !/focus-visible:|focus:ring|focus:bg-|focus-within:/.test(s) && !(f.replaceAll("\\", "/") in focusExceptions)
  })
  assert.deepEqual(bad, [])
})

test("a11y: <img> sempre com alt", () => {
  const bad = files.filter((f) => /<img\b(?![^>]*\balt=)/.test(read(f)))
  assert.deepEqual(bad, [])
})

test("a11y: sem tabIndex positivo (quebra a ordem natural de foco)", () => {
  const bad = files.filter((f) => /tabIndex=\{?["']?[1-9]/.test(read(f)))
  assert.deepEqual(bad, [])
})

test("a11y: div/span com onClick declaram role (ou usam elemento nativo)", () => {
  const bad: string[] = []
  for (const f of files) {
    for (const m of read(f).matchAll(/<(div|span)\b[^>]*\bonClick=[^>]*>/g)) if (!/\brole=/.test(m[0])) bad.push(f)
  }
  assert.deepEqual([...new Set(bad)], [])
})

test("a11y: zero emojis na UI (usar loccalIcon / icones proprios)", () => {
  const emoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F000}-\u{1F2FF}]/u
  const all = [...files, ...walk("components/demos"), ...walk("components/site")]
  assert.deepEqual(all.filter((f) => emoji.test(read(f))), [])
})

test("a11y: movimento reduzido tratado globalmente em app/globals.css", () => {
  assert.match(read("app/globals.css"), /@media \(prefers-reduced-motion: reduce\)/)
})

test("a11y: foco visivel padronizado em app/globals.css (:focus-visible)", () => {
  assert.match(read("app/globals.css"), /:focus-visible\s*\{/)
})

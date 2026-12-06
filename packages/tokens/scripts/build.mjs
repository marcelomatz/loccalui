// Gera dist/ a partir de src/: tokens.css, tailwind.css, tokens.ts, figma/*.json e CONTRAST.md.
// Reproduzivel: mesma entrada, mesma saida (sem datas nem aleatoriedade). Uso: node scripts/build.mjs [--check]
import fs from 'node:fs'
import path from 'node:path'
import { BRANDS, cssValue, cssVar, loadAll, resolvedThemes, root } from './lib.mjs'
import { toHex } from './color.mjs'
import { checkContrast, contrastMarkdown } from './contrast.mjs'

const check = process.argv.includes('--check')
const files = {}
const emit = (f, content) => { files[f] = content }

const { core, light, dark, hcLight, hcDark, brands } = loadAll()
const all = { ...core, ...light }
const decl = (set, indent = '  ') =>
  Object.entries(set).map(([n, t]) => `${indent}${cssVar(n, t)}: ${cssValue(t, all)};`).join('\n')

// ---------- tokens.css ----------
const nonColor = Object.fromEntries(Object.entries(core))
let css = `/* GERADO por packages/tokens/scripts/build.mjs a partir de src/*.tokens.json. Nao edite. */\n`
css += `@layer loccal.tokens {\n`
css += `/* Base e tema claro (Alabaster) */\n:root {\n  color-scheme: light;\n${decl(light)}\n${decl(nonColor)}\n}\n\n`
css += `/* Tema escuro (Obsidian) */\n.dark {\n  color-scheme: dark;\n${decl(dark)}\n}\n\n`
for (const b of BRANDS) {
  css += `[data-brand='${b}'] {\n${decl(brands[b].light)}\n}\n`
  css += `.dark[data-brand='${b}'],\n[data-brand='${b}'] .dark {\n${decl(brands[b].dark)}\n}\n`
}
css += `\n/* Alto contraste: opt-in por [data-contrast='high'] ou preferencia do sistema */\n`
css += `[data-contrast='high']:not(.dark) {\n${decl(hcLight)}\n}\n`
css += `.dark[data-contrast='high'],\n[data-contrast='high'] .dark {\n${decl(hcDark)}\n}\n`
css += `@media (prefers-contrast: more) {\n  :root:not(.dark):not([data-contrast='normal']) {\n${decl(hcLight, '    ')}\n  }\n  .dark:not([data-contrast='normal']) {\n${decl(hcDark, '    ')}\n  }\n}\n`
css += `\n/* Movimento reduzido: tokens de duracao colapsam */\n@media (prefers-reduced-motion: reduce) {\n  :root {\n    --loccal-motion-duration-fast: 0.01ms;\n    --loccal-motion-duration-base: 0.01ms;\n    --loccal-motion-duration-slow: 0.01ms;\n    --loccal-motion-duration-slower: 0.01ms;\n  }\n}\n`
css += `}\n`
emit('tokens.css', css)

// ---------- tailwind.css (@theme: nomes novos, sem tocar nos existentes) ----------
let tw = `/* GERADO por packages/tokens/scripts/build.mjs. Uso: @import "@loccal/tokens/tailwind.css"; (opcional, aditivo) */\n@theme inline {\n`
for (const n of Object.keys(light)) tw += `  --color-${n.slice(6)}: var(${cssVar(n, light[n])});\n`
for (const [n, t] of Object.entries(core)) {
  const v = cssVar(n, t)
  if (n.startsWith('font.size.')) tw += `  --text-loccal-${n.slice(10)}: var(${v});\n`
  else if (n.startsWith('motion.easing.')) tw += `  --ease-loccal-${n.slice(14)}: var(${v});\n`
  else if (n.startsWith('motion.duration.')) tw += `  --duration-loccal-${n.slice(16)}: var(${v});\n`
  else if (n.startsWith('z.')) tw += `  --z-loccal-${n.slice(2)}: var(${v});\n`
  else if (n.startsWith('density.')) tw += `  --spacing-loccal-${n.slice(8)}: var(${v});\n`
}
tw += `}\n`
emit('tailwind.css', tw)

// ---------- tokens.ts ----------
const { themes } = resolvedThemes()
const nest = (flat) => {
  const out = {}
  for (const [k, t] of Object.entries(flat)) {
    const parts = k.split('.')
    let o = out
    parts.slice(0, -1).forEach((p) => (o = o[p] ??= {}))
    o[parts.at(-1)] = Array.isArray(t.value) ? t.value : t.value
  }
  return out
}
const coreVals = Object.fromEntries(Object.entries(core).map(([k, t]) => [k, t]))
let ts = `// GERADO por packages/tokens/scripts/build.mjs. Nao edite.\nexport const core = ${JSON.stringify(nest(coreVals), null, 2)} as const\n\n`
ts += `export const themes = ${JSON.stringify(Object.fromEntries(Object.entries(themes).map(([k, v]) => [k, Object.fromEntries(Object.entries(v).map(([n, val]) => [n.slice(6), val]))])), null, 2)} as const\n\n`
ts += `export type ThemeName = keyof typeof themes\nexport type ColorToken = keyof (typeof themes)['light']\nexport const brands = ${JSON.stringify(BRANDS)} as const\n`
ts += `/** Nome da variavel CSS de um token de cor, ex.: cssVar('brand') => 'var(--brand)'. */\nexport const cssVar = (name: ColorToken) => \`var(--\${name})\`\n`
emit('tokens.ts', ts)

// ---------- Figma: Tokens Studio + variaveis ----------
const studioSet = (themeName) => {
  const tree = {}
  for (const [k, v] of Object.entries(themes[themeName])) {
    const name = k.slice(6)
    tree[name] = { $type: 'color', $value: toHex(v) }
  }
  return { color: tree }
}
const studio = { $metadata: { tokenSetOrder: ['core', 'light', 'dark', 'hc-light', 'hc-dark'] } }
const px = (v) => String(v)
const coreStudio = {}
for (const [k, t] of Object.entries(core)) {
  if (k.startsWith('shadow.') || k.startsWith('motion.easing.')) continue
  const parts = k.split('.')
  let o = coreStudio
  parts.slice(0, -1).forEach((p) => (o = o[p] ??= {}))
  const type = { dimension: 'dimension', fontFamily: 'fontFamilies', fontWeight: 'fontWeights', number: 'number', duration: 'other' }[t.type] ?? 'other'
  o[parts.at(-1)] = { $type: type, $value: px(t.value), ...(t.description ? { $description: t.description } : {}) }
}
studio.core = coreStudio
for (const n of ['light', 'dark', 'hc-light', 'hc-dark']) studio[n] = studioSet(n)
studio.$themes = [
  { id: 'loccal-light', name: 'Claro', selectedTokenSets: { core: 'source', light: 'enabled' } },
  { id: 'loccal-dark', name: 'Escuro', selectedTokenSets: { core: 'source', dark: 'enabled' } },
  { id: 'loccal-hc-light', name: 'Alto contraste claro', selectedTokenSets: { core: 'source', 'hc-light': 'enabled' } },
  { id: 'loccal-hc-dark', name: 'Alto contraste escuro', selectedTokenSets: { core: 'source', 'hc-dark': 'enabled' } },
]
emit('figma/tokens-studio.json', JSON.stringify(studio, null, 2) + '\n')

const modes = Object.keys(themes)
const variables = Object.keys(themes.light).map((k) => ({
  name: `color/${k.slice(6)}`,
  type: 'COLOR',
  valuesByMode: Object.fromEntries(modes.map((m) => [m, toHex(themes[m][k])])),
}))
for (const [k, t] of Object.entries(core)) {
  if (['dimension', 'number', 'duration'].includes(t.type) && !Array.isArray(t.value)) {
    const num = parseFloat(t.value)
    if (!Number.isFinite(num) || /calc|var/.test(String(t.value))) continue
    const rem = String(t.value).endsWith('rem') ? num * 16 : num
    variables.push({ name: k.replace(/\./g, '/'), type: 'FLOAT', valuesByMode: Object.fromEntries(modes.map((m) => [m, rem])) })
  }
}
emit('figma/variables.json', JSON.stringify({ version: 1, collections: [{ name: 'Loccal UI', modes, variables }] }, null, 2) + '\n')

// ---------- contraste ----------
const results = checkContrast()
emit('CONTRAST.md', contrastMarkdown(results))
emit('contrast.json', JSON.stringify(results.map((r) => ({ ...r, ratio: Math.round(r.ratio * 100) / 100 })), null, 2) + String.fromCharCode(10))

// ---------- escrita / verificacao ----------
const dist = path.join(root, 'dist')
let drift = 0
for (const [f, content] of Object.entries(files)) {
  const target = path.join(dist, f)
  if (check) {
    if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8').replace(/\r\n/g, '\n') !== content) { console.error(`DESATUALIZADO: dist/${f}`); drift++ }
  } else {
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.writeFileSync(target, content)
  }
}
if (check && drift) process.exit(1)
console.log(check ? 'dist em dia' : `gerado: ${Object.keys(files).join(', ')}`)

// Copia os artefatos publicos para o site (downloads em /design-tokens/*). Fora do modo --check.
if (!check) {
  const pub = path.resolve(root, '../../public/design-tokens')
  fs.mkdirSync(pub, { recursive: true })
  for (const f of ['tokens.css', 'tokens.ts', 'tailwind.css', 'contrast.json', 'figma/tokens-studio.json', 'figma/variables.json']) {
    fs.copyFileSync(path.join(dist, f), path.join(pub, path.basename(f)))
  }
}

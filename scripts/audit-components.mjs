// Auditoria factual de governanca: para cada componente do registro, verifica o que existe de fato.
// Gera lib/component-audit.json (reproduzivel, sem datas). Uso: node scripts/audit-components.mjs [--check]
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (f) => (fs.existsSync(path.join(root, f)) ? fs.readFileSync(path.join(root, f), 'utf8') : null)
const reg = read('lib/registry.ts')
const entries = [...reg.matchAll(/\{\s*slug:\s*"([^"]+)"(?:[^}]*?source:\s*"([^"]+)")?/g)].map((m) => ({ slug: m[1], source: m[2] }))
const contract = JSON.parse(read('packages/ui/contract/api.json')).modules
const tests = ['lib/core.test.ts', 'lib/components.test.ts', 'lib/icons.test.ts'].map(read).join('\n')

const out = {}
for (const { slug, source } of entries) {
  const src = read(source ?? `components/ui/${slug}.tsx`) ?? ''
  const demo = read(`components/demos/${slug}.tsx`)
  out[slug] = {
    demo: demo !== null,
    contract: slug in contract,
    since: contract[slug]?.since ?? null,
    labels: /\blabels\b/.test(src) || /useLoccalI18n|useI18n|useT\(/.test(src),
    ariaOrBaseUi: /aria-|role=|@base-ui\/react|cmdk|react-resizable/.test(src),
    rawColors: /#[0-9a-fA-F]{6}[^0-9a-zA-Z]|#[0-9a-fA-F]{3}[^0-9a-zA-Z]|oklch[(]|rgba?[(]|hsla?[(]/.test(src),
    dataSlot: /data-slot/.test(src),
    testedInRepo: new RegExp('["/.]' + slug + '[".]').test(tests),
  }
}
const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)))
const json = JSON.stringify(sorted, null, 2) + '\n'
const target = path.join(root, 'lib/component-audit.json')
if (process.argv.includes('--check')) {
  const cur = fs.existsSync(target) ? fs.readFileSync(target, 'utf8').replace(/\r\n/g, '\n') : ''
  if (cur !== json) { console.error('lib/component-audit.json desatualizado: rode npm run audit:components'); process.exit(1) }
} else fs.writeFileSync(target, json)
console.log(`${Object.keys(sorted).length} componentes auditados`)

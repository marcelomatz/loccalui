// Testes dos tokens: formato W3C, paridade com app/globals.css, contraste AA/AAA e reproducibilidade do build.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { BRANDS, flatten, loadAll, resolvedThemes, root } from '../scripts/lib.mjs'
import { contrastRatio, parseColor, toHex } from '../scripts/color.mjs'
import { checkContrast, key, spec } from '../scripts/contrast.mjs'

const globals = fs.readFileSync(path.join(root, '../../app/globals.css'), 'utf8').replace(/\r/g, '')
const declsOf = (sel) => {
  const k = globals.indexOf(`\n${sel} {`)
  assert.ok(k >= 0, `bloco ${sel} nao encontrado em globals.css`)
  const s = globals.indexOf('{', k) + 1
  const out = {}
  for (const m of globals.slice(s, globals.indexOf('}', s)).matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)) out[m[1]] = m[2].trim()
  return out
}
const asCss = (flat) => Object.fromEntries(Object.entries(flat).map(([k, t]) => [k.slice(6), typeof t.value === 'string' && /^\{color\.(.+)\}$/.test(t.value) ? `var(--${t.value.slice(7, -1)})` : t.value]))

test('formato W3C: todo token folha tem $type resolvido e $value', () => {
  const { core, light, dark, hcLight, hcDark } = loadAll()
  for (const set of [core, light, dark, hcLight, hcDark]) for (const [n, t] of Object.entries(set)) { assert.ok(t.type, `${n} sem $type`); assert.notEqual(t.value, undefined, `${n} sem $value`) }
})

test('paridade: tokens de cor geram exatamente as variaveis de app/globals.css (nada renomeado nem alterado)', () => {
  const { light, dark, brands } = loadAll()
  const gl = declsOf(':root')
  const gd = declsOf('.dark')
  const mine = asCss(light)
  for (const [k, v] of Object.entries(gl)) { if (k === 'radius') continue; assert.equal(mine[k], v, `light --${k}`) }
  assert.deepEqual(Object.keys(mine).sort(), Object.keys(gl).filter((k) => k !== 'radius').sort())
  const md = asCss(dark)
  for (const [k, v] of Object.entries(gd)) assert.equal(md[k], v, `dark --${k}`)
  assert.deepEqual(Object.keys(md).sort(), Object.keys(gd).sort())
  assert.equal(loadAll().core['radius.base'].value, gl.radius)
  for (const b of BRANDS) {
    const lb = asCss(brands[b].light)
    const bl = (() => { const k = globals.indexOf(`\n[data-brand='${b}'] {`); const s = globals.indexOf('{', k) + 1; return Object.fromEntries([...globals.slice(s, globals.indexOf('}', s)).matchAll(/--([a-z-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()])) })()
    assert.deepEqual(lb, bl, `brand ${b} claro`)
  }
})

test('aliases resolvem e nao ha ciclos', () => {
  const { themes } = resolvedThemes()
  for (const [name, vals] of Object.entries(themes)) for (const [k, v] of Object.entries(vals)) assert.doesNotMatch(String(v), /^\{/, `${name} ${k}`)
  assert.equal(themes.light['color.ring'], themes.light['color.brand'])
})

test('color: contraste conhecido (preto/branco = 21, hex)', () => {
  assert.ok(Math.abs(contrastRatio('oklch(0 0 0)', 'oklch(1 0 0)') - 21) < 0.01)
  assert.equal(toHex('oklch(1 0 0)'), '#ffffff')
  assert.equal(toHex('oklch(0 0 0 / 50%)'), '#00000080')
  assert.equal(parseColor('oklch(0.5 0.1 200 / 8%)').a, 0.08)
})

test('contraste: nenhum par novo abaixo do minimo e toda excecao ainda e necessaria', () => {
  const results = checkContrast()
  const fails = results.filter((r) => !r.pass)
  const exs = spec.exceptions.items.map((e) => ({ ...e, re: new RegExp(e.match) }))
  const unexplained = fails.filter((r) => !exs.some((e) => e.re.test(key(r))))
  assert.deepEqual(unexplained.map(key), [], 'pares abaixo do minimo sem excecao documentada')
  for (const e of exs) assert.ok(fails.some((r) => e.re.test(key(r))), `excecao obsoleta (agora aprovada): ${e.match}`)
  assert.ok(exs.every((e) => e.reason && e.remediation))
})

test('contraste: alto contraste cumpre AAA (7:1) em texto e 3:1 em interface, sem excecoes', () => {
  const hc = checkContrast().filter((r) => r.theme.startsWith('hc-'))
  assert.ok(hc.length > 0)
  assert.deepEqual(hc.filter((r) => !r.pass).map(key), [])
})

test('contraste: foco (ring) >= 3:1 em todos os temas e marcas', () => {
  const r = checkContrast().filter((x) => x.fg === 'ring')
  assert.ok(r.length >= 24)
  assert.deepEqual(r.filter((x) => x.ratio < 3).map(key), [])
})

test('densidade: contrato do sistema (TitleBar 38, Ribbon 44, StatusBar 24)', () => {
  const { core } = loadAll()
  assert.equal(core['density.titlebar'].value, '38px')
  assert.equal(core['density.ribbon'].value, '44px')
  assert.equal(core['density.statusbar'].value, '24px')
  assert.ok(parseFloat(core['density.hit-target-min'].value) >= 24)
})

test('build reproduzivel: dist esta em dia com src (npm run tokens:check)', () => {
  execFileSync(process.execPath, [path.join(root, 'scripts/build.mjs'), '--check'], { stdio: 'pipe' })
})

test('reduced motion: duracoes colapsam no CSS gerado', () => {
  const css = fs.readFileSync(path.join(root, 'dist/tokens.css'), 'utf8')
  assert.match(css, /prefers-reduced-motion: reduce[\s\S]*--loccal-motion-duration-base: 0\.01ms/)
  assert.match(css, /prefers-contrast: more/)
})

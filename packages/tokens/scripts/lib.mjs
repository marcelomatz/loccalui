// Carrega os tokens W3C (src/**/*.tokens.json), resolve aliases e expoe estruturas planas.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (f) => JSON.parse(fs.readFileSync(path.join(root, 'src', f), 'utf8'))

export const BRANDS = ['cobalt', 'sage', 'oxblood', 'graphite']

/** Achata um grupo DTCG em { 'a.b.c': { type, value, description, ext } } herdando $type. */
export function flatten(group, prefix = [], type) {
  const out = {}
  for (const [k, v] of Object.entries(group)) {
    if (k.startsWith('$')) continue
    const p = [...prefix, k]
    if (v && typeof v === 'object' && '$value' in v) {
      out[p.join('.')] = { type: v.$type ?? type, value: v.$value, description: v.$description, ext: v.$extensions?.loccal }
    } else if (v && typeof v === 'object') {
      Object.assign(out, flatten(v, p, v.$type ?? type))
    }
  }
  return out
}

export function loadAll() {
  const core = flatten(read('core.tokens.json'))
  const light = flatten(read('themes/light.tokens.json'))
  const dark = flatten(read('themes/dark.tokens.json'))
  const hc = read('themes/high-contrast.tokens.json')
  const brandsRaw = read('brands.tokens.json').brand
  const brands = {}
  for (const b of BRANDS) brands[b] = { light: flatten({ color: brandsRaw[b].light }), dark: flatten({ color: brandsRaw[b].dark }) }
  return { core, light, dark, hcLight: flatten(hc.light), hcDark: flatten(hc.dark), brands }
}

/** CSS var de um token. Cores mantem o nome legado (--background); o resto ganha --loccal-. */
export function cssVar(name, tok) {
  if (tok?.ext?.var) return tok.ext.var
  if (name.startsWith('color.')) return `--${name.slice(6)}`
  return `--loccal-${name.replace(/\./g, '-')}`
}

export function cssValue(tok, all) {
  const v = tok.value
  if (Array.isArray(v)) return `cubic-bezier(${v.join(', ')})`
  if (typeof v === 'string') {
    const m = v.match(/^\{([^}]+)\}$/)
    if (m) return `var(${cssVar(m[1], all[m[1]])})`
  }
  return String(v)
}

/** Resolve completamente um tema (base + overrides) para valores literais. */
export function resolveTheme(...layers) {
  const merged = Object.assign({}, ...layers)
  const out = {}
  const get = (name, seen = []) => {
    const t = merged[name]
    if (!t) throw new Error(`Alias inexistente: ${name}`)
    const v = t.value
    const m = typeof v === 'string' && v.match(/^\{([^}]+)\}$/)
    if (!m) return v
    if (seen.includes(m[1])) throw new Error(`Alias circular: ${name}`)
    return get(m[1], [...seen, name])
  }
  for (const k of Object.keys(merged)) out[k] = get(k)
  return out
}

/** Todos os temas resolvidos: light, dark, hc-light, hc-dark e marca x (light|dark). */
export function resolvedThemes() {
  const t = loadAll()
  const themes = {
    light: resolveTheme(t.light),
    dark: resolveTheme(t.dark),
    'hc-light': resolveTheme(t.light, t.hcLight),
    'hc-dark': resolveTheme(t.dark, t.hcDark),
  }
  for (const b of BRANDS) {
    themes[`${b}-light`] = resolveTheme(t.light, t.brands[b].light)
    themes[`${b}-dark`] = resolveTheme(t.dark, t.brands[b].dark)
  }
  return { themes, tokens: t }
}
